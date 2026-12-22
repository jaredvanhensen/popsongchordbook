// Main Application (v3.327)
class App {
    constructor() {
        // Initialize Firebase Manager first
        this.firebaseManager = new FirebaseManager();
        this.authModal = null;
        this.isAuthenticated = false;
        this.migrationCompleted = false;

        // Initialize managers (will be connected to Firebase after auth)
        this.songManager = new SongManager(this.firebaseManager);
        this.setlistManager = new SetlistManager(this.firebaseManager);
        this.sorter = new Sorter();

        // UI Components
        this.tableRenderer = null;
        this.songDetailModal = null;
        this.chordFinderModal = null;
        this.chordProgressionEditor = null;
        this.pianoChordOverlay = null;
        this.guitarChordOverlay = null;
        this.ukuleleChordOverlay = null;
        this.profileModal = null;
        this.shareSongsModal = null;
        this.acceptSongsModal = null;
        this.confirmationModal = null;

        // Detection
        this.chordDetector = new ChordDetector();
        this.keyDetector = new KeyDetector();
        this.chordDetectorOverlay = null;

        // State
        this.currentViewMode = 'all';
        this.currentSearchTerm = '';
        this.currentFilter = {
            favoritesOnly: false,
            onlyPrivate: false,
            onlyPublic: false,
            genre: '',
            limit: null,
            sortBy: 'id',
            sortOrder: 'asc',
            decades: [],
            yearSearch: '',
            genres: [],
            genreSearch: ''
        };
        this.openedSongFromLessons = false;

        // UI Elements
        this.elements = {};

        // Bind methods
        this.loadAndRender = this.loadAndRender.bind(this);

        // Start initialization
        this.init();
    }

    async init() {
        console.log("Pop Song Chord Book - 3.327");

        // Apply saved theme immediately
        const savedTheme = localStorage.getItem('user-theme') || 'theme-classic';
        document.body.classList.add(savedTheme);

        // History management for modals
        window.addEventListener('popstate', (event) => {
            this.handlePopState(event);
        });

        // Initialize theme switcher
        this.setupThemeSwitcher();

        this.chordModal = new ChordModal();
        this.songDetailModal = new SongDetailModal(
            this.songManager,
            (songId, isRandomMode = false) => this.navigateToSong(songId, isRandomMode),
            () => this.loadAndRender(), // Refresh table when song is updated
            this.chordModal, // Pass chordModal for chord button
            (songId) => this.handleToggleFavorite(songId), // Pass favorite toggle handler
            (songId) => this.handlePlayYouTube(songId), // Pass YouTube play handler
            this.keyDetector,
            (songId) => this.openAddToSetlistSingleModal(songId), // Pass Add to Setlist handler
            (songId) => this.handleTogglePractice(songId), // Pass Practice toggle handler
            (songId) => this.setlistManager.isSongInPracticeSetlist(songId), // Pass Practice state checker
            () => this.openPracticeRandomSong(), // Pass Next Practice Random handler
            () => this.handlePracticeRandomPrev(), // Pass Previous Practice Random handler
            (songId) => this.handleRemoveFromSetlistFromModal(songId), // Pass Remove from Setlist handler
            (songId) => this.canRemoveFromAnySetlist(songId) // Pass can remove from any setlist checker
        );
        this.chordDetectorOverlay = new ChordDetectorOverlay();
        this.currentFilter = {
            favorites: false,
            key: '',
            genre: '',
            withYouTube: false,
            withoutYouTube: false,
            withoutLyrics: false,
            withoutTimeline: false,
            noPublic: false,
            onlyPublic: false,
            decades: [],
            yearSearch: '',
            genres: [],
            genreSearch: ''
        };
        this.currentSetlistId = null;
        this.searchTerm = '';
        this.addSongsSearchTerm = '';
        this.addSongsSortField = 'title';
        this.addSongsSortDirection = 'asc';
        this.lastAddSongsSetlistId = null;
        this.viewMode = 'full'; // 'simple' or 'full'
        this.practiceHistory = []; // Stack to keep track of practiced songs
        this.modalStack = []; // Stack to track open modals for history management

        this.confirmationModal = new ConfirmationModal(); // Initialize confirmation modal

        this.tableRenderer = new TableRenderer(
            this.songManager,
            (songId) => this.handleRowSelect(songId),
            (songId, field, value) => this.handleCellEdit(songId, field, value),
            (songId) => this.handleDelete(songId),
            this.chordModal,
            (songId) => this.handleToggleFavorite(songId),
            (songId) => this.handlePlayYouTube(songId),
            this.keyDetector,
            null, // onRemoveFromSetlist - will be set in setupSetlists or init
            this.confirmationModal // Pass confirmation modal
        );

        // Setup message listener for UG Extractor ASAP
        this.setupExtractorListener();

        // Initialize Firebase
        try {
            await this.firebaseManager.initialize();
        } catch (error) {
            console.error('Firebase initialization failed:', error);
            alert('Firebase initialization failed. Please check your Firebase configuration.');
            return;
        }
        
        // Setup auth modal
        this.authModal = new AuthModal(this.firebaseManager, (user) => this.handleAuthSuccess(user));

        // Setup profile modal (will be initialized after auth)
        this.profileModal = null;

        // Wait for auth state to be restored (handles page refresh)
        // This ensures we wait for Firebase to restore the session before checking auth state
        await new Promise((resolve) => {
            let resolved = false;
            // Setup auth state listener - wait for first state change
            this.firebaseManager.onAuthStateChanged((user) => {
                if (user) {
                    // User is authenticated (either logged in or session restored)
                    if (!this.isAuthenticated) {
                        this.handleAuthSuccess(user);
                    }
                } else {
                    // No user - show login modal
                    if (!this.isAuthenticated) {
                        this.handleAuthFailure();
                    }
                }
                // Resolve after first auth state check (only once)
                if (!resolved) {
                    resolved = true;
                    resolve();
                }
            });
        });

        // Setup Chord Trainer navigation
        this.setupChordTrainer();
        // Setup Decade Filters
        this.setupDecadeFilters();
        // Setup Genre Filters
        this.setupGenreFilters();
        // Setup Combined Filters (under 1540px view)
        this.setupCombinedFilters();
        // Setup listener for admins list load/update to dynamic styling
        document.addEventListener('adminsLoaded', () => {
            const user = this.firebaseManager.auth.currentUser;
            const isAdmin = user && this.firebaseManager && this.firebaseManager.isAdmin(user.uid);
            const newMembersBtn = document.getElementById('btnNewMembers');
            if (isAdmin) {
                document.body.classList.add('is-admin');
                if (newMembersBtn) newMembersBtn.style.setProperty('display', 'flex', 'important');
            } else {
                document.body.classList.remove('is-admin');
        document.body.classList.remove('is-readonly-account');
        const brandLogo = document.querySelector('.app-sidebar .brand-logo');
        if (brandLogo) {
            brandLogo.src = 'images/guitar_keyboard_blue.jpg';
        }
                if (newMembersBtn) newMembersBtn.style.setProperty('display', 'none', 'important');
            }
        });

        // Initial visibility check for lessons button
        this.updateLessonsBtnVisibility();
        const isReadOnly = this.isReadOnlyAccount();
        document.body.classList.toggle('is-readonly-account', isReadOnly);
        const brandLogo = document.querySelector('.app-sidebar .brand-logo');
        if (brandLogo) {
            brandLogo.src = isReadOnly ? 'images/bunkhouse-logo.png' : 'images/guitar_keyboard_blue.jpg';
        }
        this.updateButtonsForSetlistMode();
        // Initialize practice streak widget & listeners
        this.initStreakWidget();
    }

    pushModalState(modalId, closeFn) {
        this.modalStack.push({ id: modalId, close: closeFn });
        history.pushState({ modalId: modalId }, "");
    }

    popModalState(modalId) {
        const isInStack = this.modalStack.some(m => String(m.id) === String(modalId));
        if (!isInStack) {
            console.log(`popModalState: Modal state ${modalId} is not in stack, ignoring pop request.`);
            return;
        }

        if (history.state && history.state.modalId === modalId) {
            history.back();
            // Popping from stack will happen in handlePopState
        } else {
            const index = this.modalStack.findIndex(m => String(m.id) === String(modalId));
            if (index !== -1) {
                const modal = this.modalStack[index];
                this.modalStack.splice(index, 1);
                // FORCE CLOSE: Ensure the close function is called even if history wasn't popped
                if (modal && typeof modal.close === 'function') {
                    modal.close();
                }
            }
        }
    }

    handlePopState(event) {
        if (this.modalStack.length > 0) {
            const modal = this.modalStack.pop();
            if (modal && typeof modal.close === 'function') {
                modal.close();
            }
        }
    }

    async initializeApp() {
        this.isAuthenticated = true;

        // Setup sharing modals
        this.shareSongsModal = new ShareSongsModal(this.firebaseManager, this.songManager);
        this.acceptSongsModal = new AcceptSongsModal(this.firebaseManager, this.songManager);

        // Setup profile modal
        this.profileModal = new ProfileModal(
            this.firebaseManager,
            this.songManager,
            this.confirmationModal,
            () => this.handleSignOut(),
            () => this.shareSongsModal.show(),
            () => this.acceptSongsModal.show()
        );
        this.profileModal.onAuthSuccess = (user) => {
            this.updateProfileLabel(user);
        };
        this.setupProfile();

        // Setup UI components
        this.setupSorting();
        this.setupAddSongButton();
        this.setupRandomSongButton();
        this.setupPracticeRandomButton();
        this.setupFilters();
        this.setupSearch();
        this.setupSetlists();
        this.setlistManager.onSetlistsChanged = () => this.handleSetlistChange();
        this.setupAddSongsToSetlistModal();
        this.setupAddToSetlistSingleModal();
        this.setupRemoveFromSetlistSingleModal();
        if (this.isInitialized) return;
        this.setupImportExport();
        this.isInitialized = true;
        this.setupPrintButton();
        this.setupDeselect();
        this.setupTableKeyboardNavigation();
        this.setupHeaderBarToggle();
        this.setupToggleView();
        this.setupSortByDate();

        this.setupResponsiveView();
        this.setupCreateSongModal();
        this.setupInstrumentModal();

        // Setup real-time sync
        this.setupRealtimeSync();

        // Load data from Firebase - only force fresh (with splash screen delay) once per session
        const hasShownSplash = sessionStorage.getItem('popsong_splash_shown');
        await this.loadDataFromFirebase(!hasShownSplash);
        if (!hasShownSplash) {
            sessionStorage.setItem('popsong_splash_shown', 'true');
        }

        // Initialize pending songs count
        const userId = this.firebaseManager.getCurrentUser().uid;
        this.firebaseManager.getPendingSongsCount(userId).then(count => {
            this.updatePendingSongsCount(count);
        });

        // Load and render songs (no default songs for new users)
        // Initialize and sync Chord Trainer high scores
        const user = this.firebaseManager.getCurrentUser();
        if (user) {
            this.firebaseManager.getHighScores(user.uid).then(dbScores => {
                if (dbScores) {
                    const localScores = JSON.parse(localStorage.getItem('chordTrainerHighScores') || '{}');
                    const merged = { ...localScores, ...dbScores };
                    localStorage.setItem('chordTrainerHighScores', JSON.stringify(merged));
                    // Re-render profile if open
                    if (this.profileModal && !this.profileModal.modal.classList.contains('hidden')) {
                        this.profileModal.updateStatistics();
                    }
                }
            });
        }

        this.loadAndRender();
        
        // Handle direct song navigation via URL (back from Trainer, lessons, or shared links)
        const urlParams = new URLSearchParams(window.location.search);
        const urlSongId = (urlParams.get('songId') || urlParams.get('id'))?.trim();
        const urlArtist = urlParams.get('artist')?.trim();
        const urlTitle = urlParams.get('title')?.trim();

        if (urlSongId || urlTitle) {
            console.log('App: Auto-navigating to song:', urlSongId || `${urlArtist} - ${urlTitle}`);
            let attempts = 0;
            const checkAndNavigate = () => {
                let song = null;
                if (urlSongId) {
                    song = this.songManager.getSongById(urlSongId);
                } else {
                    const songs = this.songManager.songs;
                    const normalize = s => (s || '').toLowerCase().replace(/['"`]/g, '').replace(/\s+/g, ' ').trim();
                    const normArtist = normalize(urlArtist);
                    const normTitle = normalize(urlTitle);

                    // 1. Exact normalized match
                    if (normArtist && normTitle) {
                        song = songs.find(s => 
                            normalize(s.artist) === normArtist && 
                            normalize(s.title) === normTitle
                        );
                    }

                    // 2. Inclusion match
                    if (!song && normArtist && normTitle) {
                        song = songs.find(s => 
                            (normalize(s.artist).includes(normArtist) || normArtist.includes(normalize(s.artist))) &&
                            (normalize(s.title).includes(normTitle) || normTitle.includes(normalize(s.title)))
                        );
                    }

                    // 3. Match title only
                    if (!song && normTitle) {
                        song = songs.find(s => normalize(s.title) === normTitle || normalize(s.title).includes(normTitle));
                    }
                }

                if (song) {
                    console.log('App: Song found, opening modal:', song.title);
                    this.navigateToSong(song.id);
                    // Clear the parameter from URL to prevent reopening on manual refresh
                    window.history.replaceState({}, '', window.location.pathname);
                } else if (attempts < 20) {
                    attempts++;
                    setTimeout(checkAndNavigate, 200);
                } else if (urlSongId) {
                    console.warn('App: Could not find song locally, attempting to fetch from teacher if assigned:', urlSongId);
                    this.fetchSongFromTeacherAndNavigate(urlSongId);
                } else {
                    console.warn('App: Could not find song locally for artist/title:', urlArtist, urlTitle);
                }
            };
            checkAndNavigate();
        }

        // Handle direct view or genre navigation via URL parameter (e.g. ?view=favorites or ?genre=Rock)
        const viewParam = urlParams.get('view')?.trim();
        const genreParam = urlParams.get('genre')?.trim();
        if (viewParam) {
            console.log('App: Auto-navigating to view:', viewParam);
            if (viewParam === 'favorites') {
                if (typeof window.selectFavorites === 'function') window.selectFavorites();
            } else if (viewParam === 'setlists') {
                if (typeof window.renderSetlistsView === 'function') window.renderSetlistsView();
            } else if (viewParam === 'artists') {
                if (typeof window.renderArtistsView === 'function') window.renderArtistsView();
            } else if (viewParam === 'chords') {
                if (typeof window.renderChordsLibraryView === 'function') window.renderChordsLibraryView();
            } else if (viewParam === 'mylibrary') {
                if (typeof window.selectMyLibrary === 'function') window.selectMyLibrary();
            } else if (viewParam === 'teacher') {
                if (typeof window.openDashboardPanel === 'function') window.openDashboardPanel('teacher.html');
            } else if (viewParam === 'student') {
                if (typeof window.openDashboardPanel === 'function') window.openDashboardPanel('student.html');
            } else if (viewParam === 'quickstart') {
                if (typeof window.openDashboardPanel === 'function') window.openDashboardPanel('quickstart.html');
            } else if (viewParam === 'band') {
                if (typeof window.openDashboardPanel === 'function') window.openDashboardPanel('band.html');
            } else if (viewParam === 'lessons') {
                const mode = localStorage.getItem('instrumentMode') || 'piano';
                const lessonPage = mode === 'guitar' ? 'guitar_lessons.html' : 'keyboard&piano-lessons.html';
                if (typeof window.openDashboardPanel === 'function') window.openDashboardPanel(lessonPage);
            } else if (viewParam === 'guitar_lessons') {
                if (typeof window.openDashboardPanel === 'function') window.openDashboardPanel('guitar_lessons.html');
            } else if (viewParam === 'newmembers') {
                // Wait for auth to settle, then open members modal
                setTimeout(() => {
                    if (this.profileModal) this.profileModal.showMembersModal();
                }, 1000);
            }
            // Clear URL parameters to prevent sticky view on refresh
            window.history.replaceState({}, '', window.location.pathname);
        } else if (genreParam) {
            console.log('App: Auto-navigating to genre:', genreParam);
            if (typeof window.selectGenreFromSidebar === 'function') window.selectGenreFromSidebar(genreParam);
            // Clear URL parameters to prevent sticky view on refresh
            window.history.replaceState({}, '', window.location.pathname);
        }

        // Handle auto-opening teacher connection via URL parameter
        const teacherCodeParam = urlParams.get('teacher')?.trim();
        if (teacherCodeParam) {
            console.log('App: Auto-opening profile to connect to teacher:', teacherCodeParam);
            // Wait for UI to settle
            setTimeout(async () => {
                if (this.profileModal) {
                    // Open the profile modal
                    this.pushModalState('profile', () => this.profileModal.hide(true));
                    this.profileModal.show();
                    
                    // Check if the current user is already a teacher to avoid hiding their dashboard
                    const user = this.firebaseManager.getCurrentUser();
                    let isTeacher = false;
                    if (user) {
                        try {
                            const snap = await this.firebaseManager.database.ref(`users/${user.uid}`).once('value');
                            if (snap.val() && snap.val().role === 'teacher') {
                                isTeacher = true;
                            }
                        } catch (e) {
                            console.error('Error checking role for teacher link auto-fill', e);
                        }
                    }

                    if (!isTeacher) {
                        // Force the student view in the profile modal only if not a teacher
                        if (this.profileModal.startTeacherPageBtn) {
                            this.profileModal.profileStudentView.classList.remove('hidden');
                            this.profileModal.profileTeacherView.classList.add('hidden');
                        }
                        
                        // Pre-fill the input
                        if (this.profileModal.teacherCodeInput) {
                            this.profileModal.teacherCodeInput.value = teacherCodeParam.toUpperCase();
                            this.profileModal.teacherCodeInput.style.border = '2px solid #3b82f6';
                            setTimeout(() => this.profileModal.teacherCodeInput.style.border = '', 2000);
                            
                            // Scroll to it
                            this.profileModal.teacherCodeInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        }
                    } else {
                        // Alert the teacher that they clicked an invite link
                        alert("You clicked a student invite link, but you are already a teacher! Your teacher dashboard is still available below.");
                    }
                }
            }, 800);
            
            // Clean up the URL so it doesn't trigger again on refresh
            window.history.replaceState({}, '', window.location.pathname);
        }

        // Auto-sync version display from meta tag (so we never forget to update the visible number)
        const versionEl = document.getElementById('site-version');
        if (versionEl) {
            const metaVersion = document.querySelector('meta[name="application-version"]');
            if (metaVersion) {
                // Strip the leading 'v' from "v2.632" → "2.632"
                versionEl.textContent = metaVersion.getAttribute('content').replace(/^v/, '');
            }
            versionEl.style.cursor = 'pointer';
            versionEl.title = 'Click for Diagnostics';
            versionEl.addEventListener('click', () => this.runDiagnostics());
        }
    }

    async fetchSongFromTeacherAndNavigate(songId) {
        if (!this.firebaseManager || !this.firebaseManager.isAuthenticated()) {
            console.warn('App: User not authenticated, cannot fetch teacher song.');
            return;
        }
        try {
            const user = this.firebaseManager.getCurrentUser();
            const userSnapshot = await this.firebaseManager.database.ref(`users/${user.uid}`).once('value');
            const userData = userSnapshot.val();
            
            if (userData && userData.connectedTeacher) {
                const teacherId = userData.connectedTeacher;
                const songSnapshot = await this.firebaseManager.database.ref(`users/${teacherId}/songs/${songId}`).once('value');
                const songData = songSnapshot.val();
                
                if (songData) {
                    console.log('App: Found song in teacher profile, adding to memory...');
                    const normalizedSong = this.songManager.normalizeSongs([songData])[0];
                    // Prevent saving back to student's database if they edit it (unless they save a copy)
                    normalizedSong.isTeacherSong = true; 
                    this.songManager.songs.push(normalizedSong);
                    
                    this.navigateToSong(songId);
                    window.history.replaceState({}, '', window.location.pathname);
                    return;
                }
            }
            console.warn('App: Song not found in teacher profile.');
        } catch (error) {
            console.error('App: Error fetching teacher song:', error);
        }
    }

    isReadOnlyAccount(user = null) {
        return !!(this.firebaseManager && this.firebaseManager.isReadOnlyAccount(user));
    }

    async handleAuthSuccess(user) {
        // Enforce email verification
        if (user && !user.emailVerified) {
            console.log('User logged in but email not verified.');
            // If signup is in progress, ignore this intermediate state
            if (this.authModal && this.authModal.isBusy) {
                console.log('handleAuthSuccess: unverified user ignored - signup in progress');
                return;
            }
            this.handleAuthFailure();
            if (this.authModal) {
                this.authModal.showLoginError('Please verify your email address. Check your inbox.');
            }
            return;
        }

        if (!this.isAuthenticated) {
            // First time authentication - check for migration
            await this.checkAndMigrateData(user);
            // Clear any stale state before initializing for the new user
            this.songManager.clearLibrary();
            this.setlistManager.clearLibrary && this.setlistManager.clearLibrary();
            
            await this.initializeApp();
            
            // Handle redirect if present in URL
            const urlParams = new URLSearchParams(window.location.search);
            const redirect = urlParams.get('redirect');
            if (redirect) {
                console.log('Auth success: redirecting to', redirect);
                window.location.href = redirect;
                return;
            }
        }

        // Ensure email index exists for this user (for existing users)
        if (user && user.email) {
            try {
                await this.firebaseManager.ensureEmailIndex(user.uid, user.email);
            } catch (error) {
                console.error('Error ensuring email index:', error);
            }
        }

        this.updateProfileLabel(user);
        
        // Sync preferences (Instrument choice, etc.)
        await this.syncUserPreferences(user);

        // Show the correct dashboard link in sidebar based on role
        await this.updateDashboardNavLink(user);

        // Add admin styling if the user is an admin
        const newMembersBtn = document.getElementById('btnNewMembers');
        const isAdmin = user && this.firebaseManager && this.firebaseManager.isAdmin(user.uid);
        if (isAdmin) {
            document.body.classList.add('is-admin');
            if (newMembersBtn) newMembersBtn.style.setProperty('display', 'flex', 'important');
        } else {
            document.body.classList.remove('is-admin');
        document.body.classList.remove('is-readonly-account');
        const brandLogo = document.querySelector('.app-sidebar .brand-logo');
        if (brandLogo) {
            brandLogo.src = 'images/guitar_keyboard_blue.jpg';
        }
            if (newMembersBtn) newMembersBtn.style.setProperty('display', 'none', 'important');
        }

        // Update lessons button visibility
        this.updateLessonsBtnVisibility();
        const isReadOnly = this.isReadOnlyAccount();
        document.body.classList.toggle('is-readonly-account', isReadOnly);
        const brandLogo = document.querySelector('.app-sidebar .brand-logo');
        if (brandLogo) {
            brandLogo.src = isReadOnly ? 'images/bunkhouse-logo.png' : 'images/guitar_keyboard_blue.jpg';
        }
        this.updateButtonsForSetlistMode();
    }

    handleAuthFailure() {
        this.isAuthenticated = false;
        // Disable sync
        this.songManager.disableSync();
        this.setlistManager.disableSync();
        this.updateProfileLabel(null);

        // Hide role-specific nav items
        const teacherBtn = document.getElementById('btnDashboardTeacher');
        const studentBtn = document.getElementById('btnDashboardStudent');
        if (teacherBtn) teacherBtn.style.display = 'none';
        if (studentBtn) studentBtn.style.display = 'none';
        localStorage.removeItem('userRole');
        localStorage.removeItem('connectedTeacher');

        // Remove admin styling
        document.body.classList.remove('is-admin');
        document.body.classList.remove('is-readonly-account');
        const newMembersBtn = document.getElementById('btnNewMembers');
        if (newMembersBtn) newMembersBtn.style.setProperty('display', 'none', 'important');

        // Update lessons button visibility (keeps it visible for guests if instrumentMode is piano)
        this.updateLessonsBtnVisibility();
        const isReadOnly = this.isReadOnlyAccount();
        document.body.classList.toggle('is-readonly-account', isReadOnly);
        const brandLogo = document.querySelector('.app-sidebar .brand-logo');
        if (brandLogo) {
            brandLogo.src = isReadOnly ? 'images/bunkhouse-logo.png' : 'images/guitar_keyboard_blue.jpg';
        }
        this.updateButtonsForSetlistMode();

        // Hide initial loading overlay so it does not block the login modal
        this.hideInitialLoadingOverlay();

        // Show login modal (unless we are showing the verification confirmation or signing up/busy)
        if (this.authModal && !this.authModal.isShowingVerification && !this.authModal.isBusy) {
            // Only call show() if the modal isn't already visible to avoid resetting its state (like error messages)
            const isModalVisible = this.authModal.modal &&
                (this.authModal.modal.style.display === 'flex' ||
                    !this.authModal.modal.classList.contains('hidden'));

            if (!isModalVisible) {
                console.log('handleAuthFailure: logic triggered - showing login modal');
                this.authModal.show(true);
            } else {
                console.log('handleAuthFailure: logic suppressed - modal already visible');
            }
        } else {
            console.log('handleAuthFailure: logic suppressed (verification modal or busy)');
        }
    }

    handleSignOut() {
        // Remove pending songs listener
        const userId = this.firebaseManager.getCurrentUser()?.uid;
        if (userId) {
            this.firebaseManager.removePendingSongsListener(userId);
        }
        this.isAuthenticated = false;
        // Disable sync and clear library to prevent cross-user data exposure
        this.songManager.disableSync();
        this.songManager.clearLibrary();
        this.setlistManager.disableSync();
        this.setlistManager.clearLibrary && this.setlistManager.clearLibrary();
        this.updateProfileLabel(null);

        // Reset splash screen flag so it shows again on next login
        sessionStorage.removeItem('popsong_splash_shown');

        // Show login modal — but NOT if signup/verification is in progress
        if (this.authModal && !this.authModal.isBusy && !this.authModal.isShowingVerification) {
            const isModalVisible = this.authModal.modal &&
                (this.authModal.modal.style.display === 'flex' ||
                    !this.authModal.modal.classList.contains('hidden'));
            if (!isModalVisible) {
                this.authModal.show(true);
            }
        } else {
            console.log('handleSignOut: modal show suppressed (busy or showing verification)');
        }
    }

    setupChordTrainer() {
        const desktopBtn = document.getElementById('headerTrainerBtn');
        const mobileBtn = document.getElementById('mobileTrainerBtn');

        const navigateToTrainer = () => {
            const mode = localStorage.getItem('instrumentMode') || 'piano';
            if (mode === 'guitar') {
                window.location.href = 'GuitarChordTrainer.html';
            } else {
                window.location.href = 'ChordTrainer.html';
            }
        };

        if (desktopBtn) {
            desktopBtn.addEventListener('click', navigateToTrainer);
        }
        if (mobileBtn) {
            mobileBtn.addEventListener('click', navigateToTrainer);
        }
    }

    setupDecadeFilters() {
        const btn = document.getElementById('decadeFilterDropdownBtn');
        const menu = document.getElementById('decadeDropdownMenu');
        if (!btn || !menu) return;

        // Toggle dropdown
        btn.addEventListener('click', (e) => {
            e.stopPropagation();

            // Close genre dropdown if open
            const genreMenu = document.getElementById('genreDropdownMenu');
            const genreBtn = document.getElementById('genreFilterDropdownBtn');
            if (genreMenu && !genreMenu.classList.contains('hidden')) {
                genreMenu.classList.add('hidden');
                if (genreBtn) genreBtn.classList.remove('active');
            }

            menu.classList.toggle('hidden');
            btn.classList.toggle('active', !menu.classList.contains('hidden'));
        });

        // Close on clicking outside
        document.addEventListener('click', (e) => {
            if (!menu.classList.contains('hidden') && !menu.contains(e.target) && e.target !== btn) {
                menu.classList.add('hidden');
                btn.classList.remove('active');
            }
        });

        const allYearsBtn = document.getElementById('decadeAllYearsBtn');
        const decadeBtns = menu.querySelectorAll('.decade-options-grid .decade-select-btn');
        const searchInput = document.getElementById('decadeSearchInput');

        // All Years handler
        allYearsBtn.addEventListener('click', () => {
            allYearsBtn.classList.add('active');
            decadeBtns.forEach(b => b.classList.remove('active'));
            if (searchInput) searchInput.value = '';

            this.currentFilter.decades = [];
            this.currentFilter.yearSearch = '';
            this.loadAndRender();
        });

        // Decade buttons handler
        decadeBtns.forEach(btnEl => {
            btnEl.addEventListener('click', () => {
                btnEl.classList.toggle('active');
                if (searchInput) searchInput.value = '';
                this.currentFilter.yearSearch = '';

                const activeBtns = Array.from(decadeBtns).filter(b => b.classList.contains('active'));
                const activeDecades = activeBtns.map(b => b.dataset.decade);

                if (activeDecades.length > 0) {
                    allYearsBtn.classList.remove('active');
                    this.currentFilter.decades = activeDecades;
                } else {
                    allYearsBtn.classList.add('active');
                    this.currentFilter.decades = [];
                }
                this.loadAndRender();
            });
        });

        // Search input handler
        if (searchInput) {
            searchInput.addEventListener('input', () => {
                const val = searchInput.value.trim();

                // Clear decade active states
                decadeBtns.forEach(b => b.classList.remove('active'));
                this.currentFilter.decades = [];

                if (val === '') {
                    allYearsBtn.classList.add('active');
                    this.currentFilter.yearSearch = '';
                } else {
                    allYearsBtn.classList.remove('active');
                    this.currentFilter.yearSearch = val;
                }
                this.loadAndRender();
            });
        }
    }

    setupGenreFilters() {
        const btn = document.getElementById('genreFilterDropdownBtn');
        const menu = document.getElementById('genreDropdownMenu');
        if (!btn || !menu) return;

        // Toggle dropdown
        btn.addEventListener('click', (e) => {
            e.stopPropagation();

            // Close years dropdown if open
            const yearsMenu = document.getElementById('decadeDropdownMenu');
            const yearsBtn = document.getElementById('decadeFilterDropdownBtn');
            if (yearsMenu && !yearsMenu.classList.contains('hidden')) {
                yearsMenu.classList.add('hidden');
                if (yearsBtn) yearsBtn.classList.remove('active');
            }

            menu.classList.toggle('hidden');
            btn.classList.toggle('active', !menu.classList.contains('hidden'));
        });

        // Close on clicking outside
        document.addEventListener('click', (e) => {
            if (!menu.classList.contains('hidden') && !menu.contains(e.target) && e.target !== btn) {
                menu.classList.add('hidden');
                btn.classList.remove('active');
            }
        });

        const allGenresBtn = document.getElementById('genreAllGenresBtn');
        const genreBtns = menu.querySelectorAll('.genre-options-grid .genre-select-btn');
        const searchInput = document.getElementById('genreSearchInput');

        // All Genres handler
        allGenresBtn.addEventListener('click', () => {
            allGenresBtn.classList.add('active');
            genreBtns.forEach(b => b.classList.add('active'));
            if (searchInput) searchInput.value = '';

            this.currentFilter.genres = [];
            this.currentFilter.genreSearch = '';
            this.syncFilterModalFromHeaderState();
            this.loadAndRender();
        });

        // Genre buttons handler (multi-select toggle on/off)
        genreBtns.forEach(btnEl => {
            btnEl.addEventListener('click', () => {
                btnEl.classList.toggle('active');
                if (searchInput) searchInput.value = '';
                this.currentFilter.genreSearch = '';

                const activeBtns = Array.from(genreBtns).filter(b => b.classList.contains('active'));
                const activeGenres = activeBtns.map(b => b.dataset.genre);

                if (activeGenres.length === 0 || activeGenres.length === genreBtns.length) {
                    allGenresBtn.classList.add('active');
                    genreBtns.forEach(b => b.classList.add('active'));
                    this.currentFilter.genres = [];
                } else {
                    allGenresBtn.classList.remove('active');
                    this.currentFilter.genres = activeGenres;
                }
                this.syncFilterModalFromHeaderState();
                this.loadAndRender();
            });
        });

        // Search input handler
        if (searchInput) {
            searchInput.addEventListener('input', () => {
                const val = searchInput.value.trim();

                // Clear genre active states
                genreBtns.forEach(b => b.classList.remove('active'));
                this.currentFilter.genres = [];

                if (val === '') {
                    allGenresBtn.classList.add('active');
                    genreBtns.forEach(b => b.classList.add('active'));
                    this.currentFilter.genreSearch = '';
                } else {
                    allGenresBtn.classList.remove('active');
                    this.currentFilter.genreSearch = val;
                }
                this.syncFilterModalFromHeaderState();
                this.loadAndRender();
            });
        }
    }

    setupCombinedFilters() {
        const btn = document.getElementById('combinedFilterDropdownBtn');
        const container = document.getElementById('filterDropdownsContainer');
        if (!btn || !container) return;

        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            container.classList.toggle('show');
            btn.classList.toggle('active', container.classList.contains('show'));
        });

        // Close on clicking outside
        document.addEventListener('click', (e) => {
            if (container.classList.contains('show') && !container.contains(e.target) && e.target !== btn) {
                container.classList.remove('show');
                btn.classList.remove('active');
            }
        });
    }

    setupProfile() {
        const profileBtn = document.getElementById('profileBtn');
        if (profileBtn && this.profileModal) {
            profileBtn.addEventListener('click', () => {
                this.pushModalState('profile', () => this.profileModal.hide(true));
                this.profileModal.show();
            });
        }
        // Update profile label and song count
        this.updateProfileLabel(this.firebaseManager.getCurrentUser());
        this.updateProfileSongCount();
    }

    async updateProfileLabel(user) {
        const profileBtn = document.getElementById('profileBtn');
        if (!profileBtn) return;

        const labelElement = profileBtn.querySelector('.label');
        const iconElement = profileBtn.querySelector('.icon');

        // Logic to get avatar URL
        let avatarUrl = null;
        if (user) {
            try {
                avatarUrl = await this.firebaseManager.getUserAvatar(user.uid);
            } catch (e) {
                console.warn("Failed to load avatar from DB", e);
            }
            if (!avatarUrl) avatarUrl = user.photoURL;
        }

        // CLEANUP: Remove ANY existing profile images to prevent duplicates
        const existingImages = profileBtn.querySelectorAll('.header-profile-img');
        existingImages.forEach(img => img.remove());

        // Handle Image Element
        if (avatarUrl) {
            const imgElement = document.createElement('img');
            imgElement.className = 'header-profile-img';
            imgElement.style.cssText = "width: 24px; height: 24px; border-radius: 50%; vertical-align: middle; margin-right: 6px; border: 1px solid rgba(255,255,255,0.3); object-fit: cover;";

            // Insert before label or icon
            if (iconElement) {
                profileBtn.insertBefore(imgElement, iconElement);
            } else if (labelElement) {
                profileBtn.insertBefore(imgElement, labelElement);
            } else {
                profileBtn.appendChild(imgElement);
            }

            imgElement.src = avatarUrl;

            // Hide default icon
            if (iconElement) iconElement.classList.add('hidden');
        } else {
            // Show default icon
            if (iconElement) iconElement.classList.remove('hidden');
        }

        // Update Label Text (Username/Profile)
        if (labelElement) {
            const displayCount = this.currentSongsList ? this.currentSongsList.length : (this.songManager ? this.songManager.getAllSongs().length : 0);
            const songCountHtml = `<span id="profileSongCount" class="song-count">(${displayCount})</span>`;
            let textContent = '';

            if (user && user.displayName) {
                textContent = `<span>${user.displayName}</span> <span style="font-size: 1.5em; vertical-align: middle; margin-left: 2px; opacity: 0.9;">⚙️</span> ${songCountHtml}`;
            } else {
                textContent = `<span>Profile</span> <span style="font-size: 1.5em; vertical-align: middle; margin-left: 2px; opacity: 0.9;">⚙️</span> ${songCountHtml}`;
            }
            labelElement.innerHTML = textContent;
        }
    }

    updateProfileSongCount() {
        this.updateProfileLabel(this.firebaseManager.getCurrentUser());
    }

    async checkAndMigrateData(user) {
        const userId = user.uid;
        const migrationKey = `migration_completed_${userId}`;

        // Check if migration already completed for this user
        if (localStorage.getItem(migrationKey) === 'true') {
            return; // Migration already done for this user
        }

        // Check if Firebase account already has data (not a new account)
        try {
            const existingSongs = await this.firebaseManager.loadSongs(userId);
            const existingSetlists = await this.firebaseManager.loadSetlists(userId);

            // If account already has data, mark migration as completed and skip
            if (existingSongs.length > 0 || existingSetlists.length > 0) {
                localStorage.setItem(migrationKey, 'true');
                return; // Account already has data, no migration needed
            }
        } catch (error) {
            console.error('Error checking existing data:', error);
            // Continue to check local data
        }

        // Check if there's local data to migrate (only for new accounts)
        const localSongs = localStorage.getItem('popsongChordBook');
        const localSetlists = localStorage.getItem('popsongSetlists');

        if (localSongs || localSetlists) {
            try {
                const songs = localSongs ? JSON.parse(localSongs) : [];
                const setlists = localSetlists ? JSON.parse(localSetlists) : [];

                if (songs.length > 0 || setlists.length > 0) {
                    // Automatically migrate for new accounts without asking
                    console.log("Auto-migrating local data to new Firebase account...");
                    const result = await this.firebaseManager.migrateLocalDataToFirebase(userId, songs, setlists);

                    if (result.merged) {
                        console.log(`Migration: ${result.songsAdded} songs and ${result.setlistsAdded} setlists merged.`);
                    } else {
                        console.log(`Migration: ${result.songsAdded} songs and ${result.setlistsAdded} setlists uploaded.`);
                    }
                }
                
                // Mark migration as completed
                localStorage.setItem(migrationKey, 'true');
            } catch (error) {
                console.error('Migration error:', error);
                alert('An error occurred while migrating data.');
            }
        } else {
            // No local data, mark migration as completed
            localStorage.setItem(migrationKey, 'true');
        }
    }

    async syncUserPreferences(user) {
        if (!user) return;
        
        try {
            console.log('App: Syncing user preferences from Firebase...');
            // 1. Sync Instrument Choice
            let instrument = await this.firebaseManager.getPreference('instrument');
            
            if (instrument) {
                console.log('App: Found instrument in database:', instrument);
                localStorage.setItem(`instrument-mode-${user.uid}`, instrument);
                localStorage.setItem('instrumentMode', instrument); // Fallback for index.html/other parts
                
                // Update active instances if they already exist
                if (this.songDetailModal) {
                    this.songDetailModal.instrumentMode = instrument;
                    this.songDetailModal.updateInstrumentToggleUI();
                    this.songDetailModal.refreshNotation();
                }
                if (this.profileModal) {
                    this.profileModal.updateInstrumentUI(instrument);
                }
            } else {
                // Not in database? Check if we have it locally
                const localInstrument = localStorage.getItem('instrumentMode') || localStorage.getItem(`instrument-mode-${user.uid}`);
                if (localInstrument) {
                    console.log('App: Pushing local instrument to database:', localInstrument);
                    await this.firebaseManager.updatePreference('instrument', localInstrument);
                } else {
                    // NO CHOICE FOUND ANYWHERE: The instrument choice popup should only appear 
                    // when the user has not made a choice before. This is the correct place 
                    // to show it because we have now confirmed the user is logged in 
                    // and has no stored preference.
                    const modal = document.getElementById('chooseInstrumentModal');
                    if (modal) {
                        modal.classList.remove('hidden');
                    }
                }
            }
            this.updateLessonsBtnVisibility();
        const isReadOnly = this.isReadOnlyAccount();
        document.body.classList.toggle('is-readonly-account', isReadOnly);
        const brandLogo = document.querySelector('.app-sidebar .brand-logo');
        if (brandLogo) {
            brandLogo.src = isReadOnly ? 'images/bunkhouse-logo.png' : 'images/guitar_keyboard_blue.jpg';
        }
        this.updateButtonsForSetlistMode();
        } catch (error) {
            console.error('App: Error syncing preferences:', error);
        }
    }

    async updateDashboardNavLink(user) {
        const teacherBtn = document.getElementById('btnDashboardTeacher');
        const studentBtn = document.getElementById('btnDashboardStudent');
        if (!teacherBtn && !studentBtn) return; // Not on songlist page

        // Sync with cached local storage roles immediately to avoid layout shifts/flicker
        const cachedRole = localStorage.getItem('userRole');
        const cachedTeacher = localStorage.getItem('connectedTeacher');
        if (cachedRole === 'teacher') {
            if (teacherBtn) teacherBtn.style.display = '';
            if (studentBtn) studentBtn.style.display = 'none';
        } else if (cachedTeacher || cachedRole === 'student') {
            if (studentBtn) studentBtn.style.display = '';
            if (teacherBtn) teacherBtn.style.display = 'none';
        } else {
            if (teacherBtn) teacherBtn.style.display = 'none';
            if (studentBtn) studentBtn.style.display = 'none';
        }

        if (!user) {
            localStorage.removeItem('userRole');
            localStorage.removeItem('connectedTeacher');
            if (teacherBtn) teacherBtn.style.display = 'none';
            if (studentBtn) studentBtn.style.display = 'none';
            return;
        }

        try {
            const snap = await this.firebaseManager.database.ref(`users/${user.uid}`).once('value');
            const data = snap.val();
            if (!data) {
                localStorage.removeItem('userRole');
                localStorage.removeItem('connectedTeacher');
                if (teacherBtn) teacherBtn.style.display = 'none';
                if (studentBtn) studentBtn.style.display = 'none';
                return;
            }

            if (data.role === 'teacher') {
                localStorage.setItem('userRole', 'teacher');
                localStorage.removeItem('connectedTeacher');
                if (teacherBtn) teacherBtn.style.display = '';
                if (studentBtn) studentBtn.style.display = 'none';
            } else if (data.connectedTeacher) {
                localStorage.setItem('userRole', 'student');
                localStorage.setItem('connectedTeacher', data.connectedTeacher);
                if (studentBtn) studentBtn.style.display = '';
                if (teacherBtn) teacherBtn.style.display = 'none';
            } else {
                localStorage.removeItem('userRole');
                localStorage.removeItem('connectedTeacher');
                if (teacherBtn) teacherBtn.style.display = 'none';
                if (studentBtn) studentBtn.style.display = 'none';
            }
        } catch (e) {
            console.error('App: Error fetching role for sidebar nav:', e);
        }
    }

    setupInstrumentModal() {
        const modal = document.getElementById('chooseInstrumentModal');
        const closeModalBtn = document.getElementById('closeInstrumentModal');
        
        if (!modal) return;

        if (closeModalBtn) {
            closeModalBtn.addEventListener('click', () => {
                modal.classList.add('hidden');
            });
        }

        // Global handler for instrument selection buttons (defined as onclick in HTML)
        window.selectInstrument = async (instrument) => {
            console.log('App: User selected instrument:', instrument);
            localStorage.setItem('instrumentMode', instrument);
            
            const user = this.firebaseManager.getCurrentUser();
            if (user) {
                try {
                    await this.firebaseManager.updatePreference('instrument', instrument);
                    // Also update the UID-specific key for consistency
                    localStorage.setItem(`instrument-mode-${user.uid}`, instrument);
                } catch (e) {
                    console.error('App: Failed to save instrument preference:', e);
                }
            }
            
            modal.classList.add('hidden');
            
            // Refresh notation in existing modals if they are open
            if (this.songDetailModal) {
                this.songDetailModal.instrumentMode = instrument;
                this.songDetailModal.updateInstrumentToggleUI();
                this.songDetailModal.refreshNotation();
            }
            if (this.profileModal) {
                this.profileModal.updateInstrumentUI(instrument);
            }

            // Update lessons button visibility
            this.updateLessonsBtnVisibility();
        const isReadOnly = this.isReadOnlyAccount();
        document.body.classList.toggle('is-readonly-account', isReadOnly);
        const brandLogo = document.querySelector('.app-sidebar .brand-logo');
        if (brandLogo) {
            brandLogo.src = isReadOnly ? 'images/bunkhouse-logo.png' : 'images/guitar_keyboard_blue.jpg';
        }
        this.updateButtonsForSetlistMode();

            // Reload and render table with new instrument transpose settings
            this.loadAndRender();
        };
    }

    showLoadingIndicator(isInitial = false) {
        if (isInitial) {
            this.showInitialLoadingOverlay();
        }
        document.body.style.cursor = 'wait';
    }

    hideLoadingIndicator(triggerIntro = false) {
        this.hideInitialLoadingOverlay(triggerIntro);
        document.body.style.cursor = 'default';
    }

    showInitialLoadingOverlay() {
        let overlay = document.getElementById('initial-loading-overlay');
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.id = 'initial-loading-overlay';
            overlay.innerHTML = `
                <div class="loading-content">
                    <div class="loading-logo">&#127928;</div>
                    <h3>PopSongChordBook</h3>
                    <div class="loading-bar-container">
                        <div class="loading-bar-fill"></div>
                    </div>
                    <p>Loading your songs...</p>
                </div>
            `;
            document.body.appendChild(overlay);
        }
        overlay.classList.remove('hidden');
    }

    hideInitialLoadingOverlay(triggerIntro = false) {
        const overlay = document.getElementById('initial-loading-overlay');
        if (overlay) {
            overlay.classList.add('transition-out');
            setTimeout(() => {
                overlay.classList.add('hidden');
                overlay.classList.remove('transition-out');
                if (triggerIntro && typeof window.startMobileSidebarIntro === 'function') {
                    window.startMobileSidebarIntro();
                }
            }, 500);
        } else {
            if (triggerIntro && typeof window.startMobileSidebarIntro === 'function') {
                window.startMobileSidebarIntro();
            }
        }
    }

    async loadDataFromFirebase(forceFresh = false) {

        // Show loading indicator (marked as initial load if first time)
        this.showLoadingIndicator(forceFresh);

        try {
            // Load songs and setlists in parallel
            // Always force fresh from Firebase if forceFresh is true (e.g. after login)
            const [songs, setlists] = await Promise.all([
                this.songManager.loadSongs(forceFresh),
                this.setlistManager.loadSetlists()
            ]);

            console.log(`Loaded ${songs.length} songs and ${setlists.length} setlists`);

            // Check for default data (imports songs if empty, creates DEMO setlist if missing)
            await this.seedDefaultData();

            // Sync setlists with songs (clean up deleted songs from setlists)
            // this.setlistManager.cleanupSetlists(this.songManager.getAllSongs());

            // Render the table
            this.handleSetlistChange(this.currentSetlistId);

        } catch (error) {
            console.error('Error loading data:', error);
            alert('Error loading data: ' + (error.message || error));
        } finally {
            // Hide loading indicator (and trigger mobile sidebar intro now that user is logged in)
            this.hideLoadingIndicator(true);
        }
    }

    async seedDefaultData() {
        console.log("Checking default data...");
        try {
            let allSongs = this.songManager.getAllSongs();
            
            // 1. If library is TOTALLY empty, load default songs from JSON
            if (allSongs.length === 0) {
                console.log("Library is empty. Loading default songs database...");
                await this.addExampleSongIfEmpty();
                allSongs = this.songManager.getAllSongs(); // Refresh list after adding
            }

            // 2. Cleanup: Ensure 'DEMO' Setlist is removed for all users
            const allSetlists = this.setlistManager.getAllSetlists();
            const demoSetlists = allSetlists.filter(sl => sl.name.toUpperCase() === "DEMO");

            if (demoSetlists.length > 0) {
                console.log(`Cleaning up ${demoSetlists.length} legacy DEMO setlists...`);
                for (const sl of demoSetlists) {
                    await this.setlistManager.deleteSetlist(sl.id);
                }
                // Reload to reflect changes
                this.loadAndRender();
            }
        } catch (e) {
            console.error("Error seeding default data:", e);
        }
    }

    setupRealtimeSync() {
        const userId = this.firebaseManager.getCurrentUser().uid;

        // Setup songs sync
        this.songManager.onSongsChanged = () => {
            this.updateSetlistSelect();
            this.loadAndRender();
            this.updateProfileSongCount();
        };
        this.songManager.enableSync(userId);

        // Setup setlists sync
        this.setlistManager.onSetlistsChanged = () => {
            this.updateSetlistSelect();
            this.loadAndRender();
        };
        this.setlistManager.enableSync(userId);

        // Setup pending songs sync
        this.firebaseManager.onPendingSongsChange(userId, (pendingSongs) => {
            this.updatePendingSongsCount(pendingSongs.length);
            // Update accept songs button if profile modal is open
            if (this.profileModal) {
                this.profileModal.updateAcceptSongsButton();
            }
        });
    }

    updatePendingSongsCount(count) {
        const badge = document.getElementById('profileNotificationBadge');
        if (!badge) return;

        if (count > 0) {
            badge.textContent = count > 99 ? '99+' : count.toString();
            badge.classList.remove('hidden');
        } else {
            badge.classList.add('hidden');
        }
    }

    setupHeaderBarToggle() {
        const toggleBtn = document.getElementById('toggleHeaderBar');
        const toggleBtnCollapsed = document.getElementById('toggleHeaderBarCollapsed');
        const headerBar = document.getElementById('headerBar');
        const headerTop = document.querySelector('.header-top');

        if (!toggleBtn || !toggleBtnCollapsed || !headerBar) return;

        // Load saved state from localStorage
        const isCollapsed = localStorage.getItem('headerBarCollapsed') === 'true';
        if (isCollapsed) {
            headerBar.classList.add('collapsed');
            if (headerTop) headerTop.classList.add('header-bar-collapsed');
            toggleBtn.style.display = 'none';
            toggleBtnCollapsed.style.display = 'flex';
        } else {
            toggleBtn.style.display = 'flex';
            toggleBtnCollapsed.style.display = 'none';
        }

        const toggleCollapse = () => {
            const isCurrentlyCollapsed = headerBar.classList.contains('collapsed');

            if (isCurrentlyCollapsed) {
                headerBar.classList.remove('collapsed');
                if (headerTop) headerTop.classList.remove('header-bar-collapsed');
                toggleBtn.style.display = 'flex';
                toggleBtnCollapsed.style.display = 'none';
                localStorage.setItem('headerBarCollapsed', 'false');
            } else {
                headerBar.classList.add('collapsed');
                if (headerTop) headerTop.classList.add('header-bar-collapsed');
                toggleBtn.style.display = 'none';
                toggleBtnCollapsed.style.display = 'flex';
                localStorage.setItem('headerBarCollapsed', 'true');
            }
        };

        toggleBtn.addEventListener('click', toggleCollapse);
        toggleBtnCollapsed.addEventListener('click', toggleCollapse);
    }

    loadAndRender() {
        // Save current selected row ID before rendering
        const currentSelectedId = this.tableRenderer ? this.tableRenderer.getSelectedRowId() : null;

        // Close modal when filtering/searching (unless we're restoring the same selection)
        const wasModalOpen = this.songDetailModal && !this.songDetailModal.modal.classList.contains('hidden');
        if (wasModalOpen && !currentSelectedId) {
            this.songDetailModal.hide();
        }

        // Synchronize header dropdowns with the current filter state
        this.syncHeaderDropdownsFromFilterState();

        let allSongs = this.songManager.getAllSongs();

        // Apply filters
        if (this.currentFilter.favorites) {
            allSongs = allSongs.filter(song => song.favorite === true);
        }

        // Apply genre filter (combine checkboxes, search, and dropdown filters)
        const activeGenres = this.currentFilter.genres || [];
        const genreSearch = (this.currentFilter.genreSearch || '').trim().toLowerCase();

        if (genreSearch !== '') {
            allSongs = allSongs.filter(song => {
                const songGenres = Array.isArray(song.genre) ? song.genre : (song.genre ? [song.genre] : []);
                return songGenres.some(g => g.toLowerCase().includes(genreSearch));
            });
        } else if (activeGenres.length > 0) {
            allSongs = allSongs.filter(song => {
                const songGenres = Array.isArray(song.genre) ? song.genre : (song.genre ? [song.genre] : []);
                if (songGenres.length === 0) {
                    return activeGenres.some(ag => ag.toLowerCase() === 'other');
                }
                const mainGenres = ['rock', 'country', 'r&b', 'edm', 'dance'];
                return songGenres.some(g => {
                    const gLower = g.toLowerCase();
                    if (activeGenres.some(ag => ag.toLowerCase() === gLower)) {
                        return true;
                    }
                    if (!mainGenres.includes(gLower) && activeGenres.some(ag => ag.toLowerCase() === 'other')) {
                        return true;
                    }
                    return false;
                });
            });
        }

        if (this.currentFilter.key && this.currentFilter.key.trim() !== '') {
            const filterKey = this.currentFilter.key.trim();
            allSongs = allSongs.filter(song => {
                const explicitKey = (song.key || '').trim();
                if (this.keysMatch(explicitKey, filterKey)) return true;

                // If no explicit key, check detected key
                if (!explicitKey && this.keyDetector) {
                    const detectedKey = (this.keyDetector.detectFromSong(song) || '').trim();
                    return this.keysMatch(detectedKey, filterKey);
                }

                return false;
            });
        }

        if (this.currentFilter.withYouTube) {
            allSongs = allSongs.filter(song => song.youtubeUrl && song.youtubeUrl.trim() !== '');
        }

        if (this.currentFilter.withoutYouTube) {
            allSongs = allSongs.filter(song => !song.youtubeUrl || song.youtubeUrl.trim() === '');
        }

        if (this.currentFilter.withoutLyrics) {
            allSongs = allSongs.filter(song => {
                const hasFullLyrics = song.fullLyrics && song.fullLyrics.trim() !== '';
                const hasLegacyLyrics = song.lyrics && song.lyrics.trim() !== '';
                return !hasFullLyrics && !hasLegacyLyrics;
            });
        }

        if (this.currentFilter.withoutTimeline) {
            allSongs = allSongs.filter(song => {
                const hasTimeline = song.chordData && song.chordData.chords && song.chordData.chords.length > 0;
                return !hasTimeline;
            });
        }

        if (this.currentFilter.noPublic) {
            allSongs = allSongs.filter(song => !song.isPublic);
        }

        if (this.currentFilter.onlyPublic) {
            allSongs = allSongs.filter(song => song.isPublic);
        }

        // Apply decade/year filter
        const decades = this.currentFilter.decades || [];
        const yearSearch = (this.currentFilter.yearSearch || '').trim();

        if (yearSearch !== '') {
            allSongs = allSongs.filter(song => {
                return song.year && String(song.year).includes(yearSearch);
            });
        } else if (decades.length > 0) {
            allSongs = allSongs.filter(song => {
                if (!song.year) return false;
                const yr = parseInt(song.year);
                if (isNaN(yr)) return false;

                if (yr < 1980) return decades.includes('lt80');
                if (yr >= 1980 && yr < 1990) return decades.includes('80s');
                if (yr >= 1990 && yr < 2000) return decades.includes('90s');
                if (yr >= 2000 && yr < 2010) return decades.includes('00s');
                if (yr >= 2010 && yr < 2020) return decades.includes('10s');
                if (yr >= 2020) return decades.includes('20s');
                return false;
            });
        }

        // Apply setlist filter if a setlist is selected
        if (this.currentSetlistId === '__public__') {
            // Virtual: show only public songs
            allSongs = allSongs.filter(song => song.isPublic);
        } else if (this.currentSetlistId) {
            allSongs = this.setlistManager.getSongsInSetlist(this.currentSetlistId, allSongs);
        }

        // Apply search filter if search term exists
        if (this.searchTerm && this.searchTerm.trim() !== '') {
            const searchLower = this.searchTerm.toLowerCase().trim();
            if (searchLower.startsWith('artist:')) {
                const artistPart = searchLower.substring(7).trim();
                allSongs = allSongs.filter(song => {
                    return song.artist && song.artist.toLowerCase().includes(artistPart);
                });
            } else {
                allSongs = allSongs.filter(song => {
                    const artistMatch = song.artist && song.artist.toLowerCase().includes(searchLower);
                    const titleMatch = song.title && song.title.toLowerCase().includes(searchLower);
                    return artistMatch || titleMatch;
                });
            }
        }

        // Apply sorting
        if (this.sorter) {
            allSongs = this.sorter.applySort(allSongs);
        }

        // Store current songs list for navigation
        this.currentSongsList = allSongs;
        this.songDetailModal.setSongs(allSongs);

        // Set or unset removal handler depending on setlist mode and edit permissions
        if (this.currentSetlistId && this.currentSetlistId !== '__public__' && this.canEditSetlist(this.currentSetlistId)) {
            this.tableRenderer.onRemoveFromSetlist = (songId) => this.handleRemoveFromSetlist(songId);
        } else {
            this.tableRenderer.onRemoveFromSetlist = null;
        }

        this.tableRenderer.render(allSongs);

        // Apply view mode after rendering
        this.updateViewMode();

        // Update profile song count
        this.updateProfileSongCount();

        // Update filter button state
        this.updateFilterButtonState();

        // Restore selected row if it still exists (but don't open modal)
        if (currentSelectedId && this.tableRenderer) {
            // Check if the song still exists in the filtered list
            const songExists = allSongs.some(song => String(song.id) === String(currentSelectedId));
            if (songExists) {
                // Small delay to ensure render is complete
                setTimeout(() => {
                    this.tableRenderer.selectRow(currentSelectedId, true); // Skip callback to prevent modal opening
                }, 50);
            } else {
                // Song no longer exists in filtered list, close modal
                this.songDetailModal.hide();
            }
        } else if (!currentSelectedId && wasModalOpen) {
            // No selection to restore and modal was open, close it
            this.songDetailModal.hide();
        }

        if (typeof window.updateBackBtnVisibility === 'function') {
            window.updateBackBtnVisibility();
        }
    }

    setupFilters() {
        const filterBtn = document.getElementById('filterBtn');
        const filterModal = document.getElementById('filterModal');
        const filterModalClose = document.getElementById('filterModalClose');
        const applyFiltersBtn = document.getElementById('applyFiltersBtn');
        const clearAllFiltersBtn = document.getElementById('clearAllFiltersBtn');
        if (!filterBtn || !filterModal || !applyFiltersBtn) return;

        const filterFavoritesCheckbox = document.getElementById('filterFavoritesCheckbox');
        const filterKeySelect = document.getElementById('filterKeySelect');
        const filterWithYouTubeCheckbox = document.getElementById('filterWithYouTubeCheckbox');
        const filterWithoutYouTubeCheckbox = document.getElementById('filterWithoutYouTubeCheckbox');
        const filterWithoutLyricsCheckbox = document.getElementById('filterWithoutLyricsCheckbox');
        const filterWithoutTimelineCheckbox = document.getElementById('filterWithoutTimelineCheckbox');
        const filterNoPublicCheckbox = document.getElementById('filterNoPublicCheckbox');
        const filterOnlyPublicCheckbox = document.getElementById('filterOnlyPublicCheckbox');

        // Open filter modal
        filterBtn.addEventListener('click', () => {
            this.populateKeySelect();
            this.updateFilterModalState();
            this.pushModalState('filter', () => filterModal.classList.add('hidden'));
            filterModal.classList.remove('hidden');
        });

        // Close filter modal
        filterModalClose.addEventListener('click', () => {
            this.popModalState('filter');
        });

        filterModal.addEventListener('click', (e) => {
            if (e.target === filterModal) {
                this.popModalState('filter');
            }
        });

        // Apply filters
        applyFiltersBtn.addEventListener('click', () => {
            // Get checked genres from checkboxes
            const genreCheckboxes = document.querySelectorAll('.genre-checkbox');
            const checkedGenres = [];
            genreCheckboxes.forEach(cb => {
                if (cb.checked) {
                    checkedGenres.push(cb.value);
                }
            });

            // Get checked decades from checkboxes
            const decadeCheckboxes = document.querySelectorAll('.decade-checkbox');
            const checkedDecades = [];
            decadeCheckboxes.forEach(cb => {
                if (cb.checked) {
                    checkedDecades.push(cb.value);
                }
            });

            this.currentFilter = {
                favorites: filterFavoritesCheckbox.checked,
                key: filterKeySelect.value || '',
                genre: '', // Deprecated in favor of genres array
                withYouTube: filterWithYouTubeCheckbox ? filterWithYouTubeCheckbox.checked : false,
                withoutYouTube: filterWithoutYouTubeCheckbox ? filterWithoutYouTubeCheckbox.checked : false,
                withoutLyrics: filterWithoutLyricsCheckbox ? filterWithoutLyricsCheckbox.checked : false,
                withoutTimeline: filterWithoutTimelineCheckbox ? filterWithoutTimelineCheckbox.checked : false,
                noPublic: filterNoPublicCheckbox.checked,
                onlyPublic: filterOnlyPublicCheckbox.checked,
                // If all 6 genres are checked, set genres to [] (meaning no filter). Otherwise store checked genres.
                genres: checkedGenres.length === 6 ? [] : checkedGenres,
                genreSearch: this.currentFilter.genreSearch || '',
                // If all 6 decades are checked, set decades to [] (meaning no filter). Otherwise store checked decades.
                decades: checkedDecades.length === 6 ? [] : checkedDecades,
                yearSearch: this.currentFilter.yearSearch || ''
            };
            
            this.loadAndRender();
            filterModal.classList.add('hidden');
            this.updateFilterButtonState();
            this.syncHeaderDropdownsFromFilterState();
        });

        // Clear all filters
        clearAllFiltersBtn.addEventListener('click', () => {
            filterFavoritesCheckbox.checked = false;
            filterKeySelect.value = '';
            if (filterWithYouTubeCheckbox) filterWithYouTubeCheckbox.checked = false;
            if (filterWithoutYouTubeCheckbox) filterWithoutYouTubeCheckbox.checked = false;
            if (filterWithoutLyricsCheckbox) filterWithoutLyricsCheckbox.checked = false;
            if (filterWithoutTimelineCheckbox) filterWithoutTimelineCheckbox.checked = false;
            if (filterNoPublicCheckbox) filterNoPublicCheckbox.checked = false;
            if (filterOnlyPublicCheckbox) filterOnlyPublicCheckbox.checked = false;

            // Reset modal checkboxes
            const genreCheckboxes = document.querySelectorAll('.genre-checkbox');
            genreCheckboxes.forEach(cb => cb.checked = true);

            const decadeCheckboxes = document.querySelectorAll('.decade-checkbox');
            decadeCheckboxes.forEach(cb => cb.checked = true);



            // Reset decade filter dropdown UI
            const allYearsBtn = document.getElementById('decadeAllYearsBtn');
            const decadeBtns = document.querySelectorAll('.decade-options-grid .decade-select-btn');
            const decadeSearchInput = document.getElementById('decadeSearchInput');

            if (allYearsBtn) allYearsBtn.classList.add('active');
            if (decadeBtns) decadeBtns.forEach(btn => btn.classList.remove('active'));
            if (decadeSearchInput) decadeSearchInput.value = '';

            // Reset genre filter dropdown UI
            const allGenresBtn = document.getElementById('genreAllGenresBtn');
            const genreBtns = document.querySelectorAll('.genre-options-grid .genre-select-btn');
            const genreSearchInput = document.getElementById('genreSearchInput');

            if (allGenresBtn) allGenresBtn.classList.add('active');
            if (genreBtns) genreBtns.forEach(btn => btn.classList.remove('active'));
            if (genreSearchInput) genreSearchInput.value = '';

            this.currentFilter = {
                favorites: false,
                key: '',
                genre: '',
                withYouTube: false,
                withoutYouTube: false,
                withoutLyrics: false,
                withoutTimeline: false,
                noPublic: false,
                onlyPublic: false,
                decades: [],
                yearSearch: '',
                genres: [],
                genreSearch: ''
            };
            this.loadAndRender();
            this.updateFilterButtonState();
            this.syncHeaderDropdownsFromFilterState();
        });

        // Prevent both YouTube checkboxes from being checked at the same time
        if (filterWithYouTubeCheckbox) {
            filterWithYouTubeCheckbox.addEventListener('change', () => {
                if (filterWithYouTubeCheckbox.checked) {
                    if (filterWithoutYouTubeCheckbox) filterWithoutYouTubeCheckbox.checked = false;
                }
            });
        }

        if (filterWithoutYouTubeCheckbox) {
            filterWithoutYouTubeCheckbox.addEventListener('change', () => {
                if (filterWithoutYouTubeCheckbox.checked) {
                    if (filterWithYouTubeCheckbox) filterWithYouTubeCheckbox.checked = false;
                }
            });
        }

        // Mutually exclusive Public/Private filters
        if (filterNoPublicCheckbox && filterOnlyPublicCheckbox) {
            filterNoPublicCheckbox.addEventListener('change', () => {
                if (filterNoPublicCheckbox.checked) {
                    filterOnlyPublicCheckbox.checked = false;
                }
            });

            filterOnlyPublicCheckbox.addEventListener('change', () => {
                if (filterOnlyPublicCheckbox.checked) {
                    filterNoPublicCheckbox.checked = false;
                }
            });
        }

        // Update filter button state on load
        this.updateFilterButtonState();
    }

    getCombinedKeyLabel(key) {
        if (!key) return '';
        const k = key.trim().toLowerCase();
        
        const relativeKeyMap = {
            'c': 'C / Am', 'am': 'C / Am',
            'g': 'G / Em', 'em': 'G / Em',
            'd': 'D / Bm', 'bm': 'D / Bm',
            'a': 'A / F#m', 'f#m': 'A / F#m', 'gbm': 'A / F#m',
            'e': 'E / C#m', 'c#m': 'E / C#m', 'dbm': 'E / C#m',
            'b': 'B / G#m', 'g#m': 'B / G#m', 'abm': 'B / G#m',
            'f#': 'F# / D#m', 'gb': 'F# / D#m', 'd#m': 'F# / D#m', 'ebm': 'F# / D#m',
            'f': 'F / Dm', 'dm': 'F / Dm',
            'bb': 'Bb / Gm', 'a#': 'Bb / Gm', 'gm': 'Bb / Gm',
            'eb': 'Eb / Cm', 'd#': 'Eb / Cm', 'cm': 'Eb / Cm',
            'ab': 'Ab / Fm', 'g#': 'Ab / Fm', 'fm': 'Ab / Fm',
            'db': 'Db / Bbm', 'c#': 'Db / Bbm', 'bbm': 'Db / Bbm', 'a#m': 'Db / Bbm'
        };

        const standardLabels = [
            'C / Am', 'G / Em', 'D / Bm', 'A / F#m', 'E / C#m', 'B / G#m',
            'F# / D#m', 'F / Dm', 'Bb / Gm', 'Eb / Cm', 'Ab / Fm', 'Db / Bbm'
        ];
        const match = standardLabels.find(label => label.toLowerCase() === k);
        if (match) return match;
        
        if (k.includes('/')) {
            const parts = k.split('/').map(p => p.trim());
            return this.getCombinedKeyLabel(parts[0]);
        }
        
        const mapped = relativeKeyMap[k];
        if (mapped) return mapped;
        
        let clean = k;
        if (clean.endsWith('maj')) clean = clean.slice(0, -3);
        if (clean.endsWith('min')) clean = clean.slice(0, -3) + 'm';
        
        const mappedClean = relativeKeyMap[clean];
        if (mappedClean) return mappedClean;
        
        return key.trim().charAt(0).toUpperCase() + key.trim().slice(1);
    }

    normalizeKeyName(key) {
        return this.getCombinedKeyLabel(key);
    }

    keysMatch(songKey, filterKey) {
        if (!songKey || !filterKey) return false;
        
        const songLabel = this.getCombinedKeyLabel(songKey);
        const filterLabel = this.getCombinedKeyLabel(filterKey);
        
        return songLabel.toLowerCase() === filterLabel.toLowerCase();
    }

    populateKeySelect() {
        const filterKeySelect = document.getElementById('filterKeySelect');
        if (!filterKeySelect) return;

        const fixedKeys = [
            'C / Am',
            'G / Em',
            'D / Bm',
            'A / F#m',
            'E / C#m',
            'B / G#m',
            'F# / D#m',
            'F / Dm',
            'Bb / Gm',
            'Eb / Cm',
            'Ab / Fm',
            'Db / Bbm'
        ];

        // Save current selection
        const currentValue = filterKeySelect.value;

        // Clear and populate
        filterKeySelect.innerHTML = '<option value="">All Keys</option>';
        fixedKeys.forEach(key => {
            const option = document.createElement('option');
            option.value = key;
            option.textContent = key;
            filterKeySelect.appendChild(option);
        });

        // Restore selection
        if (currentValue) {
            filterKeySelect.value = currentValue;
        }
    }

    updateFilterModalState() {
        const filterFavoritesCheckbox = document.getElementById('filterFavoritesCheckbox');
        const filterKeySelect = document.getElementById('filterKeySelect');
        const filterWithYouTubeCheckbox = document.getElementById('filterWithYouTubeCheckbox');
        const filterWithoutYouTubeCheckbox = document.getElementById('filterWithoutYouTubeCheckbox');
        const filterWithoutLyricsCheckbox = document.getElementById('filterWithoutLyricsCheckbox');
        const filterWithoutTimelineCheckbox = document.getElementById('filterWithoutTimelineCheckbox');
        const filterNoPublicCheckbox = document.getElementById('filterNoPublicCheckbox');
        const filterOnlyPublicCheckbox = document.getElementById('filterOnlyPublicCheckbox');

        if (filterFavoritesCheckbox) {
            filterFavoritesCheckbox.checked = this.currentFilter.favorites;
        }
        if (filterKeySelect) {
            filterKeySelect.value = this.currentFilter.key || '';
        }

        // Restore genre checkboxes selection
        const genreCheckboxes = document.querySelectorAll('.genre-checkbox');
        const activeGenres = this.currentFilter.genres || [];
        genreCheckboxes.forEach(cb => {
            if (activeGenres.length === 0) {
                cb.checked = true;
            } else {
                cb.checked = activeGenres.includes(cb.value);
            }
        });

        // Restore decade checkboxes selection
        const decadeCheckboxes = document.querySelectorAll('.decade-checkbox');
        const activeDecades = this.currentFilter.decades || [];
        decadeCheckboxes.forEach(cb => {
            if (activeDecades.length === 0) {
                cb.checked = true;
            } else {
                cb.checked = activeDecades.includes(cb.value);
            }
        });



        if (filterWithYouTubeCheckbox) {
            filterWithYouTubeCheckbox.checked = this.currentFilter.withYouTube;
        }
        if (filterWithoutYouTubeCheckbox) {
            filterWithoutYouTubeCheckbox.checked = this.currentFilter.withoutYouTube;
        }
        if (filterWithoutLyricsCheckbox) {
            filterWithoutLyricsCheckbox.checked = this.currentFilter.withoutLyrics;
        }
        if (filterWithoutTimelineCheckbox) {
            filterWithoutTimelineCheckbox.checked = this.currentFilter.withoutTimeline;
        }
        if (filterNoPublicCheckbox) {
            filterNoPublicCheckbox.checked = this.currentFilter.noPublic;
        }
        if (filterOnlyPublicCheckbox) {
            filterOnlyPublicCheckbox.checked = this.currentFilter.onlyPublic;
        }
    }

    updateFilterButtonState() {
        const filterBtn = document.getElementById('filterBtn');
        if (!filterBtn) return;

        // Check if any filter is active
        const hasActiveFilters = this.currentFilter.favorites ||
            this.currentFilter.key !== '' ||
            (this.currentFilter.genres && this.currentFilter.genres.length > 0) ||
            (this.currentFilter.decades && this.currentFilter.decades.length > 0) ||
            (this.currentFilter.yearSearch && this.currentFilter.yearSearch !== '') ||
            this.currentFilter.withYouTube ||
            this.currentFilter.withoutYouTube ||
            this.currentFilter.withoutLyrics ||
            this.currentFilter.withoutTimeline ||
            this.currentFilter.noPublic ||
            this.currentFilter.onlyPublic;

        if (hasActiveFilters) {
            filterBtn.classList.add('active');
        } else {
            filterBtn.classList.remove('active');
        }
    }

    syncHeaderDropdownsFromFilterState() {
        // Sync decades dropdown
        const allYearsBtn = document.getElementById('decadeAllYearsBtn');
        const decadeBtns = document.querySelectorAll('.decade-options-grid .decade-select-btn');
        const decadeSearchInput = document.getElementById('decadeSearchInput');
        const decades = this.currentFilter.decades || [];
        const yearSearch = this.currentFilter.yearSearch || '';

        if (decadeSearchInput) decadeSearchInput.value = yearSearch;

        if (yearSearch !== '') {
            if (allYearsBtn) allYearsBtn.classList.remove('active');
            if (decadeBtns) decadeBtns.forEach(btn => btn.classList.remove('active'));
        } else if (decades.length > 0) {
            if (allYearsBtn) allYearsBtn.classList.remove('active');
            if (decadeBtns) {
                decadeBtns.forEach(btn => {
                    const dec = btn.dataset.decade;
                    btn.classList.toggle('active', decades.includes(dec));
                });
            }
        } else {
            if (allYearsBtn) allYearsBtn.classList.add('active');
            if (decadeBtns) decadeBtns.forEach(btn => btn.classList.remove('active'));
        }

        // Sync genres dropdown
        const allGenresBtn = document.getElementById('genreAllGenresBtn');
        const genreBtns = document.querySelectorAll('.genre-options-grid .genre-select-btn');
        const genreSearchInput = document.getElementById('genreSearchInput');
        const genres = this.currentFilter.genres || [];
        const genreSearch = this.currentFilter.genreSearch || '';

        if (genreSearchInput) genreSearchInput.value = genreSearch;

        if (genreSearch !== '') {
            if (allGenresBtn) allGenresBtn.classList.remove('active');
            if (genreBtns) genreBtns.forEach(btn => btn.classList.remove('active'));
        } else if (genres.length > 0 && genres.length < (genreBtns ? genreBtns.length : 6)) {
            if (allGenresBtn) allGenresBtn.classList.remove('active');
            if (genreBtns) {
                genreBtns.forEach(btn => {
                    const gen = btn.dataset.genre;
                    btn.classList.toggle('active', genres.includes(gen));
                });
            }
        } else {
            if (allGenresBtn) allGenresBtn.classList.add('active');
            if (genreBtns) genreBtns.forEach(btn => btn.classList.add('active'));
        }
    }

    syncFilterModalFromHeaderState() {
        const genreCheckboxes = document.querySelectorAll('.genre-checkbox');
        const activeGenres = this.currentFilter.genres || [];
        genreCheckboxes.forEach(cb => {
            if (activeGenres.length === 0) {
                cb.checked = true;
            } else {
                cb.checked = activeGenres.includes(cb.value);
            }
        });
        this.updateFilterButtonState();
    }

    setupSearch() {
        const searchInput = document.getElementById('searchInput');
        const clearSearchBtn = document.getElementById('clearSearchBtn');
        if (!searchInput) return;

        // Function to adjust font size based on input width
        const adjustFontSize = () => {
            const inputWidth = searchInput.offsetWidth;
            // Calculate font size based on width
            // Min width: 120px -> font-size: 0.7em
            // Max width: 240px -> font-size: 0.95em
            const minWidth = 120;
            const maxWidth = 240;
            const minFontSize = 0.7;
            const maxFontSize = 0.95;

            // Clamp the width
            const clampedWidth = Math.max(minWidth, Math.min(maxWidth, inputWidth));

            // Calculate font size proportionally
            const ratio = (clampedWidth - minWidth) / (maxWidth - minWidth);
            const fontSize = minFontSize + (maxFontSize - minFontSize) * ratio;

            searchInput.style.fontSize = `${fontSize}em`;
        };

        // Adjust font size on resize
        const resizeObserver = new ResizeObserver(() => {
            adjustFontSize();
        });
        resizeObserver.observe(searchInput);

        // Also adjust on window resize
        window.addEventListener('resize', adjustFontSize);

        // Initial adjustment
        adjustFontSize();

        // Toggle clear button visibility
        const toggleClearButton = () => {
            if (clearSearchBtn) {
                if (searchInput.value.trim() !== '') {
                    clearSearchBtn.classList.remove('hidden');
                } else {
                    clearSearchBtn.classList.add('hidden');
                }
            }
        };

        // Search on input (real-time)
        searchInput.addEventListener('input', (e) => {
            this.searchTerm = e.target.value;
            this.loadAndRender();
            toggleClearButton();
        });

        // Clear search button click
        if (clearSearchBtn) {
            clearSearchBtn.addEventListener('click', () => {
                searchInput.value = '';
                this.searchTerm = '';
                this.loadAndRender();
                searchInput.blur();
                toggleClearButton();
            });
        }

        // Clear search on Escape key, or navigate results on ArrowDown / Enter
        searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                e.preventDefault();
                searchInput.value = '';
                this.searchTerm = '';
                this.loadAndRender();
                searchInput.blur();
                toggleClearButton();
            } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                searchInput.blur();
                const rows = Array.from(document.querySelectorAll('#songsTableBody tr.song-row'));
                if (rows.length > 0) {
                    this.highlightSongRow(rows[0]);
                }
            } else if (e.key === 'Enter') {
                e.preventDefault();
                searchInput.blur();
                const rows = Array.from(document.querySelectorAll('#songsTableBody tr.song-row'));
                if (rows.length > 0) {
                    this.highlightSongRow(rows[0]);
                    this.navigateToSong(rows[0].dataset.id, false);
                }
            }
        });

        // Initial state
        toggleClearButton();
    }

    async handleToggleFavorite(songId) {
        const song = await this.songManager.toggleFavorite(songId);
        this.loadAndRender();
        return song ? song.favorite : false;
    }

    handleTogglePractice(songId) {
        return this.setlistManager.togglePracticeSong(songId);
    }

    setupSetlists() {
        this.updateSetlistSelect();
        this.setupSetlistSelect();
        this.setupCreateSetlist();
        this.setupEditSetlist();
        this.setupDeleteSetlist();
    }

    handleSetlistChange() {
        console.log("Setlists changed, refreshing UI...");
        this.updateSetlistSelect();
        // Only re-render if we are currently viewing a setlist, 
        // to avoid jumping around if the user is browsing 'All Songs'
        if (this.currentSetlistId) {
            this.loadAndRender();
        }
    }

    updateSetlistSelect() {
        const select = document.getElementById('setlistSelect');
        if (!select) return;
        const currentValue = select.value;
        select.innerHTML = '<option value="">All Songs</option>';

        // Add virtual "Public Songs" option if there are any public songs
        const hasPublicSongs = this.songManager.getAllSongs().some(s => s.isPublic);
        if (hasPublicSongs) {
            const publicOption = document.createElement('option');
            publicOption.value = '__public__';
            publicOption.textContent = '🌐 Public Songs';
            select.appendChild(publicOption);
        }

        // Add Practice list right at the top of Setlist choices
        const practiceSetlist = this.setlistManager.getPracticeSetlist();
        if (practiceSetlist) {
            const option = document.createElement('option');
            option.value = practiceSetlist.id;
            option.textContent = '🎯 Practice list';
            select.appendChild(option);
        }

        // Add Beginner setlists right after Practice list
        const beginnerSetlist = this.setlistManager.getSetlist('beginner_setlist_id');
        if (beginnerSetlist) {
            const option = document.createElement('option');
            option.value = 'beginner_setlist_id';
            option.textContent = '🎸 Beginner';
            select.appendChild(option);
        }
        const beginnerKeyboardSetlist = this.setlistManager.getSetlist('beginner_keyboard_setlist_id');
        if (beginnerKeyboardSetlist) {
            const option = document.createElement('option');
            option.value = 'beginner_keyboard_setlist_id';
            option.textContent = '🎹 Beginner';
            select.appendChild(option);
        }

        // Add all other setlists
        this.setlistManager.getAllSetlists().forEach(setlist => {
            if (setlist.id === 'beginner_setlist_id' || setlist.id === 'beginner_keyboard_setlist_id') return; // Already added
            if (practiceSetlist && (setlist.id === practiceSetlist.id || setlist.name.toLowerCase() === 'practice list' || setlist.name.toUpperCase() === 'PRACTICE')) return; // Already added at top
            const option = document.createElement('option');
            option.value = setlist.id;
            option.textContent = setlist.name;
            select.appendChild(option);
        });

        if (currentValue) {
            select.value = currentValue;
        }
    }

    setupSetlistSelect() {
        const select = document.getElementById('setlistSelect');
        if (!select) return;

        const shiftFocusToSonglist = () => {
            select.blur();
            const tableWrapper = document.querySelector('.table-wrapper');
            if (tableWrapper) {
                tableWrapper.focus();
            }
            setTimeout(() => {
                const rows = Array.from(document.querySelectorAll('#songsTableBody tr.song-row'));
                if (rows.length > 0) {
                    this.highlightSongRow(rows[0]);
                }
            }, 60);
        };

        select.addEventListener('change', (e) => {
            this.currentSetlistId = e.target.value || null;
            this.updateButtonsForSetlistMode();
            this.loadAndRender();
            shiftFocusToSonglist();
        });

        select.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === 'Escape') {
                shiftFocusToSonglist();
            }
        });

        // Initial check in case a setlist is already selected
        if (select.value) {
            this.currentSetlistId = select.value;
            this.updateButtonsForSetlistMode();
        }
    }

    updateButtonsForSetlistMode() {
        const deleteBtn = document.getElementById('deleteSetlistBtn');
        const editBtn = document.getElementById('editSetlistBtn');
        const addSongBtn = document.getElementById('addSongBtn');
        const importControls = document.querySelector('.import-export-controls');

        const isBeginnerSetlist = this.currentSetlistId === 'beginner_setlist_id' || this.currentSetlistId === 'beginner_keyboard_setlist_id';
        const user = this.firebaseManager ? this.firebaseManager.getCurrentUser() : null;
        const isAdmin = this.firebaseManager && user && this.firebaseManager.isAdmin(user.uid);
        const showEditDelete = !this.isReadOnlyAccount() && this.currentSetlistId && this.currentSetlistId !== '__public__' && (!isBeginnerSetlist || isAdmin);
        const createSetlistBtn = document.getElementById('createSetlistBtn');
        if (createSetlistBtn) createSetlistBtn.classList.toggle('hidden', this.isReadOnlyAccount());

        if (this.currentSetlistId && this.currentSetlistId !== '__public__') {
            // Show setlist edit and delete buttons for real setlists only if authorized
            if (showEditDelete) {
                if (editBtn) editBtn.classList.remove('hidden');
                if (deleteBtn) deleteBtn.classList.remove('hidden');
            } else {
                if (editBtn) editBtn.classList.add('hidden');
                if (deleteBtn) deleteBtn.classList.add('hidden');
            }
            
            // Hide addSongBtn if viewing read-only beginner setlist and user is not admin
            if (this.isReadOnlyAccount() || (isBeginnerSetlist && !isAdmin)) {
                if (addSongBtn) addSongBtn.classList.add('hidden');
            } else {
                if (addSongBtn) {
                    addSongBtn.classList.remove('hidden');
                    addSongBtn.innerHTML = '<span class="icon">+</span><span class="label">Add</span>';
                    addSongBtn.title = 'Add songs to setlist';
                }
            }
            
            // Hide export, import, and delete all buttons
            if (importControls) {
                importControls.classList.add('hidden');
            }

        } else {
            // Hide setlist edit and delete buttons
            if (editBtn) {
                editBtn.classList.add('hidden');
            }
            if (deleteBtn) {
                deleteBtn.classList.add('hidden');
            }
            // Change button back to icon
            if (addSongBtn) {
                addSongBtn.classList.remove('hidden');
                addSongBtn.innerHTML = '<span class="icon">+</span><span class="label">Add</span>';
                addSongBtn.title = 'Add New Song';
            if (this.isReadOnlyAccount()) addSongBtn.classList.add('hidden');
            }
            // Show export, import, and delete all buttons
            if (importControls) {
                importControls.classList.toggle('hidden', this.isReadOnlyAccount());
            }

        }
    }

    setupCreateSetlist() {
        const createBtn = document.getElementById('createSetlistBtn');
        const modal = document.getElementById('setlistModal');
        const closeBtn = document.getElementById('setlistModalClose');
        const nameInput = document.getElementById('setlistNameInput');
        const submitBtn = document.getElementById('setlistCreateBtn');
        const modalTitle = document.getElementById('setlistModalTitle');
        let editingSetlistId = null;

        const resetModal = () => {
            editingSetlistId = null;
            nameInput.value = '';
            if (modalTitle) {
                modalTitle.textContent = 'Create Setlist';
            }
            if (submitBtn) {
                submitBtn.textContent = 'Create';
            }
        };

        createBtn.addEventListener('click', () => {
            resetModal();
            modal.classList.remove('hidden');
            nameInput.focus();
        });

        closeBtn.addEventListener('click', () => {
            modal.classList.add('hidden');
            resetModal();
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.add('hidden');
                resetModal();
            }
        });

        const saveSetlist = async () => {
            const name = nameInput.value.trim();
            if (name) {
                let setlist;
                if (editingSetlistId) {
                    // Edit mode
                    setlist = await this.setlistManager.updateSetlistName(editingSetlistId, name);
                } else {
                    // Create mode
                    setlist = await this.setlistManager.createSetlist(name);
                }

                if (setlist) {
                    this.currentSetlistId = setlist.id;
                    this.updateSetlistSelect();
                    const select = document.getElementById('setlistSelect');
                    if (select) {
                        select.value = setlist.id;
                    }
                    this.updateButtonsForSetlistMode();
                    this.loadAndRender();
                }

                modal.classList.add('hidden');
                resetModal();
            }
        };

        submitBtn.addEventListener('click', saveSetlist);
        nameInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                saveSetlist();
            } else if (e.key === 'Escape') {
                modal.classList.add('hidden');
                resetModal();
            }
        });

        // Store function to open modal in edit mode
        this.openEditSetlistModal = (setlistId) => {
            const setlist = this.setlistManager.getSetlist(setlistId);
            if (setlist) {
                editingSetlistId = setlistId;
                if (modalTitle) {
                    modalTitle.textContent = 'Edit Setlist';
                }
                if (submitBtn) {
                    submitBtn.textContent = 'Save';
                }
                nameInput.value = setlist.name;
                modal.classList.remove('hidden');
                nameInput.focus();
                nameInput.select();
            }
        };
    }

    setupEditSetlist() {
        const editBtn = document.getElementById('editSetlistBtn');

        editBtn.addEventListener('click', () => {
            if (this.currentSetlistId && this.openEditSetlistModal) {
                this.openEditSetlistModal(this.currentSetlistId);
            }
        });
    }

    setupDeleteSetlist() {
        const deleteBtn = document.getElementById('deleteSetlistBtn');
        deleteBtn.addEventListener('click', async () => {
            if (this.currentSetlistId) {
                const setlist = this.setlistManager.getSetlist(this.currentSetlistId);
                if (setlist) {
                    if (confirm(`Are you sure you want to delete the setlist "${setlist.name}"?`)) {
                        await this.setlistManager.deleteSetlist(this.currentSetlistId);
                        this.currentSetlistId = null;
                        this.updateSetlistSelect();
                        const select = document.getElementById('setlistSelect');
                        select.value = '';
                        // Reset to "All Songs" view
                        this.updateButtonsForSetlistMode();
                        // Load all songs (reset to "All Songs" view)
                        this.loadAndRender();
                    }
                }
            }
        });
    }

    setupAddSongsToSetlistModal() {
        const modal = document.getElementById('addSongsToSetlistModal');
        const closeBtn = document.getElementById('addSongsModalClose');
        const cancelBtn = document.getElementById('cancelAddSongsBtn');
        const addBtn = document.getElementById('addSelectedSongsBtn');
        const searchInput = document.getElementById('addSongsSearchInput');
        const clearSearchBtn = document.getElementById('clearAddSongsSearch');
        const sortButtons = modal.querySelectorAll('.sort-option');
        const directionBtn = document.getElementById('toggleSortDirection');
        const selectAllBtn = document.getElementById('selectAllSongs');
        const deselectAllBtn = document.getElementById('deselectAllSongs');

        if (!modal) return;

        const closeModal = () => {
            modal.classList.add('hidden');
            this.activeAddSongsSetlistId = null;
        };

        closeBtn.addEventListener('click', () => this.popModalState('addSongsToSetlist'));
        cancelBtn.addEventListener('click', () => this.popModalState('addSongsToSetlist'));

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.popModalState('addSongsToSetlist');
            }
        });

        // Sorting
        sortButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                // Update active state
                sortButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                this.addSongsSortField = btn.dataset.field;
                this.renderAddSongsList();
            });
        });

        directionBtn.addEventListener('click', () => {
            this.addSongsSortDirection = this.addSongsSortDirection === 'asc' ? 'desc' : 'asc';
            directionBtn.textContent = this.addSongsSortDirection === 'asc' ? 'A → Z' : 'Z → A';
            this.renderAddSongsList();
        });

        // Searching
        searchInput.addEventListener('input', (e) => {
            this.addSongsSearchTerm = e.target.value;
            // Show/hide clear button
            if (this.addSongsSearchTerm.trim()) {
                clearSearchBtn.classList.remove('hidden');
            } else {
                clearSearchBtn.classList.add('hidden');
            }
            this.renderAddSongsList();
        });

        clearSearchBtn.addEventListener('click', () => {
            searchInput.value = '';
            this.addSongsSearchTerm = '';
            clearSearchBtn.classList.add('hidden');
            this.renderAddSongsList();
            searchInput.focus();
        });

        // Select/Deselect All
        selectAllBtn.addEventListener('click', () => {
            const container = document.getElementById('songsListContainer');
            const checkboxes = container.querySelectorAll('.song-select-checkbox');
            checkboxes.forEach(cb => cb.checked = true);
            this.updateSelectedCount();
        });

        deselectAllBtn.addEventListener('click', () => {
            const container = document.getElementById('songsListContainer');
            const checkboxes = container.querySelectorAll('.song-select-checkbox');
            checkboxes.forEach(cb => cb.checked = false);
            this.updateSelectedCount();
        });

        // Add selected songs
        addBtn.addEventListener('click', async () => {
            const container = document.getElementById('songsListContainer');
            const checkedBoxes = container.querySelectorAll('input[type="checkbox"]:checked:not(:disabled)');
            const songIds = Array.from(checkedBoxes).map(cb => cb.value);

            if (songIds.length === 0) {
                alert('Please select at least one song.');
                return;
            }

            const targetSetlistId = this.activeAddSongsSetlistId || this.currentSetlistId;
            console.log(`[AddSongs] Targeting setlist: ${targetSetlistId} (active: ${this.activeAddSongsSetlistId}, current: ${this.currentSetlistId})`);

            if (targetSetlistId) {
                try {
                    console.log(`[AddSongs] Adding ${songIds.length} songs:`, songIds);
                    const success = await this.setlistManager.addSongsToSetlist(targetSetlistId, songIds);

                    if (success) {
                        console.log(`[AddSongs] Manager returned success. Refreshing UI...`);
                        this.showHUD('Song(s) added to the setlist');

                        // Explicitly refresh even if listener fails to fire
                        this.loadAndRender();
                    } else {
                        console.warn('[AddSongs] Manager returned false (songs might already be in setlist).');
                        this.showHUD('Song(s) are already in the setlist');
                        // Still refresh to show what's there
                        this.loadAndRender();
                    }

                    this.popModalState('addSongsToSetlist');
                } catch (error) {
                    console.error('[AddSongs] Error adding songs to setlist:', error);
                    alert('Error adding songs to setlist.');
                }
            } else {
                console.error('[AddSongs] No target setlist ID found!');
                alert('Error: No setlist selected.');
            }
        });
    }
    setupAddToSetlistSingleModal() {
        const modal = document.getElementById('addToSetlistSingleModal');
        const closeBtn = document.getElementById('addToSetlistSingleModalClose');
        const cancelBtn = document.getElementById('addToSetlistSingleCancelBtn');
        const confirmBtn = document.getElementById('addToSetlistSingleConfirmBtn');
        const select = document.getElementById('addToSetlistSelect');

        if (!modal) return;

        this.activeAddToSetlistSongId = null;

        const closeModal = () => {
            modal.classList.add('hidden');
            this.activeAddToSetlistSongId = null;
        };

        closeBtn.addEventListener('click', closeModal);
        cancelBtn.addEventListener('click', closeModal);

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });

        confirmBtn.addEventListener('click', async () => {
            const setlistId = select.value;
            if (setlistId && this.activeAddToSetlistSongId) {
                try {
                    await this.setlistManager.addSongsToSetlist(setlistId, [this.activeAddToSetlistSongId]);
                    const song = this.songManager.getSongById(this.activeAddToSetlistSongId);
                    const title = song ? song.title : 'Song';

                    this.showHUD('Song(s) added to the setlist');
                    closeModal();
                } catch (error) {
                    console.error('Error adding song to setlist:', error);
                    this.confirmationModal.show('Error', 'Failed to add song to setlist.', () => { }, null, 'OK', 'danger', true);
                }
            } else {
                this.confirmationModal.show('Wait', 'Please select a setlist first.', () => { }, null, 'OK', 'primary', true);
            }
        });
    }

    openAddToSetlistSingleModal(songId) {
        if (this.isReadOnlyAccount()) {
            this.showHUD('Read-only account: create your own account to modify setlists.', 'error');
            return;
        }
        const modal = document.getElementById('addToSetlistSingleModal');
        const select = document.getElementById('addToSetlistSelect');

        if (!modal || !select) return;

        this.activeAddToSetlistSongId = songId;

        // Populate select
        select.innerHTML = '<option value="" disabled selected>Select a setlist...</option>';
        const setlists = this.setlistManager.getAllSetlists();

        if (setlists.length === 0) {
            const option = document.createElement('option');
            option.textContent = "No setlists found";
            option.disabled = true;
            select.appendChild(option);
        } else {
            const user = this.firebaseManager ? this.firebaseManager.getCurrentUser() : null;
            const isAdmin = this.firebaseManager && user && this.firebaseManager.isAdmin(user.uid);
            
            // Add Beginner first if admin
            if (isAdmin) {
                const beginnerSetlist = this.setlistManager.getSetlist('beginner_setlist_id');
                if (beginnerSetlist) {
                    const option = document.createElement('option');
                    option.value = 'beginner_setlist_id';
                    option.textContent = '🎸 Beginner';
                    select.appendChild(option);
                }
                const beginnerKeyboardSetlist = this.setlistManager.getSetlist('beginner_keyboard_setlist_id');
                if (beginnerKeyboardSetlist) {
                    const option = document.createElement('option');
                    option.value = 'beginner_keyboard_setlist_id';
                    option.textContent = '🎹 Beginner';
                    select.appendChild(option);
                }
            }

            setlists.forEach(setlist => {
                if (setlist.id === 'beginner_setlist_id' || setlist.id === 'beginner_keyboard_setlist_id') return; // Already added
                const option = document.createElement('option');
                option.value = setlist.id;
                option.textContent = setlist.name;
                select.appendChild(option);
            });
        }

        modal.classList.remove('hidden');
    }

    canEditSetlist(setlistId) {
        if (this.isReadOnlyAccount()) return false;
        if (setlistId === 'beginner_setlist_id' || setlistId === 'beginner_keyboard_setlist_id') {
            const user = this.firebaseManager ? this.firebaseManager.getCurrentUser() : null;
            const isAdmin = this.firebaseManager && user && this.firebaseManager.isAdmin(user.uid);
            return !!isAdmin;
        }
        return true;
    }

    canRemoveFromAnySetlist(songId) {
        const containingSetlists = this.setlistManager.getAllSetlists().filter(setlist => 
            setlist.songIds && setlist.songIds.some(id => String(id) === String(songId)) && this.canEditSetlist(setlist.id)
        );
        return containingSetlists.length > 0;
    }

    handleRemoveFromSetlistFromModal(songId) {
        const containingSetlists = this.setlistManager.getAllSetlists().filter(setlist => 
            setlist.songIds && setlist.songIds.some(id => String(id) === String(songId)) && this.canEditSetlist(setlist.id)
        );

        if (containingSetlists.length === 0) {
            this.showHUD('Song is not in any editable setlist', 'error');
            return;
        }

        if (containingSetlists.length === 1) {
            // Only 1 setlist, directly show confirmation
            const setlist = containingSetlists[0];
            const song = this.songManager.getSongById(songId);
            const title = song ? song.title : 'this song';

            this.showConfirm({
                title: 'Remove from setlist?',
                message: `Remove "${title}" from the setlist "${setlist.name}"?\n(Song will stay in your library)`,
                confirmText: 'Remove',
                type: 'danger'
            }, async (confirmed) => {
                if (confirmed) {
                    const success = await this.setlistManager.removeSongFromSetlist(setlist.id, songId);
                    if (success) {
                        this.showHUD('Song removed from setlist');
                        this.loadAndRender();
                    } else {
                        this.showHUD('Failed to remove song from setlist', 'error');
                    }
                }
            });
        } else {
            // Multiple setlists, open choice modal
            this.openRemoveFromSetlistSingleModal(songId, containingSetlists);
        }
    }

    setupRemoveFromSetlistSingleModal() {
        const modal = document.getElementById('removeFromSetlistSingleModal');
        const closeBtn = document.getElementById('removeFromSetlistSingleModalClose');
        const cancelBtn = document.getElementById('removeFromSetlistSingleCancelBtn');
        const confirmBtn = document.getElementById('removeFromSetlistSingleConfirmBtn');
        const select = document.getElementById('removeFromSetlistSelect');

        if (!modal) return;

        this.activeRemoveFromSetlistSongId = null;

        const closeModal = () => {
            modal.classList.add('hidden');
            this.activeRemoveFromSetlistSongId = null;
        };

        if (closeBtn) closeBtn.addEventListener('click', closeModal);
        if (cancelBtn) cancelBtn.addEventListener('click', closeModal);

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });

        if (confirmBtn) {
            confirmBtn.addEventListener('click', async () => {
                const setlistId = select.value;
                const songId = this.activeRemoveFromSetlistSongId;
                if (setlistId && songId) {
                    const song = this.songManager.getSongById(songId);
                    const title = song ? song.title : 'this song';
                    const setlist = this.setlistManager.getSetlist(setlistId);
                    const setlistName = setlist ? setlist.name : 'selected setlist';

                    closeModal(); // Hide selection modal before showing confirmation

                    this.showConfirm({
                        title: 'Remove from setlist?',
                        message: `Remove "${title}" from the setlist "${setlistName}"?\n(Song will stay in your library)`,
                        confirmText: 'Remove',
                        type: 'danger'
                    }, async (confirmed) => {
                        if (confirmed) {
                            try {
                                const success = await this.setlistManager.removeSongFromSetlist(setlistId, songId);
                                if (success) {
                                    this.showHUD('Song removed from setlist');
                                    this.loadAndRender();
                                } else {
                                    this.showHUD('Failed to remove song from setlist', 'error');
                                }
                            } catch (error) {
                                console.error('Error removing song from setlist:', error);
                                this.confirmationModal.show('Error', 'Failed to remove song from setlist.', () => { }, null, 'OK', 'danger', true);
                            }
                        }
                    });
                } else {
                    this.confirmationModal.show('Wait', 'Please select a setlist first.', () => { }, null, 'OK', 'primary', true);
                }
            });
        }
    }

    openRemoveFromSetlistSingleModal(songId, containingSetlists) {
        const modal = document.getElementById('removeFromSetlistSingleModal');
        const select = document.getElementById('removeFromSetlistSelect');

        if (!modal || !select) return;

        this.activeRemoveFromSetlistSongId = songId;

        // Populate select with only the setlists that contain this song
        select.innerHTML = '<option value="" disabled selected>Select a setlist...</option>';
        containingSetlists.forEach(setlist => {
            const option = document.createElement('option');
            option.value = setlist.id;
            option.textContent = setlist.name;
            select.appendChild(option);
        });

        modal.classList.remove('hidden');
    }

    openAddSongsToSetlistModal() {
        if (this.isReadOnlyAccount()) {
            this.showHUD('Read-only account: create your own account to modify setlists.', 'error');
            return;
        }
        const modal = document.getElementById('addSongsToSetlistModal');
        const modalTitle = document.getElementById('addSongsModalTitle');
        const searchInput = document.getElementById('addSongsSearchInput');
        const clearSearchBtn = document.getElementById('clearAddSongsSearch');
        const setlist = this.setlistManager.getSetlist(this.currentSetlistId);

        if (!modal || !setlist) return;

        this.activeAddSongsSetlistId = this.currentSetlistId;
        this.addSongsSearchTerm = '';
        if (searchInput) searchInput.value = '';
        if (clearSearchBtn) clearSearchBtn.classList.add('hidden');
        if (modalTitle) modalTitle.textContent = `Add songs to "${setlist.name}"`;

        this.renderAddSongsList();

        this.pushModalState('addSongsToSetlist', () => {
            modal.classList.add('hidden');
            this.activeAddSongsSetlistId = null;
        });
        modal.classList.remove('hidden');
        if (searchInput) {
            // Increase timeout slightly so it doesn't fight with the opening animation
            setTimeout(() => searchInput.focus(), 350);
        }
    }

    renderAddSongsList() {
        if (this.activeAddSongsSetlistId) {
            const setlist = this.setlistManager.getSetlist(this.activeAddSongsSetlistId);
            if (setlist) {
                this.populateSongsList(setlist);
            }
        }
    }



    populateSongsList(setlist) {
        const container = document.getElementById('songsListContainer');
        if (!container) return;

        // Set a min-height while rebuilding to prevent the modal from collapsing
        // and shifting its center point (the "flicker")
        container.style.minHeight = container.offsetHeight > 0 ? `${container.offsetHeight}px` : '200px';

        if (typeof this.updateAddSongsSortControls === 'function') {
            this.updateAddSongsSortControls();
        }

        // Always read the live search input value so filtering reacts instantly
        const searchInput = document.getElementById('addSongsSearchInput');
        const clearSearchBtn = document.getElementById('clearAddSongsSearch');
        const rawSearchTerm = searchInput ? searchInput.value : (this.addSongsSearchTerm || '');
        const searchTerm = rawSearchTerm.trim().toLowerCase();

        // Keep the stored search term and clear button state in sync with the UI
        this.addSongsSearchTerm = rawSearchTerm;
        if (clearSearchBtn) {
            if (searchTerm) {
                clearSearchBtn.classList.remove('hidden');
            } else {
                clearSearchBtn.classList.add('hidden');
            }
        }
        const sortField = this.addSongsSortField || 'title';
        const secondaryField = sortField === 'artist' ? 'title' : 'artist';
        const directionMultiplier = this.addSongsSortDirection === 'desc' ? -1 : 1;
        const normalize = (value) => (value || '').trim().toLowerCase();

        const allSongs = this.songManager.getAllSongs()
            .slice()
            .sort((a, b) => {
                const primaryCompare = normalize(a[sortField]).localeCompare(normalize(b[sortField]));
                if (primaryCompare !== 0) {
                    return primaryCompare * directionMultiplier;
                }

                const secondaryCompare = normalize(a[secondaryField]).localeCompare(normalize(b[secondaryField]));
                return secondaryCompare * directionMultiplier;
            })
            .filter(song => {
                if (!searchTerm) return true;
                const artist = (song.artist || '').toLowerCase();
                const title = (song.title || '').toLowerCase();
                return artist.includes(searchTerm) || title.includes(searchTerm);
            });
        const songsInSetlist = setlist.songIds || [];

        // Use DocumentFragment for atomic update
        const fragment = document.createDocumentFragment();

        if (allSongs.length === 0) {
            const emptyMessage = document.createElement('p');
            emptyMessage.className = 'no-songs-message';
            emptyMessage.textContent = searchTerm ? 'No songs match your search.' : 'No songs available.';
            fragment.appendChild(emptyMessage);
        } else {
            allSongs.forEach(song => {
                const isInSetlist = songsInSetlist.includes(song.id);

                const songItem = document.createElement('div');
                songItem.className = 'song-item';
                if (isInSetlist) {
                    songItem.classList.add('in-setlist');
                }

                const checkbox = document.createElement('input');
                checkbox.type = 'checkbox';
                checkbox.className = 'song-select-checkbox';
                checkbox.value = song.id;
                checkbox.id = `song-${song.id}`;
                checkbox.disabled = isInSetlist;
                if (isInSetlist) {
                    checkbox.checked = true;
                }

                // Sync count on change
                checkbox.addEventListener('change', () => this.updateSelectedCount());

                const label = document.createElement('label');
                label.htmlFor = `song-${song.id}`;
                label.textContent = `${song.artist || 'Unknown'} - ${song.title || 'No title'}`;
                if (isInSetlist) {
                    label.innerHTML += ' <span class="in-setlist-badge">(already in setlist)</span>';
                }

                songItem.appendChild(checkbox);
                songItem.appendChild(label);
                fragment.appendChild(songItem);
            });
        }

        // Apply all at once
        container.innerHTML = '';
        container.appendChild(fragment);

        // Remove min-height after a brief delay to allow layout to settle
        requestAnimationFrame(() => {
            container.style.minHeight = '';
            this.updateSelectedCount();
        });
    }

    updateSelectedCount() {
        const container = document.getElementById('songsListContainer');
        const checkboxes = container.querySelectorAll('input[type="checkbox"]:checked:not(:disabled)');
        const countSpan = document.getElementById('selectedCount');
        countSpan.textContent = `${checkboxes.length} selected`;
    }

    setupDeselect() {
        const deselectBtn = document.getElementById('deselectBtn');
        if (deselectBtn) {
            deselectBtn.addEventListener('click', () => {
                this.deselectRow();
            });
        }

        // Escape key to deselect and Space bar to scroll
        document.addEventListener('keydown', (e) => {
            // Forward keys to Scrolling Chords Modal if it's open
            const scrollingModal = document.getElementById('scrollingChordsModal');
            if (scrollingModal && !scrollingModal.classList.contains('timeline-hidden')) {
                const frame = document.getElementById('scrollingChordsFrame');
                // Forward playback controls to Scrolling Chords timeline (Space, Escape, Left, Right, R)
                const isTimelineKey = e.code === 'Space' || e.key === 'Escape' ||
                                      e.key === 'ArrowLeft' || e.key === 'ArrowRight' ||
                                      ((e.key === 'r' || e.key === 'R') && !e.ctrlKey && !e.metaKey && !e.altKey);
                if (frame && frame.contentWindow && isTimelineKey) {
                    // Don't forward if user is typing in an input inside the parent
                    const activeTag = document.activeElement ? document.activeElement.tagName : '';
                    const isInput = activeTag === 'INPUT' || activeTag === 'TEXTAREA' || 
                                    (document.activeElement && document.activeElement.isContentEditable);
                    if (!isInput) {
                        e.preventDefault();
                        frame.contentWindow.postMessage({ 
                            type: 'forwardKeyDown', 
                            key: e.key, 
                            code: e.code, 
                            ctrlKey: e.ctrlKey, 
                            metaKey: e.metaKey,
                            altKey: e.altKey 
                        }, '*');
                        return;
                    }
                }
            }

            if (e.key === 'Escape' && this.tableRenderer.getSelectedRowId()) {
                this.deselectRow();
            }

            if (e.code === 'Space') {
                const activeTag = document.activeElement ? document.activeElement.tagName : '';
                const isInput = activeTag === 'INPUT' || activeTag === 'TEXTAREA' || 
                                (document.activeElement && document.activeElement.isContentEditable);
                
                const wrapper = document.querySelector('.table-wrapper');
                const isFocusInsideWrapper = wrapper && wrapper.contains(document.activeElement);
                
                const isModalOpen = document.querySelector('.modal:not(.hidden)') !== null || 
                                    (document.getElementById('scrollingChordsModal') && !document.getElementById('scrollingChordsModal').classList.contains('timeline-hidden'));

                if (!isInput && !isModalOpen && !isFocusInsideWrapper) {
                    if (wrapper && wrapper.scrollHeight > wrapper.clientHeight) {
                        e.preventDefault();
                        const scrollAmount = wrapper.clientHeight * 0.8;
                        const direction = e.shiftKey ? -1 : 1;
                        wrapper.scrollBy({ top: scrollAmount * direction, behavior: 'smooth' });
                    }
                }
            }
        });
    }

    deselectRow() {
        this.tableRenderer.selectRow(null);
    }

    setupTableKeyboardNavigation() {
        document.addEventListener('keydown', (e) => {
            // Only operate if song table exists on this page (i.e. songlist.html)
            const songsTable = document.getElementById('songsTable');
            if (!songsTable) return;

            // Do not handle if user is typing in an input, textarea, or contenteditable
            const activeEl = document.activeElement;
            const activeTag = activeEl ? activeEl.tagName : '';

            // If the setlist dropdown was left focused, blur it and shift focus back to the songlist
            if (activeEl && activeEl.id === 'setlistSelect') {
                activeEl.blur();
                const tableWrapper = document.querySelector('.table-wrapper');
                if (tableWrapper) tableWrapper.focus();
            }

            const isInput = activeTag === 'INPUT' || activeTag === 'TEXTAREA' || 
                            (activeTag === 'SELECT' && activeEl && activeEl.id !== 'setlistSelect') ||
                            (activeEl && activeEl.isContentEditable);
            if (isInput) return;

            // Do not intercept if user is inline-editing a table row
            if (this.tableRenderer && this.tableRenderer.editingRowId) return;

            // Do not intercept browser modifier keys (Cmd+R, Ctrl+R, Cmd+P, Ctrl+P, Alt, etc.)
            if (e.ctrlKey || e.metaKey || e.altKey) return;

            // Only respond when all the songs are showing (no modal, timeline, trainer, or custom panel open)
            const songDetailModal = document.getElementById('songDetailModal');
            const isSongDetailOpen = songDetailModal && !songDetailModal.classList.contains('hidden');

            const isModalOpen = isSongDetailOpen ||
                                document.querySelector('.modal:not(.hidden)') !== null ||
                                (document.getElementById('scrollingChordsModal') && !document.getElementById('scrollingChordsModal').classList.contains('timeline-hidden')) ||
                                (document.getElementById('chordTrainerModal') && !document.getElementById('chordTrainerModal').classList.contains('hidden')) ||
                                (document.getElementById('dashboardPanel') && !document.getElementById('dashboardPanel').classList.contains('hidden')) ||
                                (document.getElementById('customSidebarView') && !document.getElementById('customSidebarView').classList.contains('hidden'));
            if (isModalOpen) return;

            // Check that the table wrapper is visible (all songs table is displayed)
            const tableWrapper = document.querySelector('.table-wrapper');
            if (!tableWrapper || tableWrapper.classList.contains('hidden') || tableWrapper.offsetParent === null) return;

            const key = e.key;

            // 1. 'R' or 'r': Random button (HOLD ~600ms to activate)
            if (key === 'r' || key === 'R') {
                if (e.repeat) return; // ignore key-repeat
                e.preventDefault();
                this._holdTimers = this._holdTimers || {};
                clearTimeout(this._holdTimers['r']);
                const randomBtn = document.getElementById('randomSongBtn');
                if (randomBtn) randomBtn.classList.add('hold-pending');
                this._holdTimers['r'] = setTimeout(() => {
                    delete this._holdTimers['r'];
                    if (randomBtn) randomBtn.classList.remove('hold-pending');
                    if (randomBtn) { randomBtn.click(); } else { this.openRandomSong(); }
                }, 600);
                return;
            }

            // 2. 'P' or 'p': Practice button (HOLD ~600ms to activate)
            if (key === 'p' || key === 'P') {
                if (e.repeat) return; // ignore key-repeat
                e.preventDefault();
                this._holdTimers = this._holdTimers || {};
                clearTimeout(this._holdTimers['p']);
                const practiceBtn = document.getElementById('practiceRandomBtn');
                if (practiceBtn) practiceBtn.classList.add('hold-pending');
                this._holdTimers['p'] = setTimeout(() => {
                    delete this._holdTimers['p'];
                    if (practiceBtn) practiceBtn.classList.remove('hold-pending');
                    if (practiceBtn) { practiceBtn.click(); } else { this.openPracticeRandomSong(); }
                }, 600);
                return;
            }

            // Get all song rows currently rendered in the table
            const rows = Array.from(document.querySelectorAll('#songsTableBody tr.song-row'));
            if (rows.length === 0) return;

            // 3. ArrowDown: go DOWN 1 song
            if (key === 'ArrowDown' || key === 'Down') {
                e.preventDefault();
                if (activeEl && activeEl.tagName === 'BUTTON') {
                    activeEl.blur();
                }

                const currentIndex = rows.findIndex(row => 
                    row.classList.contains('keyboard-highlighted') || 
                    row.classList.contains('selected') || 
                    (this.tableRenderer && String(row.dataset.id) === String(this.tableRenderer.getSelectedRowId()))
                );

                let targetIndex;
                if (currentIndex === -1) {
                    targetIndex = this.getFirstVisibleRowIndex(rows, tableWrapper);
                } else {
                    targetIndex = Math.min(currentIndex + 1, rows.length - 1);
                }

                this.highlightSongRow(rows[targetIndex]);
                return;
            }

            // 4. ArrowUp: go UP 1 song
            if (key === 'ArrowUp' || key === 'Up') {
                e.preventDefault();
                if (activeEl && activeEl.tagName === 'BUTTON') {
                    activeEl.blur();
                }

                const currentIndex = rows.findIndex(row => 
                    row.classList.contains('keyboard-highlighted') || 
                    row.classList.contains('selected') || 
                    (this.tableRenderer && String(row.dataset.id) === String(this.tableRenderer.getSelectedRowId()))
                );

                let targetIndex;
                if (currentIndex === -1) {
                    targetIndex = this.getFirstVisibleRowIndex(rows, tableWrapper);
                } else {
                    targetIndex = Math.max(currentIndex - 1, 0);
                }

                this.highlightSongRow(rows[targetIndex]);
                return;
            }

            // 5. Enter: open the current highlighted song
            if (key === 'Enter') {
                if (activeEl && (activeEl.tagName === 'BUTTON' || activeEl.tagName === 'A')) {
                    return;
                }

                let currentHighlightedRow = rows.find(row => 
                    row.classList.contains('keyboard-highlighted') || 
                    row.classList.contains('selected') || 
                    (this.tableRenderer && String(row.dataset.id) === String(this.tableRenderer.getSelectedRowId()))
                );

                if (!currentHighlightedRow && rows.length > 0) {
                    const firstIdx = this.getFirstVisibleRowIndex(rows, tableWrapper);
                    currentHighlightedRow = rows[firstIdx];
                    this.highlightSongRow(currentHighlightedRow);
                }

                if (currentHighlightedRow && currentHighlightedRow.dataset.id) {
                    e.preventDefault();
                    this.navigateToSong(currentHighlightedRow.dataset.id, false);
                }
                return;
            }

            // 6. Letter key (A-Z): jump to first song starting with that letter
            //    R and P are consumed above by hold-timer logic, so they won't reach here.
            if (key.length === 1 && /^[a-zA-Z]$/.test(key)) {
                e.preventDefault();
                const letter = key.toLowerCase();
                const sortCol = (this.sorter && this.sorter.getCurrentSort && this.sorter.getCurrentSort().column) || 'title';
                const cellSelector = (sortCol === 'artist') ? '.artist-cell' : '.title-cell';
                const allRows = Array.from(document.querySelectorAll('#songsTableBody tr.song-row'));
                const targetRow = allRows.find(row => {
                    const text = (row.querySelector(cellSelector)?.textContent || '').trim().toLowerCase();
                    // Skip leading articles so 'The Beatles' sorts under B
                    const normalized = text.replace(/^(the |a |an )\s*/i, '');
                    return normalized.startsWith(letter);
                });
                if (targetRow) {
                    this.highlightSongRow(targetRow);
                }
                return;
            }
        });

        // Cancel R/P hold timers on keyup — quick tap does NOT trigger Random/Practice
        document.addEventListener('keyup', (e) => {
            const songsTable = document.getElementById('songsTable');
            if (!songsTable) return;
            if (e.ctrlKey || e.metaKey || e.altKey) return;
            this._holdTimers = this._holdTimers || {};
            if (e.key === 'r' || e.key === 'R') {
                if (this._holdTimers['r']) {
                    clearTimeout(this._holdTimers['r']);
                    delete this._holdTimers['r'];
                    const btn = document.getElementById('randomSongBtn');
                    if (btn) btn.classList.remove('hold-pending');
                }
            }
            if (e.key === 'p' || e.key === 'P') {
                if (this._holdTimers['p']) {
                    clearTimeout(this._holdTimers['p']);
                    delete this._holdTimers['p'];
                    const btn = document.getElementById('practiceRandomBtn');
                    if (btn) btn.classList.remove('hold-pending');
                }
            }
        });
    }

    getFirstVisibleRowIndex(rows, wrapper) {
        if (!wrapper || rows.length === 0) return 0;
        const wrapperRect = wrapper.getBoundingClientRect();
        const thead = wrapper.querySelector('thead');
        const headerHeight = thead ? thead.offsetHeight : 60;
        const visibleTop = wrapperRect.top + headerHeight;
        const found = rows.findIndex(row => {
            const rect = row.getBoundingClientRect();
            return rect.bottom > visibleTop + 5 && rect.top < wrapperRect.bottom;
        });
        return found >= 0 ? found : 0;
    }

    highlightSongRow(row) {
        if (!row) return;
        const songId = row.dataset.id;
        if (this.tableRenderer) {
            this.tableRenderer.highlightRow(songId, true);
        } else {
            document.querySelectorAll('#songsTableBody tr.song-row').forEach(r => {
                r.classList.remove('selected', 'keyboard-highlighted');
            });
            row.classList.add('selected', 'keyboard-highlighted');
            this.scrollRowIntoView(row);
        }
    }

    scrollRowIntoView(target) {
        if (!target) return;
        if (this.tableRenderer && typeof this.tableRenderer.scrollRowIntoView === 'function') {
            this.tableRenderer.scrollRowIntoView(target);
            return;
        }
        const wrapper = target.closest('.table-wrapper') || document.querySelector('.table-wrapper');
        if (!wrapper) {
            target.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
            return;
        }
        const thead = wrapper.querySelector('thead');
        const headerHeight = thead ? thead.offsetHeight : 60;
        const wrapperRect = wrapper.getBoundingClientRect();
        const targetRect = target.getBoundingClientRect();
        const visibleTop = wrapperRect.top + headerHeight;
        const visibleBottom = wrapperRect.bottom;

        if (!target.previousElementSibling) {
            wrapper.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }

        if (targetRect.top < visibleTop) {
            const scrollDiff = targetRect.top - visibleTop - 4;
            wrapper.scrollBy({ top: scrollDiff, behavior: 'smooth' });
        } else if (targetRect.bottom > visibleBottom) {
            const scrollDiff = targetRect.bottom - visibleBottom + 6;
            wrapper.scrollBy({ top: scrollDiff, behavior: 'smooth' });
        }
    }

    async addExampleSongIfEmpty() {
        if (this.songManager.getAllSongs().length === 0) {
            try {
                // Load default songs from JSON file
                const response = await fetch('js/data/defaultSongs.json');
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const data = await response.json();

                // Check if data has the expected structure
                if (data && data.songs && Array.isArray(data.songs) && data.songs.length > 0) {
                    // Add all default songs
                    for (const song of data.songs) {
                        await this.songManager.addSong(song);
                    }

                    // Import setlists if present
                    if (data.setlists && Array.isArray(data.setlists) && data.setlists.length > 0) {
                        await this.setlistManager.importSetlists(data.setlists);
                    }
                } else {
                    // Fallback to single example if JSON structure is invalid
                    await this.songManager.addSong({
                        artist: 'Bryan Adams',
                        title: 'Summer of 69',
                        verse: 'D A (3x)',
                        chorus: 'Bm A D G (2x)',
                        preChorus: 'D A (2x)',
                        bridge: 'F B C B (2x)'
                    });
                }
            } catch (error) {
                console.error('Error loading default songs from JSON:', error);
                // Fallback to single example if JSON file cannot be loaded
                await this.songManager.addSong({
                    artist: 'Bryan Adams',
                    title: 'Summer of 69',
                    verse: 'D A (3x)',
                    chorus: 'Bm A D G (2x)',
                    preChorus: 'D A (2x)',
                    bridge: 'F B C B (2x)'
                });
            }
            // Don't call loadAndRender here - it will be called after this function
        }
    }

    setupSorting() {
        const sortableHeaders = document.querySelectorAll('th.sortable');

        // Initial state from sorter
        const currentSort = this.sorter.getCurrentSort();
        if (currentSort.column) {
            sortableHeaders.forEach(header => {
                if (header.dataset.column === currentSort.column) {
                    header.classList.add(currentSort.direction);
                }
            });
        }

        sortableHeaders.forEach(header => {
            header.addEventListener('click', () => {
                const column = header.dataset.column;
                const currentSort = this.sorter.getCurrentSort();

                // Determine new direction
                // Default to 'asc' if changing column, otherwise toggle
                let newDirection = 'asc';
                if (currentSort.column === column) {
                    newDirection = currentSort.direction === 'asc' ? 'desc' : 'asc';
                }

                // Update sorter state
                this.sorter.currentSort = { column, direction: newDirection };

                // Update UI indicators
                sortableHeaders.forEach(h => {
                    h.classList.remove('asc', 'desc');
                });
                header.classList.add(newDirection);

                // Reload and render (this will apply the new sort via sorter.applySort)
                this.loadAndRender();
            });
        });
    }

    handleRowSelect(songId) {
        // Open song detail modal when a row is selected
        if (songId) {
            this.navigateToSong(songId, false);
        } else {
            this.songDetailModal.hide();
        }
    }

    navigateToSong(songId, isRandomMode = false, isPracticeRandomMode = false) {
        const song = this.songManager.getSongById(songId);
        if (song) {
            // Also select the row in the table to keep in sync
            if (this.tableRenderer) {
                this.tableRenderer.selectRow(songId, true);
            }
            const isInPractice = this.setlistManager.isSongInPracticeSetlist(songId);

            // Push history state before showing modal, but only if it's currently hidden
            // This prevents multiple history entries when navigating between songs in detail view
            if (this.songDetailModal.modal.classList.contains('hidden')) {
                this.pushModalState('songDetail', () => this.songDetailModal.hide(true));
            }

            this.songDetailModal.show(song, false, isRandomMode, isPracticeRandomMode);
            this.songDetailModal.setPracticeState(isInPractice);
        }
    }

    async handleCellEdit(songId, field, value) {
        let valueToSave = value;
        const chordFields = ['verse', 'chorus', 'preChorus', 'bridge'];
        if (chordFields.includes(field)) {
            const song = this.songManager.getSongById(songId);
            const capoVal = song ? parseInt(song.capo) || 0 : 0;
            const instrumentMode = localStorage.getItem('instrumentMode') || 'piano';
            if (instrumentMode === 'guitar' && capoVal !== 0) {
                // Transpose BACK to original key
                valueToSave = this.transposeBlockText(value, capoVal);
            }
        }
        await this.songManager.updateSong(songId, { [field]: valueToSave });
        // Selection remains visible in the row itself
    }

    transposeBlockText(text, semitones) {
        if (!text || semitones === 0) return text || '';
        const parser = new ChordParser();
        const items = text.match(/\[.*?\]|\||\d+x|[^\s|]+/g) || [];
        return items.map(item => {
            const trimmed = item.trim();
            if (trimmed === '|' || /^\d+x$/.test(trimmed) || /^\[.*\]$/.test(trimmed)) return trimmed;
            return parser.transpose(trimmed, semitones);
        }).join(' ');
    }

    setupAddSongButton() {
        const addBtn = document.getElementById('addSongBtn');
        if (addBtn) {
            addBtn.addEventListener('click', () => {
                // If a setlist is selected, open the add songs modal
                if (this.currentSetlistId) {
                    this.openAddSongsToSetlistModal();
                } else {
                    // Otherwise, open the create song modal
                    this.openCreateSongModal();
                }
            });
        }
    }

    setupRandomSongButton() {
        const randomBtn = document.getElementById('randomSongBtn');
        if (randomBtn) {
            randomBtn.addEventListener('click', () => {
                this.openRandomSong();
            });
        }
    }

    openRandomSong() {
        const songsToChooseFrom = this.currentSongsList || this.songManager.getAllSongs();
        if (songsToChooseFrom.length === 0) {
            alert('No songs found to choose from.');
            return;
        }

        const randomIndex = Math.floor(Math.random() * songsToChooseFrom.length);
        const randomSong = songsToChooseFrom[randomIndex];
        this.navigateToSong(randomSong.id, true);
    }

    setupPracticeRandomButton() {
        const practiceBtn = document.getElementById('practiceRandomBtn');
        if (practiceBtn) {
            practiceBtn.addEventListener('click', () => {
                this.openPracticeRandomSong();
            });
        }
    }

    openPracticeRandomSong() {
        const practiceSetlist = this.setlistManager.getPracticeSetlist();
        if (!practiceSetlist || !practiceSetlist.songIds || practiceSetlist.songIds.length === 0) {
            alert('Your Practice list is empty. Add songs to your Practice list first via Song Details.');
            return;
        }

        const practiceSongIds = practiceSetlist.songIds;
        // Verify songs still exist
        const availableSongs = [];
        practiceSongIds.forEach(id => {
            const song = this.songManager.getSongById(id);
            if (song) {
                availableSongs.push(song);
            }
        });

        if (availableSongs.length === 0) {
            alert('No valid songs found in your Practice list.');
            return;
        }

        // 1. Get current song ID to avoid immediate repetition
        const currentSongId = this.songDetailModal ? this.songDetailModal.currentSongId : null;

        // 2. Filter out current song to find candidates for "Next"
        let candidates = availableSongs.filter(s => s.id !== currentSongId);

        // If only 1 song in list, pick it
        if (candidates.length === 0) {
            candidates = availableSongs;
        }

        // 3. Filter out songs that have already been visited in this cycle
        let unvisitedCandidates = candidates.filter(s => !this.practiceHistory.includes(s.id));

        // If all candidate songs have been visited, reset history and begin a fresh cycle!
        if (unvisitedCandidates.length === 0) {
            this.practiceHistory = currentSongId ? [currentSongId] : [];
            unvisitedCandidates = candidates;
        }

        // 4. Pick randomly from the unvisited candidates
        const randomIndex = Math.floor(Math.random() * unvisitedCandidates.length);
        const nextSong = unvisitedCandidates[randomIndex];

        // 5. Push current song to practice history before navigating
        if (currentSongId) {
            this.practiceHistory.push(currentSongId);
            if (this.practiceHistory.length > availableSongs.length + 10) {
                this.practiceHistory.shift();
            }
        }

        console.log(`Open next practice song: ${nextSong.title} (Cycle progress: ${this.practiceHistory.length}/${availableSongs.length})`);

        this.navigateToSong(nextSong.id, false, true);
    }

    handlePracticeRandomPrev() {
        if (this.practiceHistory.length === 0) return;

        const previousSongId = this.practiceHistory.pop();
        this.navigateToSong(previousSongId, false, true);
    }


    setupCreateSongModal() {
        const modal = document.getElementById('createSongModal');
        const closeBtn = document.getElementById('createSongModalClose');
        const submitBtn = document.getElementById('createSongSubmitBtn');
        const artistInput = document.getElementById('newSongArtistInput');
        const titleInput = document.getElementById('newSongTitleInput');
        const errorMsg = document.getElementById('createSongError');

        if (!modal || !submitBtn) return;

        const closeModal = () => {
            modal.classList.add('hidden');
            artistInput.value = '';
            titleInput.value = '';
            errorMsg.classList.add('hidden');
        };

        if (closeBtn) {
            closeBtn.addEventListener('click', closeModal);
        }

        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });

        submitBtn.addEventListener('click', async () => {
            const artist = artistInput.value.trim();
            const title = titleInput.value.trim();

            if (!artist || !title) {
                errorMsg.classList.remove('hidden');
                return;
            }

            errorMsg.classList.add('hidden');
            await this.addNewSong(artist, title, false);
            closeModal();
        });

        const requestBtn = document.getElementById('requestSongBtn');
        if (requestBtn) {
            requestBtn.addEventListener('click', async () => {
                const artist = artistInput.value.trim();
                const title = titleInput.value.trim();

                if (!artist || !title) {
                    errorMsg.classList.remove('hidden');
                    return;
                }

                errorMsg.classList.add('hidden');
                
                const user = this.firebaseManager.getCurrentUser();
                if (!user) {
                    alert('Please log in first to request a song.');
                    return;
                }

                try {
                    const result = await this.firebaseManager.addSongRequest(user.uid, user.email, artist, title);
                    if (result.success) {
                        this.showHUD('Request submitted');
                        closeModal();
                    } else {
                        alert('Error submitting request: ' + result.error);
                    }
                } catch (error) {
                    console.error('Error requesting song:', error);
                    alert('An error occurred while submitting your request.');
                }
            });
        }

        // Enter key to submit
        [artistInput, titleInput].forEach(input => {
            input.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    submitBtn.click();
                } else if (e.key === 'Escape') {
                    e.preventDefault();
                    closeModal();
                }
            });
        });
    }

    openCreateSongModal() {
        if (this.isReadOnlyAccount()) {
            this.showHUD('Read-only account: create your own account to add songs.', 'error');
            return;
        }
        const modal = document.getElementById('createSongModal');
        const artistInput = document.getElementById('newSongArtistInput');
        if (modal) {
            modal.classList.remove('hidden');
            if (artistInput) {
                setTimeout(() => artistInput.focus(), 100);
            }
        }
    }

    async addNewSong(artist, title, isPublic = false) {
        const newSong = await this.songManager.addSong({
            artist: artist,
            title: title,
            verse: '',
            chorus: '',
            preChorus: '',
            bridge: '',
            isPublic: isPublic
        });

        // Show feedback
        this.showHUD('Song added to library');

        // Re-render table to include the new song
        this.loadAndRender();

        // Open the detail modal with the new song via navigateToSong
        // This ensures the history stack is correctly managed so it can be closed
        setTimeout(() => {
            if (newSong && newSong.id) {
                this.navigateToSong(newSong.id);
            }
        }, 50);
    }

    handleRemoveFromSetlist(songId) {
        const song = this.songManager.getSongById(songId);
        const title = song ? song.title : 'this song';

        this.showConfirm({
            title: 'Remove from setlist?',
            message: `Remove "${title}" from the current setlist?\n(Song will stay in your library)`,
            confirmText: 'Remove',
            type: 'danger'
        }, async (confirmed) => {
            if (confirmed) {
                const success = await this.setlistManager.removeSongFromSetlist(this.currentSetlistId, songId);
                if (success) {
                    this.showHUD('Song removed from setlist');
                    this.loadAndRender();
                } else {
                    this.showHUD('Failed to remove song from setlist (Read-only setlist)', 'error');
                }
            }
        });
    }

    handleDelete(songId) {
        const song = this.songManager.getSongById(songId);
        const title = song ? song.title : 'this song';

        this.showConfirm({
            title: 'Delete Song?',
            message: `Are you sure you want to permanently delete "${title}"?`,
            confirmText: 'Delete',
            type: 'danger'
        }, async (confirmed) => {
            if (confirmed) {
                if (await this.songManager.deleteSong(songId)) {
                    // Remove song from all setlists
                    const setlists = this.setlistManager.getAllSetlists();
                    for (const setlist of setlists) {
                        await this.setlistManager.removeSongFromSetlist(setlist.id, songId);
                    }
                    this.showHUD('Song deleted');
                    this.loadAndRender();
                } else if (song && song.isPublic) {
                    // Specific feedback for public song permission denial
                    this.showHUD('This is a Public Song and cannot be deleted', 'error');
                }
            }
        });
    }

    handlePlayYouTube(songId) {
        const song = this.songManager.getSongById(songId);
        if (!song) return;

        const youtubeUrl = song.youtubeUrl || '';
        if (!youtubeUrl.trim()) {
            alert('No YouTube URL set for this song. Add a YouTube URL in edit mode.');
            return;
        }

        // Extract video ID from YouTube URL
        const videoId = this.extractYouTubeVideoId(youtubeUrl);
        if (!videoId) {
            alert('Invalid YouTube URL. Use a full YouTube URL (e.g. https://www.youtube.com/watch?v=VIDEO_ID)');
            return;
        }

        // Show and initialize mini player
        this.showYouTubeMiniPlayer(song, videoId);
    }

    extractYouTubeVideoId(url) {
        if (!url) return null;

        // Handle various YouTube URL formats
        const patterns = [
            /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
            /youtube\.com\/watch\?.*v=([^&\n?#]+)/
        ];

        for (const pattern of patterns) {
            const match = url.match(pattern);
            if (match && match[1]) {
                return match[1];
            }
        }

        return null;
    }

    showYouTubeMiniPlayer(song, videoId) {
        const player = document.getElementById('youtubeMiniPlayer');
        const container = document.getElementById('youtubePlayerContainer');
        const title = document.getElementById('youtubePlayerTitle');

        if (!player || !container || !title) return;

        // Set title
        title.textContent = `${song.artist || 'Unknown'} - ${song.title || 'No title'}`;

        // Clear previous iframe
        container.innerHTML = '';

        // Create YouTube iframe
        const iframe = document.createElement('iframe');
        iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
        iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
        iframe.allowFullscreen = true;
        iframe.frameBorder = '0';
        iframe.className = 'youtube-iframe';

        container.appendChild(iframe);

        // Show player
        player.classList.remove('hidden');

        // Setup event listeners if not already done
        this.setupYouTubeMiniPlayer();


    }

    async runDiagnostics() {
        const user = this.firebaseManager.getCurrentUser();
        const songs = this.songManager.getAllSongs();
        const setlists = this.setlistManager.getAllSetlists();

        let msg = `Diagnostics (v3.313):\n`;
        msg += `User: ${user ? user.email : 'Not Logged In'}\n`;
        msg += `UID: ${user ? user.uid : 'N/A'}\n`;
        msg += `Songs (Local): ${songs.length}\n`;
        msg += `Data Source: ${this.songManager.syncEnabled ? 'Syncing' : 'Local Only'}\n`;

        // Connectivity Test
        try {
            msg += `Testing DB Connection...\n`;
            if (user) {
                const testRef = this.firebaseManager.database.ref(`users/${user.uid}/_connection_test`);
                await testRef.set({ timestamp: Date.now() });
                msg += `✅ Database Write Success!\n`;
            } else {
                msg += `⚠️ Cannot test DB (Not Logged In)\n`;
            }
        } catch (e) {
            msg += `❌ Database Error: ${e.code || e.message}\n`;
            console.error("Diagnostic DB Error:", e);
        }

        alert(msg);
        console.log(msg);
    }

    setupYouTubeMiniPlayer() {
        const player = document.getElementById('youtubeMiniPlayer');
        const closeBtn = document.getElementById('youtubePlayerClose');
        const minimizeBtn = document.getElementById('youtubePlayerMinimize');
        const header = player?.querySelector('.youtube-mini-player-header');

        if (!player) return;

        // Remove existing listeners by cloning
        const newCloseBtn = closeBtn?.cloneNode(true);
        const newMinimizeBtn = minimizeBtn?.cloneNode(true);

        if (closeBtn && newCloseBtn) {
            closeBtn.parentNode.replaceChild(newCloseBtn, closeBtn);
            newCloseBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.hideYouTubeMiniPlayer();
            });
        }

        if (minimizeBtn && newMinimizeBtn) {
            minimizeBtn.parentNode.replaceChild(newMinimizeBtn, minimizeBtn);
            newMinimizeBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                player.classList.toggle('minimized');
                newMinimizeBtn.textContent = player.classList.contains('minimized') ? '🔺' : '🔻';
            });
        }

        // Setup drag functionality (works with mouse and touch)
        if (header && !player.dataset.dragSetup) {
            player.dataset.dragSetup = 'true';
            let isDragging = false;
            let currentX = 0;
            let currentY = 0;
            let initialX = 0;
            let initialY = 0;
            let xOffset = 0;
            let yOffset = 0;

            // Get current position from CSS
            const updateOffset = () => {
                const rect = player.getBoundingClientRect();
                xOffset = rect.left;
                yOffset = rect.top;
            };

            updateOffset();

            const dragStart = (e) => {
                // Don't drag if clicking on buttons
                if (e.target.closest('.youtube-player-close-btn') ||
                    e.target.closest('.youtube-player-minimize-btn')) {
                    return;
                }

                if (e.type === 'touchstart') {
                    initialX = e.touches[0].clientX - xOffset;
                    initialY = e.touches[0].clientY - yOffset;
                } else {
                    initialX = e.clientX - xOffset;
                    initialY = e.clientY - yOffset;
                }

                if (header.contains(e.target) || e.target === header) {
                    isDragging = true;
                    player.style.transition = 'none';
                }
            };

            const drag = (e) => {
                if (!isDragging) return;

                e.preventDefault();

                if (e.type === 'touchmove') {
                    currentX = e.touches[0].clientX - initialX;
                    currentY = e.touches[0].clientY - initialY;
                } else {
                    currentX = e.clientX - initialX;
                    currentY = e.clientY - initialY;
                }

                xOffset = currentX;
                yOffset = currentY;

                // Keep player within viewport bounds
                const maxX = window.innerWidth - player.offsetWidth;
                const maxY = window.innerHeight - player.offsetHeight;

                xOffset = Math.max(0, Math.min(xOffset, maxX));
                yOffset = Math.max(0, Math.min(yOffset, maxY));

                setTranslate(xOffset, yOffset, player);
            };

            const dragEnd = () => {
                if (!isDragging) return;

                initialX = currentX;
                initialY = currentY;
                isDragging = false;
                player.style.transition = 'all 0.3s ease';
            };

            const setTranslate = (xPos, yPos, el) => {
                el.style.transform = `translate(${xPos}px, ${yPos}px)`;
                el.style.left = '0';
                el.style.top = '0';
                el.style.right = 'auto';
                el.style.bottom = 'auto';
            };

            // Mouse events
            header.addEventListener('mousedown', dragStart);
            document.addEventListener('mousemove', drag);
            document.addEventListener('mouseup', dragEnd);

            // Touch events (for iPad/mobile)
            header.addEventListener('touchstart', dragStart, { passive: false });
            document.addEventListener('touchmove', drag, { passive: false });
            document.addEventListener('touchend', dragEnd);

            // Make header cursor indicate draggable
            header.style.cursor = 'move';
            header.style.userSelect = 'none';
        }
    }

    hideYouTubeMiniPlayer() {
        const player = document.getElementById('youtubeMiniPlayer');
        const container = document.getElementById('youtubePlayerContainer');

        if (player) {
            player.classList.add('hidden');
            player.classList.remove('minimized');
        }

        // Clear iframe to stop video
        if (container) {
            container.innerHTML = '';
        }
    }

    setupImportExport() {
        // Export functionality
        const exportBtn = document.getElementById('exportBtn');
        exportBtn.addEventListener('click', () => {
            this.exportSongs();
        });

        // Import functionality
        const importFile = document.getElementById('importFile');
        importFile.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                this.importSongs(file);
            }
            // Reset input so same file can be selected again
            e.target.value = '';
        });

        // Delete all songs functionality
        const deleteAllBtn = document.getElementById('deleteAllSongsBtn');
        if (deleteAllBtn) {
            deleteAllBtn.addEventListener('click', () => {
                this.deleteAllSongs();
            });
        }

        // --- Import Song button: opens the combined extractor page ---
        const combinedImportBtn = document.getElementById('combinedImportBtn');
        if (combinedImportBtn) {
            combinedImportBtn.addEventListener('click', () => {
                // Capture Band / Artist Name and Song Title so the importer & Chordify search can use them
                const artistInput = document.getElementById('newSongArtistInput');
                const titleInput = document.getElementById('newSongTitleInput');
                const artist = artistInput ? artistInput.value.trim() : '';
                const title = titleInput ? titleInput.value.trim() : '';

                try {
                    if (artist || title) {
                        localStorage.setItem('pscb_pending_import', JSON.stringify({
                            artist,
                            title,
                            timestamp: Date.now()
                        }));
                    } else {
                        localStorage.removeItem('pscb_pending_import');
                    }
                } catch (e) {
                    console.warn('Could not persist pending import song info:', e);
                }

                // Build extractor URL with query parameters so it works in both iframe and new tab
                let extractorUrl = 'popsongchordbook-super-extractor-gemini.html';
                if (artist || title) {
                    const params = new URLSearchParams();
                    if (artist) params.set('artist', artist);
                    if (title) params.set('title', title);
                    extractorUrl += `?${params.toString()}`;
                }

                // Close the Add Song modal
                const createSongModal = document.getElementById('createSongModal');
                if (createSongModal) createSongModal.classList.add('hidden');
                // Open the extractor page (has both Quick JSON Import and UG extractor)
                const isLandscape = window.innerWidth > window.innerHeight;
                const isPC = window.innerWidth > 1080;
                if (isPC && isLandscape && typeof window.openDashboardPanel === 'function') {
                    window.openDashboardPanel(extractorUrl);
                } else {
                    window.open(extractorUrl, '_blank');
                }
            });
        }

    }

    setupExtractorListener() {
        console.log('UG Extractor listener initialized (v3.313)');
        window.addEventListener('message', async (event) => {
            if (event.data && event.data.type === 'UG_EXTRACTOR_IMPORT') {
                console.log('Received UG Extractor import signal from:', event.origin);
                const songData = event.data.song;
                const isConfirmed = event.data.confirmed || false;
                if (songData) {
                    console.log('Song data parsed successfully, calling handleExtractorImport (confirmed:', isConfirmed, ')');
                    await this.handleExtractorImport(songData, isConfirmed);
                } else {
                    console.warn('Received import signal but song data is missing/invalid');
                }
            }
        });
    }

    async handleExtractorImport(songToImport, isConfirmed = false) {
        try {
            const toCameltoeFont = (str) => {
                if (!str) return str;
                let res = str.toLowerCase().replace(/\b[a-z]/g, char => char.toUpperCase());
                res = res.replace(/['’]([A-Za-z]+)\b/g, (match, letters) => "'" + letters.toLowerCase());
                res = res.replace(/\b(Don|Doesn|Didn|Won|Wouldn|Couldn|Shouldn|Can|Isn|Aren|Wasn|Weren|Hasn|Haven|Hadn|Ain|Mustn)[\s_-][Tt]\b/gi, (m, root) => root.charAt(0).toUpperCase() + root.slice(1).toLowerCase() + "'t");
                res = res.replace(/\b(It|That|What|There|Here|Who|How|He|She)[\s_-][Ss]\b/gi, (m, root) => root.charAt(0).toUpperCase() + root.slice(1).toLowerCase() + "'s");
                res = res.replace(/\b(You|They|We)[\s_-][Rr][Ee]\b/gi, (m, root) => root.charAt(0).toUpperCase() + root.slice(1).toLowerCase() + "'re");
                res = res.replace(/\b(You|They|We|I)[\s_-][Vv][Ee]\b/gi, (m, root) => root.charAt(0).toUpperCase() + root.slice(1).toLowerCase() + "'ve");
                res = res.replace(/\b(You|They|We|I|He|She|It)[\s_-][Ll][Ll]\b/gi, (m, root) => root.charAt(0).toUpperCase() + root.slice(1).toLowerCase() + "'ll");
                res = res.replace(/\b(You|They|We|I|He|She|It)[\s_-][Dd]\b/gi, (m, root) => root.charAt(0).toUpperCase() + root.slice(1).toLowerCase() + "'d");
                res = res.replace(/\bI[\s_-][Mm]\b/g, "I'm");
                return res;
            };

            songToImport.artist = toCameltoeFont(songToImport.artist);
            songToImport.title = toCameltoeFont(songToImport.title);

            console.log('Processing extractor import for:', songToImport.title);

            if (songToImport._directBlocks) {
                // Blocks are already explicitly assigned to Block 1 (verse), Block 2 (chorus), Block 3 (preChorus), Block 4 (bridge)
                delete songToImport._directBlocks;
            } else {
                // Map the 6 potential extractor keys into the 4 internal blocks
            // PreChorus is placed BEFORE Chorus to ensure logical song structure
            const extractorKeys = ["intro", "verse", "preChorus", "chorus", "bridge", "outro"];
            const internalKeys = ["verse", "preChorus", "chorus", "bridge"];

            // Temporary copy to avoid overwriting while iterating
            const incomingData = { ...songToImport };

            // Clear current internal fields in the object we're about to add
            internalKeys.forEach(k => {
                delete songToImport[k];
                delete songToImport[k + 'Title'];
            });

            let internalIdx = 0;
            extractorKeys.forEach(exKey => {
                const content = incomingData[exKey];
                if (content && content.trim() !== '' && internalIdx < internalKeys.length) {
                    const intKey = internalKeys[internalIdx];
                    songToImport[intKey] = content;
                    // Format title: e.g. "preChorus" -> "PreChorus" or use incomingTitle
                    let titleVal = incomingData[exKey + 'Title'] || (exKey.charAt(0).toUpperCase() + exKey.slice(1));
                    if (titleVal === '??' && intKey === 'verse') {
                        titleVal = 'Intro';
                    }
                    songToImport[intKey + 'Title'] = titleVal;
                    internalIdx++;
                }
            });

            // Clean up original extractor-specific keys that aren't part of internal schema
            extractorKeys.forEach(k => {
                if (!internalKeys.includes(k)) {
                    delete songToImport[k];
                    delete songToImport[k + 'Title'];
                }
            });

            // Automatically swap Block 2 (preChorus) and Block 3 (chorus) on import
            const tempPreChorus = songToImport.preChorus;
            const tempPreChorusTitle = songToImport.preChorusTitle;
            const tempPreChorusCue = songToImport.preChorusCue;

            songToImport.preChorus = songToImport.chorus || '';
            songToImport.preChorusTitle = songToImport.chorusTitle || '';
            songToImport.preChorusCue = songToImport.chorusCue || '';

            songToImport.chorus = tempPreChorus || '';
            songToImport.chorusTitle = tempPreChorusTitle || '';
            songToImport.chorusCue = tempPreChorusCue || '';
            }

            const clearPendingImport = () => {
                try {
                    localStorage.removeItem('pscb_pending_import');
                } catch (e) {}
                const artistInput = document.getElementById('newSongArtistInput');
                const titleInput = document.getElementById('newSongTitleInput');
                const errorMsg = document.getElementById('createSongError');
                if (artistInput) artistInput.value = '';
                if (titleInput) titleInput.value = '';
                if (errorMsg) errorMsg.classList.add('hidden');
            };

            const songName = `${songToImport.artist || 'Unknown'} - ${songToImport.title || 'Untitled'}`;

            if (isConfirmed) {
                await this.songManager.addSong(songToImport);
                clearPendingImport();
                this.loadAndRender();
                console.log('Direct import successful for:', songName);
                return;
            }

            this.confirmationModal.show(
                'Direct Import from Extractor',
                `Do you want to import <strong>${songName}</strong> into your library?`,
                async () => {
                    await this.songManager.addSong(songToImport);
                    clearPendingImport();
                    this.loadAndRender();

                    // Show success using the confirmation modal in info mode
                    setTimeout(() => {
                        this.confirmationModal.show(
                            'Import Successful',
                            `<strong>${songName}</strong> has been added to your library.`,
                            null,
                            null,
                            'Great!',
                            '',
                            'primary',
                            true // isInfo mode
                        );
                    }, 300);
                },
                null,
                'Import Now'
            );
        } catch (error) {
            console.error('Extractor Direct Import error:', error);
            alert('Direct import failed: ' + error.message);
        }
    }

    setupPrintButton() {
        const printBtn = document.getElementById('printTableBtn');
        if (!printBtn) return;

        printBtn.addEventListener('click', () => {
            this.printTable();
        });
    }

    showInfoModal(title, message) {
        const modal = document.getElementById('infoModal');
        const titleEl = document.getElementById('infoModalTitle');
        const messageEl = document.getElementById('infoModalMessage');
        const okBtn = document.getElementById('infoModalOkBtn');
        const closeBtn = document.getElementById('infoModalClose');

        if (!modal) return;

        if (titleEl) titleEl.textContent = title;
        if (messageEl) messageEl.innerHTML = message;

        const hideModal = () => modal.classList.add('hidden');

        if (okBtn) okBtn.onclick = hideModal;
        if (closeBtn) closeBtn.onclick = hideModal;

        modal.classList.remove('hidden');
    }

    showGeneralConfirm(title, message, okCallback, okText = "Confirm", cancelText = "Cancel", type = "primary") {
        const modal = document.getElementById('generalConfirmModal');
        const titleEl = document.getElementById('generalConfirmTitle');
        const messageEl = document.getElementById('generalConfirmMessage');
        const okBtn = document.getElementById('generalConfirmOkBtn');
        const cancelBtn = document.getElementById('generalConfirmCancelBtn');
        const closeBtn = document.getElementById('generalConfirmClose');

        if (!modal) return;

        if (titleEl) titleEl.textContent = title;
        if (messageEl) messageEl.innerHTML = message;

        if (okBtn) {
            okBtn.textContent = okText;
            // Set button theme
            okBtn.className = `confirm-btn ${type === 'danger' ? 'confirm-btn-danger' : 'confirm-btn-primary'}`;
            
            // Clean up old listeners
            const newBtn = okBtn.cloneNode(true);
            okBtn.parentNode.replaceChild(newBtn, okBtn);
            newBtn.addEventListener('click', () => {
                if (okCallback) okCallback();
                modal.classList.add('hidden');
            });
        }

        if (cancelBtn) {
            cancelBtn.textContent = cancelText;
            cancelBtn.onclick = () => modal.classList.add('hidden');
        }

        if (closeBtn) {
            closeBtn.onclick = () => modal.classList.add('hidden');
        }

        modal.classList.remove('hidden');
    }

    async deleteAllSongs() {
        // Only target private songs
        const privateSongs = this.songManager.getAllSongs().filter(s => !s.isPublic);
        const songCount = privateSongs.length;

        if (songCount === 0) {
            this.showInfoModal('Notification', 'You have no private songs to delete.');
            return;
        }

        const message = `WARNING: You are about to PERMANENTLY delete all ${songCount} of your <strong>PRIVATE</strong> songs!<br><br>This will clear your personal library but will NOT affect common Public songs. This action cannot be undone. Are you sure you want to continue?`;

        this.showGeneralConfirm(
            "Delete Private Songs",
            message,
            async () => {
                try {
                    // Delete only private songs
                    await this.songManager.deletePrivateSongs();
                    // Re-render
                    this.loadAndRender();
                    this.updateSetlistSelect(); 
                    this.showInfoModal("Success", `All ${songCount} private songs have been permanently deleted.`);
                } catch (err) {
                    console.error("Delete private songs error:", err);
                    this.showInfoModal("Error", "Delete failed: " + err.message);
                }
            },
            "Yes, DELETE MY SONGS",
            "Keep My Songs",
            "danger"
        );
    }

    exportSongs() {
        const songs = this.songManager.getAllSongs();
        const setlists = this.setlistManager.getAllSetlists();

        const exportData = {
            version: '1.0',
            exportDate: new Date().toISOString(),
            songs: songs,
            setlists: setlists
        };

        const jsonString = JSON.stringify(exportData, null, 2);
        const blob = new Blob([jsonString], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `popsong-chordbook-${new Date().toISOString().split('T')[0]}.json`;
        a.style.display = 'none';
        document.body.appendChild(a);
        a.click();
        
        // Robust cleanup with delay to ensure browser initiation
        setTimeout(() => {
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        }, 500);

        // Show feedback
        const exportBtn = document.getElementById('exportBtn');
        const iconElement = exportBtn ? exportBtn.querySelector('.icon') : null;
        if (iconElement) {
            const originalIcon = iconElement.textContent;
            iconElement.textContent = '✓';
            setTimeout(() => {
                iconElement.textContent = originalIcon;
            }, 2000);
        }
    }


    async importSingleSong(file) {
        try {
            const text = await file.text();
            const importData = JSON.parse(text);

            let songToImport = null;
            if (importData.song) {
                songToImport = importData.song;
            } else if (importData.songs && importData.songs.length > 0) {
                // If user accidentally tries to import a library as a single song, take the first one
                songToImport = importData.songs[0];
            } else {
                // Maybe it's just a raw song object
                songToImport = importData;
            }

            // Basic validation
            if (!songToImport || (!songToImport.title && !songToImport.artist)) {
                throw new Error('Invalid song data structure.');
            }

            // Clean data (remove redundant ID to let SongManager generate a new one if needed, 
            // though importSongs handles duplication by ID usually)
            // But for single import, let's treat it as a new distinct song or update existing?
            // Usually, users want to add it.

            const songName = `${songToImport.artist || 'Unknown'} - ${songToImport.title || 'Untitled'}`;

            this.confirmationModal.show(
                'Import Song',
                `Do you want to import <strong>${songName}</strong> into your library?`,
                async () => {
                    // Use importSongs with a single song array, append to existing (replace = false)
                    await this.songManager.importSongs([songToImport], false);

                    // Re-render
                    this.loadAndRender();

                    // Close the Add Song modal
                    const createSongModal = document.getElementById('createSongModal');
                    if (createSongModal) createSongModal.classList.add('hidden');

                    // Always show success HUD
                    this.showHUD(`✓ "${songName}" imported successfully`);
                },
                null,
                'Import'
            );
        } catch (error) {
            console.error('Import Single Song error:', error);
            alert('Import failed: ' + error.message);
        }
    }

    printTable() {
        // Ensure the latest data is shown before printing
        this.loadAndRender();
        window.print();
    }

    setupResponsiveView() {
        const checkView = () => {
            const isPortrait = window.innerHeight > window.innerWidth;
            const isHighDensity = window.devicePixelRatio > 1.5;
            const isTypicalMobileWidth = window.innerWidth <= 1080;
            const isMobile = isTypicalMobileWidth || (isPortrait && isHighDensity);

            if (isPortrait && isMobile) {
                document.body.classList.add('is-mobile-view');
                if (this.viewMode !== 'simple') {
                    this.viewMode = 'simple';
                    this.updateViewMode();
                    this.loadAndRender();
                }
            } else {
                document.body.classList.remove('is-mobile-view');
            }
        };

        // Initial check
        checkView();

        window.addEventListener('resize', checkView);

        // Debug info if requested via URL (?debug=true) for troubleshooting resolution issues
        const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.get('debug') === 'true') {
            const debugDiv = document.createElement('div');
            debugDiv.id = 'resolution-debug-info';
            debugDiv.style.cssText = 'position:fixed;bottom:10px;left:10px;background:rgba(0,0,0,0.85);color:#0f0;z-index:99999;padding:8px;font-size:11px;pointer-events:none;border-radius:4px;font-family:monospace;border:1px solid #0f0;box-shadow:0 10px 20px rgba(0,0,0,0.5);line-height:1.4;';
            const updateDebug = () => {
                const isPortrait = window.innerHeight > window.innerWidth;
                const isMobileJS = window.innerWidth <= 1080;
                debugDiv.innerHTML = `
                    <b>DISPLAY DEBUG</b><br>
                    SCREEN: ${window.screen.width}x${window.screen.height}<br>
                    VALS: W=${window.innerWidth} H=${window.innerHeight}<br>
                    DPR: ${window.devicePixelRatio.toFixed(3)}<br>
                    MOBILE_JS: ${isMobileJS && isPortrait ? 'YES' : 'NO'}<br>
                    UA: ${navigator.userAgent.substring(0, 40)}...
                `;
            };
            document.body.appendChild(debugDiv);
            updateDebug();
            window.addEventListener('resize', updateDebug);
        }
    }

    setupToggleView() {
        const toggleBtn = document.getElementById('toggleViewBtn');
        if (toggleBtn) {
            toggleBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.viewMode = this.viewMode === 'full' ? 'simple' : 'full';
                this.updateViewMode();
                this.loadAndRender();
            });
            this.updateViewMode();
        }
    }

    setupSortByDate() {
        const sortBtn = document.getElementById('sortByDateBtn');
        if (sortBtn) {
            sortBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                
                // Toggle between newest first and oldest first if already sorting by date
                let newDirection = 'desc';
                if (this.sorter.currentSort.column === 'dateAdded') {
                    newDirection = this.sorter.currentSort.direction === 'desc' ? 'asc' : 'desc';
                }
                
                this.sorter.currentSort = { 
                    column: 'dateAdded', 
                    direction: newDirection 
                };
                
                console.log(`Sorting by Date Added (${newDirection})`);
                this.loadAndRender();
            });
        }
    }



    updateViewMode() {
        const toggleBtn = document.getElementById('toggleViewBtn');
        const table = document.getElementById('songsTable');
        if (toggleBtn && table) {
            const iconSpan = toggleBtn.querySelector('.icon');
            if (iconSpan) {
                if (this.viewMode === 'simple') {
                    iconSpan.textContent = '📊';
                    toggleBtn.title = 'Full view';
                } else {
                    iconSpan.textContent = '📋';
                    toggleBtn.title = 'Simple view';
                }
            } else {
                // Fallback for if structure is not yet set up
                if (this.viewMode === 'simple') {
                    toggleBtn.textContent = '📊';
                    toggleBtn.title = 'Full view';
                } else {
                    toggleBtn.textContent = '📋';
                    toggleBtn.title = 'Simple view';
                }
            }
            if (this.viewMode === 'simple') {
                table.classList.add('simple-view');
            } else {
                table.classList.remove('simple-view');
            }
        }
    }

    async importSongs(file) {
        try {
            const text = await file.text();
            const importData = JSON.parse(text);

            // Validate structure
            if (!importData.songs || !Array.isArray(importData.songs)) {
                throw new Error('Ongeldig bestandsformaat: songs array ontbreekt');
            }

            const songCount = importData.songs.length;
            const setlistCount = importData.setlists ? importData.setlists.length : 0;
            const currentSongCount = this.songManager.getAllSongs().length;

            // Ask user how to import
            let replace = true;
            if (currentSongCount > 0) {
                const importChoice = confirm(
                    `How do you want to import ${songCount} song(s)?\n\n` +
                    `Click "OK" to delete current songs and import new ones.\n` +
                    `Click "Cancel" to add new songs to existing songs.`
                );
                replace = importChoice;
            }

            // Import songs
            const result = await this.songManager.importSongs(importData.songs, replace);

            // Import setlists if present
            if (importData.setlists && Array.isArray(importData.setlists)) {
                await this.setlistManager.importSetlists(importData.setlists);
            }

            // Re-render
            this.loadAndRender();
            this.updateSetlistSelect();

            // Show success message with details
            let message = `Succesvol geïmporteerd: ${result.added} song(s)`;
            if (result.duplicates > 0) {
                message += `\n\n${result.duplicates} dubbel(ling)(en) overgeslagen:`;
                if (result.duplicateSongs.length <= 10) {
                    message += '\n' + result.duplicateSongs.join('\n');
                } else {
                    message += '\n' + result.duplicateSongs.slice(0, 10).join('\n');
                    message += `\n... en ${result.duplicateSongs.length - 10} meer`;
                }
            }
            if (setlistCount > 0) {
                message += `\n\n${setlistCount} setlist(s) geïmporteerd`;
            }
            alert(message);
        } catch (error) {
            console.error('Import error:', error);
            alert(`Import error: ${error.message}`);
        }
    }

    setupThemeSwitcher() {
        const themeSwitcherBtn = document.getElementById('themeSwitcherBtn');
        if (!themeSwitcherBtn) return;

        const themes = ['theme-classic', 'theme-high-contrast', 'theme-sunset', 'theme-electric'];

        themeSwitcherBtn.addEventListener('click', () => {
            const currentTheme = localStorage.getItem('user-theme') || 'theme-classic';
            const currentIndex = themes.indexOf(currentTheme);
            const nextIndex = (currentIndex + 1) % themes.length;
            const nextTheme = themes[nextIndex];

            // Apply theme
            document.body.classList.remove(...themes);
            document.body.classList.add(nextTheme);
            localStorage.setItem('user-theme', nextTheme);

            // Sync with profile modal if it exists
            if (this.profileModal) {
                this.profileModal.setThemeDropdown(nextTheme);
            }

            this.updateThemeSwitcherUI();
            console.log(`Theme switched to: ${nextTheme}`);
        });

        // Initial UI update
        this.updateThemeSwitcherUI();
    }

    updateThemeSwitcherUI() {
        const themeSwitcherBtn = document.getElementById('themeSwitcherBtn');
        if (themeSwitcherBtn) {
            const currentTheme = localStorage.getItem('user-theme') || 'theme-classic';
        }
    }

    showHUD(message, type = 'success') {
        let hud = document.getElementById('hud-notification');
        if (!hud) {
            hud = document.createElement('div');
            hud.id = 'hud-notification';
            hud.className = 'hud-notification';
            document.body.appendChild(hud);
        }

        const icon = type === 'success' ? '✓' : (type === 'error' ? '⚠️' : 'ℹ');
        hud.innerHTML = `
            <div class="hud-icon-circle">${icon}</div>
            <div class="hud-message">${message}</div>
        `;

        // Force reflow
        hud.offsetHeight;

        hud.classList.add('show');

        if (this.hudTimeout) clearTimeout(this.hudTimeout);
        this.hudTimeout = setTimeout(() => {
            hud.classList.remove('show');
        }, 2200);
    }

    showConfirm(options, callback) {
        let overlay = document.getElementById('custom-confirm-overlay');
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.id = 'custom-confirm-overlay';
            overlay.className = 'custom-confirm-overlay';
            document.body.appendChild(overlay);
        }

        const title = options.title || 'Are you sure?';
        const message = options.message || '';
        const confirmText = options.confirmText || 'Confirm';
        const cancelText = options.cancelText || 'Cancel';
        const type = options.type || 'primary'; // 'primary' or 'danger'

        const btnClass = type === 'danger' ? 'confirm-btn-danger' : 'confirm-btn-primary';

        overlay.innerHTML = `
            <div class="confirm-modal">
                <div class="confirm-title">${title}</div>
                <div class="confirm-message">${message}</div>
                <div id="capoMenu" class="transpose-menu hidden">
                    <button class="transpose-menu-item capo-menu-item" data-capo="-2">D Tuning (-2)</button>
                    <button class="transpose-menu-item capo-menu-item" data-capo="-1">Eb Tuning (-1)</button>
                    <button class="transpose-menu-item capo-menu-item" data-capo="0">None (0)</button>
                </div>
                <div class="confirm-buttons">
                    <button class="confirm-btn confirm-btn-cancel">${cancelText}</button>
                    <button class="confirm-btn ${btnClass}">${confirmText}</button>
                </div>
            </div>
        `;

        // Force reflow
        overlay.offsetHeight;
        overlay.classList.add('show');

        const close = (result) => {
            overlay.classList.remove('show');
            setTimeout(() => {
                if (callback) callback(result);
            }, 300);
        };

        overlay.querySelector('.confirm-btn-cancel').onclick = () => close(false);
        overlay.querySelector(`.confirm-btn.${btnClass}`).onclick = () => close(true);

        // Close on overlay click (cancel)
        overlay.onclick = (e) => {
            if (e.target === overlay) close(false);
        };
    }

    updateLessonsBtnVisibility() {
        const keyboardLessonsBtn = document.getElementById('btnKeyboardLessons');
        const guitarLessonsBtn = document.getElementById('btnGuitarLessons');
        
        const mode = localStorage.getItem('instrumentMode') || 'piano';
        
        if (keyboardLessonsBtn) {
            // Visible if the instrument is set to keyboard ('piano')
            if (mode === 'piano') {
                keyboardLessonsBtn.style.setProperty('display', 'flex', 'important');
            } else {
                keyboardLessonsBtn.style.setProperty('display', 'none', 'important');
            }
        }

        if (guitarLessonsBtn) {
            // Visible when instrument is set to guitar
            if (mode === 'guitar') {
                guitarLessonsBtn.style.setProperty('display', 'flex', 'important');
            } else {
                guitarLessonsBtn.style.setProperty('display', 'none', 'important');
            }
        }
    }

    async initStreakWidget() {
        const widget = document.getElementById('headerStreakWidget');
        if (!widget) return;

        widget.addEventListener('click', () => {
            if (this.profileModal) {
                this.profileModal.show();
            }
        });

        // Move streak widget to top left on desktop (when sidebar is visible), and next to filterBtn on mobile
        const adjustWidgetPosition = () => {
            const isDesktop = window.innerWidth >= 1080;
            const filterBtn = document.getElementById('filterBtn');
            const topLeft = document.querySelector('.header-top-left');
            if (isDesktop && topLeft) {
                if (widget.parentElement !== topLeft) {
                    topLeft.appendChild(widget);
                }
            } else if (!isDesktop && filterBtn && filterBtn.parentElement) {
                if (widget.parentElement !== filterBtn.parentElement) {
                    // Insert right after filterBtn
                    filterBtn.parentNode.insertBefore(widget, filterBtn.nextSibling);
                }
            }
        };

        window.addEventListener('resize', adjustWidgetPosition);
        adjustWidgetPosition(); // Initial position check

        const user = this.firebaseManager ? this.firebaseManager.getCurrentUser() : null;
        const userId = user ? user.uid : null;
        let stats = null;

        if (this.firebaseManager) {
            stats = await this.firebaseManager.getPracticeStats(userId);
        } else {
            stats = JSON.parse(localStorage.getItem('practiceStats') || '{}');
        }

        if (stats) {
            this.updateStreakWidget(stats, false);
        }
    }

    updateStreakWidget(stats, isIncremented = false) {
        const countEl = document.getElementById('headerStreakCount');
        const awardEl = document.getElementById('headerStreakAward');
        const widget = document.getElementById('headerStreakWidget');

        const currentStreak = stats ? (stats.currentStreak || 0) : 0;
        const longestStreak = stats ? (stats.longestStreak || currentStreak) : 0;

        if (countEl) countEl.textContent = currentStreak;

        // Medal assignment based on highest unlocked milestone (matching Profile Milestones: 100d=👑, 30d=💎, 14d=⭐, 10d=🥇, 7d=🥈, 3d=🥉)
        if (awardEl) {
            if (longestStreak >= 100) {
                awardEl.textContent = '👑';
                awardEl.title = 'Centurion Badge (100+ Days)';
                awardEl.classList.remove('hidden');
            } else if (longestStreak >= 30) {
                awardEl.textContent = '💎';
                awardEl.title = '1 Month Badge (30+ Days)';
                awardEl.classList.remove('hidden');
            } else if (longestStreak >= 14) {
                awardEl.textContent = '⭐';
                awardEl.title = '2 Week Badge (14+ Days)';
                awardEl.classList.remove('hidden');
            } else if (longestStreak >= 10) {
                awardEl.textContent = '🥇';
                awardEl.title = '10 Day Badge (10+ Days)';
                awardEl.classList.remove('hidden');
            } else if (longestStreak >= 7) {
                awardEl.textContent = '🥈';
                awardEl.title = '1 Week Badge (7+ Days)';
                awardEl.classList.remove('hidden');
            } else if (longestStreak >= 3) {
                awardEl.textContent = '🥉';
                awardEl.title = '3 Day Badge (3+ Days)';
                awardEl.classList.remove('hidden');
            } else {
                awardEl.classList.add('hidden');
            }
        }

        if (isIncremented && widget) {
            // Flame pulse
            widget.classList.add('pulse');
            setTimeout(() => widget.classList.remove('pulse'), 700);

            // Floating +1
            const plusOne = document.createElement('div');
            plusOne.className = 'streak-plus-one';
            plusOne.textContent = '+1 🔥';
            widget.appendChild(plusOne);
            setTimeout(() => plusOne.remove(), 1600);

            // Confetti animation + popup toast
            this.launchStreakConfetti(currentStreak);

            // Milestone Award Check (Every 5 days)
            if (stats.awardUnlocked) {
                this.showStreakAwardModal(stats.awardUnlocked);
            }
        }

        // Sync with Profile Modal displays
        if (this.profileModal) {
            this.profileModal.updateStreakDisplay();
        }
    }

    launchStreakConfetti(streakCount = 1) {
        // Show Popup Toast banner
        let toast = document.getElementById('streakPopupToast');
        if (toast) toast.remove();

        toast = document.createElement('div');
        toast.id = 'streakPopupToast';
        toast.className = 'streak-popup-toast';
        toast.innerHTML = `<span class="streak-toast-fire">🔥</span> Daily Streak increased to: <strong>${streakCount}</strong>`;
        document.body.appendChild(toast);

        setTimeout(() => {
            if (toast) toast.remove();
        }, 2800);

        let canvas = document.getElementById('streakConfettiCanvas');
        if (!canvas) {
            canvas = document.createElement('canvas');
            canvas.id = 'streakConfettiCanvas';
            document.body.appendChild(canvas);
        }
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const colors = ['#f97316', '#ec4899', '#8b5cf6', '#3b82f6', '#10b981', '#eab308'];
        const particles = [];
        const count = 75;

        for (let i = 0; i < count; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * (canvas.height * 0.4) - 20,
                r: Math.random() * 6 + 4,
                d: Math.random() * count,
                color: colors[Math.floor(Math.random() * colors.length)],
                tilt: Math.floor(Math.random() * 10) - 10,
                tiltAngleIncremental: Math.random() * 0.07 + 0.05,
                tiltAngle: 0,
                speedY: Math.random() * 3 + 2,
                speedX: Math.random() * 2 - 1
            });
        }

        let startTime = Date.now();
        function draw() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            let remaining = false;

            particles.forEach(p => {
                p.tiltAngle += p.tiltAngleIncremental;
                p.y += p.speedY;
                p.x += p.speedX;
                p.tilt = Math.sin(p.tiltAngle) * 15;

                if (p.y < canvas.height) {
                    remaining = true;
                    ctx.beginPath();
                    ctx.lineWidth = p.r;
                    ctx.strokeStyle = p.color;
                    ctx.moveTo(p.x + p.tilt + p.r / 2, p.y);
                    ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r / 2);
                    ctx.stroke();
                }
            });

            if (remaining && Date.now() - startTime < 3000) {
                requestAnimationFrame(draw);
            } else {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
            }
        }
        draw();
    }

    showStreakAwardModal(days) {
        const modal = document.getElementById('streakAwardModal');
        if (!modal) return;

        const iconEl = document.getElementById('streakAwardModalIcon');
        const titleEl = document.getElementById('streakAwardModalTitle');
        const descEl = document.getElementById('streakAwardModalDesc');
        const closeBtn = document.getElementById('streakAwardModalClose');
        const claimBtn = document.getElementById('streakAwardModalClaimBtn');

        let icon = "🏅";
        let title = `${days}-Day Practice Badge!`;
        let desc = `Je bent al ${days} dagen achter elkaar aan het oefenen. Blijf zo doorgaan voor de volgende medaille!`;

        if (days >= 100) {
            icon = "👑";
            title = "100-Day Centurion Streak!";
            desc = "Buitengewoon! 100 dagen oefen-streak behaald! Kroon ontgrendeld!";
        } else if (days >= 30) {
            icon = "💎";
            title = "30-Day Month Streak!";
            desc = "Een maand lang elke dag geoefend! Diamant ontgrendeld!";
        } else if (days >= 14) {
            icon = "⭐";
            title = "14-Day 2-Week Streak!";
            desc = "2 weken achter elkaar geoefend! Gouden Ster ontgrendeld!";
        } else if (days >= 10) {
            icon = "🥇";
            title = "10-Day Streak!";
            desc = "Geweldig! 10 dagen streak behaald. Gouden medaille ontgrendeld!";
        } else if (days >= 7) {
            icon = "🥈";
            title = "7-Day 1-Week Streak!";
            desc = "1 week achter elkaar geoefend! Zilveren medaille ontgrendeld!";
        } else if (days >= 3) {
            icon = "🥉";
            title = "3-Day Practice Badge!";
            desc = "Lekker bezig! 3 dagen achter elkaar geoefend! Bronzen medaille ontgrendeld!";
        }

        if (iconEl) iconEl.textContent = icon;
        if (titleEl) titleEl.textContent = title;
        if (descEl) descEl.textContent = desc;

        modal.classList.remove('hidden');

        const closeModal = () => modal.classList.add('hidden');
        if (closeBtn) closeBtn.onclick = closeModal;
        if (claimBtn) claimBtn.onclick = closeModal;
    }

    async resetStreakForTesting() {
        const user = this.firebaseManager ? this.firebaseManager.getCurrentUser() : null;
        const userId = user ? user.uid : null;
        if (this.firebaseManager) {
            await this.firebaseManager.resetTodayStreakForTesting(userId);
        } else {
            const yesterdayISO = new Date(Date.now() - 86400000).toISOString();
            let local = JSON.parse(localStorage.getItem('practiceStats') || '{}');
            local.lastPracticeDate = yesterdayISO;
            localStorage.setItem('practiceStats', JSON.stringify(local));
        }
        const stats = await (this.firebaseManager ? this.firebaseManager.getPracticeStats(userId) : JSON.parse(localStorage.getItem('practiceStats') || '{}'));
        this.updateStreakWidget(stats, false);
        alert('Streak datum gereset naar gisteren! Klik nu op de oefenteller van een liedje om de animatie + popup toast te testen!');
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.appInstance = new App();
    window.resetStreakForTesting = () => window.appInstance.resetStreakForTesting();
});




















































































































































































