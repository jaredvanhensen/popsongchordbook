// SongDetailModal - Modal voor song details weergave (v2.597)
class SongDetailModal {
    constructor(songManager, onNavigate, onUpdate = null, chordModal = null, onToggleFavorite = null, onPlayYouTube = null, keyDetector = null, onAddToSetlist = null, onTogglePractice = null, isPracticeChecker = null, onPracticeRandomNext = null, onPracticeRandomPrev = null, onRemoveFromSetlist = null, canRemoveFromAnySetlist = null) {
        this.songManager = songManager;
        this.onNavigate = onNavigate;
        this.onUpdate = onUpdate;
        this.chordModal = chordModal;
        this.onToggleFavorite = onToggleFavorite;
        this.onPlayYouTube = onPlayYouTube;
        this.keyDetector = keyDetector;
        this.onAddToSetlist = onAddToSetlist;
        this.onRemoveFromSetlist = onRemoveFromSetlist;
        this.canRemoveFromAnySetlist = canRemoveFromAnySetlist;
        this.onTogglePractice = onTogglePractice;
        this.isPracticeChecker = isPracticeChecker;
        this.onPracticeRandomNext = onPracticeRandomNext;
        this.onPracticeRandomPrev = onPracticeRandomPrev;
        this.firebaseManager = songManager.firebaseManager;
        this.currentSongId = null;
        this.allSongs = [];
        this.modal = document.getElementById('songDetailModal');
        this.closeBtn = document.getElementById('songDetailModalCloseTop');
        this.deleteBtn = document.getElementById('menuDeleteSong');
        this.swapBlocksBtn = document.getElementById('menuSwapBlocks');
        this.convertNotationBtn = document.getElementById('menuConvertNotation');
        this.startEditModeBtn = document.getElementById('menuStartEditMode');
        this.prevBtn = document.getElementById('songDetailPrev');
        this.nextBtn = document.getElementById('songDetailNext');
        this.saveBtn = document.getElementById('songDetailSaveBtn');
        this.artistElement = document.getElementById('songDetailArtist');
        this.titleElement = document.getElementById('songDetailTitle');
        this.favoriteBtn = document.getElementById('songDetailFavoriteBtn');
        this.simplifyBtn = document.getElementById('songDetailSimplifyBtn');
        this.simplifyMenu = document.getElementById('simplifyMenu');
        this.simplifyToggleBtn = document.getElementById('songDetailSimplifyToggle');
        this.whiteKeysBtn = document.getElementById('songDetailWhiteKeys');
        this.simplifyResetBtn = document.getElementById('songDetailSimplifyReset');
        this.tipBanner = document.getElementById('songDetailTipBanner');
        this.tipBannerText = document.getElementById('songDetailTipBannerText');
        this.tipBannerClose = document.getElementById('songDetailTipBannerClose');
        this.tipBannerTimer = null;
        this.simplifyChords = false;
        this.chordSearchBtn = document.getElementById('menuSearchGoogle');
        this.practiceBtn = document.getElementById('songDetailPracticeBtn');
        this.keyDisplay = document.getElementById('songDetailKeyDisplay');
        this.bpmDisplay = document.getElementById('songDetailBpmDisplay');
        this.youtubeBtn = document.getElementById('songDetailYouTubeBtn');
        this.youtubePlayBtn = document.getElementById('songDetailYouTubePlayBtn');
        this.externalUrlBtn = document.getElementById('songDetailExternalUrlBtn');
        this.addToSetlistBtn = document.getElementById('menuAddToSetlist');
        this.removeFromSetlistBtn = document.getElementById('menuRemoveFromSetlist');
        this.publishSongBtn = document.getElementById('menuPublishSong');
        this.shareSongBtn = document.getElementById('menuShareSong');
        this.statusIcon = document.getElementById('songDetailStatusIcon');

        this.hamburgerBtn = document.getElementById('songDetailHamburgerBtn');
        this.hamburgerMenu = document.getElementById('songDetailHamburgerMenu');
        this.instrumentHeaderBtn = document.getElementById('songDetailInstrumentHeaderBtn');
        this.transposeUpBtn = document.getElementById('songDetailTransposeUp');
        this.transposeDownBtn = document.getElementById('songDetailTransposeDown');
        this.transposeBtn = document.getElementById('songDetailTransposeBtn');
        this.transposeMenu = document.getElementById('transposeMenu');
        this.transposeResetBtn = document.getElementById('songDetailTransposeReset');
        this.youtubeUrlModal = document.getElementById('youtubeUrlModal');
        this.youtubeUrlInput = document.getElementById('youtubeUrlInput');
        this.youtubeUrlSaveBtn = document.getElementById('youtubeUrlSaveBtn');
        this.youtubeUrlCancelBtn = document.getElementById('youtubeUrlCancelBtn');
        this.youtubeUrlModalClose = document.getElementById('youtubeUrlModalClose');
        this.youtubeSearchBtn = document.getElementById('youtubeSearchBtn');
        this.patchDetailsInput = document.getElementById('patchDetailsInput');
        this.practiceCountInput = document.getElementById('practiceCountInput');
        this.lyricOffsetInput = document.getElementById('lyricOffsetInput');
        this.songCreatorInput = document.getElementById('songCreatorInput');
        this.songYearInput = document.getElementById('songYearInput');
        this.performAbilityStars = document.getElementById('performAbilityStars');
        this.abilityStars = this.performAbilityStars ? this.performAbilityStars.querySelectorAll('.ability-star') : [];
        this.chordJsonInput = document.getElementById('chordJsonInput');
        this.chordJsonStatus = document.getElementById('chordJsonStatus');
        this.clearChordDataBtn = document.getElementById('clearChordDataBtn');
        this.lyricsBtn = document.getElementById('songDetailLyricsBtn');
        this.scrollingChordsBtn = document.getElementById('songDetailScrollingChordsBtn');
        this.timelineBanner = document.getElementById('songDetailTimelineBanner');
        this.songMapBtn = document.getElementById('songDetailSongMapBtn');
        this.chordTrainerBtn = document.getElementById('songDetailChordTrainerBtn');
        this.notesInput = document.getElementById('songDetailNotesInput');
        this.practiceCountDisplay = document.getElementById('songDetailPracticeCount');
        this.practiceIncrementBtn = document.getElementById('songDetailPracticeIncrementBtn');
        this.practiceControlsContainer = document.querySelector('.song-detail-practice-controls');
        this.lyricsOverlay = document.getElementById('lyricsTickerOverlay');
        this.lyricsText = document.getElementById('lyricsTickerText');
        this.closeLyricsBtn = document.getElementById('closeLyricsTicker');
        this.fullLyricsInput = document.getElementById('fullLyricsInput');
        this.lyricsEditModal = document.getElementById('lyricsEditModal');
        this.openLyricsModalBtn = document.getElementById('openLyricsModalBtn');
        this.lyricsEditModalClose = document.getElementById('lyricsEditModalClose');
        this.lyricsEditDoneBtn = document.getElementById('lyricsEditDoneBtn');
        this.lyricsStatusText = document.getElementById('lyricsStatusText');
        this.lrclibLink = document.getElementById('lrclibLink');
        this.lrclibSearchBtn = document.getElementById('lrclibSearchBtn');
        this.lyricradarLink = document.getElementById('lyricradarLink');
        this.speedUpBtn = document.getElementById('lyricsSpeedUp');
        this.speedDownBtn = document.getElementById('lyricsSpeedDown');
        this.lyricsSpeedFactor = 1.0;
        this.isLyricsPaused = false;
        this.scrollAnimationId = null;
        this.scrollListenersAdded = false;
        this.chordDataToRemove = false;
        this.capoValue = 0; // Display-only capo (0-6)

        // Confirmation Modal
        this.confirmationModal = document.getElementById('confirmationModal');
        this.confirmSaveBtn = document.getElementById('confirmSaveBtn');
        this.confirmDontSaveBtn = document.getElementById('confirmDontSaveBtn');

        // Timeline Modal
        this.scrollingChordsModal = document.getElementById('scrollingChordsModal');
        this.scrollingChordsFrame = document.getElementById('scrollingChordsFrame');
        this.scrollingChordsCloseBtn = document.getElementById('scrollingChordsModalClose');
        this.scrollingChordsMinimizeBtn = document.getElementById('scrollingChordsModalMinimize');
        this.timelineChangesResolve = null;
        this._timelineMinimized = false;

        // Info Modal
        this.infoModal = document.getElementById('infoModal');
        this.infoModalTitle = document.getElementById('infoModalTitle');
        this.infoModalMessage = document.getElementById('infoModalMessage');
        this.infoModalOkBtn = document.getElementById('infoModalOkBtn');
        this.infoModalClose = document.getElementById('infoModalClose');
        this.capoMenuContainer = document.getElementById('capoMenuContainer');
        this.capoBtn = document.getElementById('songDetailCapoBtn');
        this.capoMenu = document.getElementById('capoMenu');
        this.capoBadge = document.getElementById('capoBadge');
        this.sections = {
            verse: {
                section: document.getElementById('verseSection'),
                title: document.getElementById('verseTitle'),
                content: document.getElementById('verseContent'),
                editInput: document.getElementById('verseEditInput'),
                applyBtn: document.querySelector('.chord-section-apply-btn[data-section="verse"]'),
                dividerBtn: document.querySelector('.bar-divider-btn[data-section="verse"]'),
                cue: document.getElementById('verseCueInput')
            },
            preChorus: {
                section: document.getElementById('preChorusSection'),
                title: document.getElementById('preChorusTitle'),
                content: document.getElementById('preChorusContent'),
                editInput: document.getElementById('preChorusEditInput'),
                applyBtn: document.querySelector('.chord-section-apply-btn[data-section="preChorus"]'),
                dividerBtn: document.querySelector('.bar-divider-btn[data-section="preChorus"]'),
                cue: document.getElementById('preChorusCueInput')
            },
            chorus: {
                section: document.getElementById('chorusSection'),
                title: document.getElementById('chorusTitle'),
                content: document.getElementById('chorusContent'),
                editInput: document.getElementById('chorusEditInput'),
                applyBtn: document.querySelector('.chord-section-apply-btn[data-section="chorus"]'),
                dividerBtn: document.querySelector('.bar-divider-btn[data-section="chorus"]'),
                cue: document.getElementById('chorusCueInput')
            },
            bridge: {
                section: document.getElementById('bridgeSection'),
                title: document.getElementById('bridgeTitle'),
                content: document.getElementById('bridgeContent'),
                editInput: document.getElementById('bridgeEditInput'),
                applyBtn: document.querySelector('.chord-section-apply-btn[data-section="bridge"]'),
                dividerBtn: document.querySelector('.bar-divider-btn[data-section="bridge"]'),
                cue: document.getElementById('bridgeCueInput')
            }
        };
        this.songNotesSection = document.getElementById('songNotesSection');
        this.songKeyboardSection = document.getElementById('songKeyboardSection');
        this.hasUnsavedChanges = false;
        this.originalSongData = null;
        this.isRandomMode = false;
        this.transposeOffset = 0;

        // Circle of Fifths / Linear edit widget
        this.cofWidget = document.getElementById('songDetailCofWidget');
        this.cofHeader = document.getElementById('songDetailCofHeader');
        this.cofClose  = document.getElementById('songDetailCofClose');
        this.cofContainer = document.getElementById('songDetailCofContainer');
        this.linearContainer = document.getElementById('songDetailLinearContainer');
        this.cofTitle = document.getElementById('songDetailCofTitle');
        this.cofHint = document.getElementById('songDetailCofHint');
        this.cofViewToggle = document.getElementById('songDetailCofViewToggle');
        this.cofSelectedBlock = 'verse'; // default target block for chord insertion
        this._cofDragSetup = false; // track whether drag is already wired up
        this.cofViewMode = 'circle';

        // Initialize Instrument Mode (Piano/Guitar)
        const user = songManager.firebaseManager ? songManager.firebaseManager.getCurrentUser() : null;
        const uid = user ? user.uid : 'guest';
        this.instrumentMode = localStorage.getItem(`instrument-mode-${uid}`) || 'piano';

        // Initialize a single shared audio player
        this.sharedAudioPlayer = new PianoAudioPlayer();
        this.chordParser = new ChordParser();

        // Initialize Piano Chord Overlay with shared player
        this.pianoChordOverlay = new PianoChordOverlay(this.sharedAudioPlayer);

        // Initialize Guitar Chord Overlay with shared player and parser
        this.guitarChordOverlay = new GuitarChordOverlay(this.sharedAudioPlayer, this.chordParser);

        // Initialize Ukulele Chord Overlay
        this.ukuleleChordOverlay = new UkuleleChordOverlay(this.sharedAudioPlayer, this.chordParser);

        // Initialize Chord Progression Editor with shared player
        this.chordProgressionEditor = new ChordProgressionEditor(this.sharedAudioPlayer);

        this.setupEventListeners();
        this.setupPianoButtons();
        this.setupChordEditorButtons();
        this.setupBarDividerButtons();
        this.setupTextInsertButtons();
        this.setupChordBlocks();
        this.setupSongDetailKeyboard();
    }

    toggleLyricsTicker() {
        if (!this.lyricsOverlay || !this.lyricsText || !this.currentSongId) return;

        const song = this.songManager.getSongById(this.currentSongId);
        if (!song) return;

        // Check if there is anything to show
        const combinedBlocks = [
            song.verse || '',
            song.preChorus || '',
            song.chorus || '',
            song.bridge || ''
        ].filter(text => text && text.trim() !== '').join('\n\n');

        const cues = [
            song.verseCue,
            song.chorusCue,
            song.preChorusCue,
            song.bridgeCue
        ].filter(cue => cue && cue.trim() !== '');

        const hasOfficialLyrics = cues.length > 0 || (song.fullLyrics && song.fullLyrics.trim()) || (song.lyrics && song.lyrics.trim());

        if (!hasOfficialLyrics) {
            this.showInfoModal('Lyrics Guidance', 'No lyrics found for this song. Click the Gear icon (Details) to add lyrics in the "Lyrics" field!');
            return;
        }

        this.updateLyricsTickerContent();

        if (this.lyricsOverlay.classList.contains('hidden')) {
            this.lyricsOverlay.classList.remove('hidden');
            this.startAutoScroll();
            this.isLyricsPaused = false;
            this.updatePauseButton();
        } else {
            this.stopAutoScroll();
            this.lyricsOverlay.classList.add('hidden');
        }
    }

    updateLyricsTickerContent() {
        if (!this.lyricsOverlay || !this.lyricsText || !this.currentSongId) return;

        const song = this.songManager.getSongById(this.currentSongId);
        if (!song) return;

        const combinedBlocks = [
            song.verse || '',
            song.preChorus || '',
            song.chorus || '',
            song.bridge || ''
        ].filter(text => text && text.trim() !== '').join('\n\n');

        const cues = [
            song.verseCue,
            song.chorusCue,
            song.preChorusCue,
            song.bridgeCue
        ].filter(cue => cue && cue.trim() !== '');

        let lyrics = '';
        if (song.fullLyrics && song.fullLyrics.trim()) {
            lyrics = song.fullLyrics;
        } else if (song.lyrics && song.lyrics.trim()) {
            // Restore legacy fallback
            lyrics = song.lyrics;
        } else if (cues.length > 0) {
            lyrics = cues.join('\n\n');
        } else {
            lyrics = combinedBlocks;
        }

        // Strip LRC timestamps if they exist
        const cleanLyrics = LyricsParser.stripTimestamps(lyrics);
        this.lyricsText.innerText = cleanLyrics;

        // Reset scroll position visual state
        const scrollContainer = this.lyricsOverlay.querySelector('.lyrics-ticker-content');
        if (scrollContainer) {
            this.lyricsScrollPos = 0;

        }
    }

    searchChords() {
        if (!this.currentSongId) return;
        const song = this.songManager.getSongById(this.currentSongId);
        if (!song) return;

        const artist = song.artist || '';
        const title = song.title || '';
        const query = encodeURIComponent(`${artist} ${title} Chords`).replace(/%20/g, '+');
        const searchUrl = `https://www.google.com/search?q=${query}`;

        window.open(searchUrl, '_blank');
    }

    startAutoScroll() {
        this.stopAutoScroll();
        const scrollContainer = this.lyricsOverlay.querySelector('.lyrics-ticker-content');
        if (!scrollContainer) return;

        // Use a persistent internal property for sub-pixel accuracy
        if (!this.lyricsScrollPos || this.lyricsOverlay.classList.contains('hidden')) {
            this.lyricsScrollPos = 0;
        }

        scrollContainer.scrollTop = this.lyricsScrollPos;

        let lastTime = performance.now();
        const scroll = (currentTime) => {
            if (!this.lyricsOverlay || this.lyricsOverlay.classList.contains('hidden')) return;

            if (this.isLyricsPaused) {
                this.scrollAnimationId = requestAnimationFrame(scroll);
                lastTime = currentTime;
                return;
            }

            const deltaTime = currentTime - lastTime;
            lastTime = currentTime;

            // Base speed: 20px per second at factor 1.0 (was 40)
            const pixelsPerMs = (20 * this.lyricsSpeedFactor) / 1000;
            this.lyricsScrollPos += pixelsPerMs * deltaTime;

            // Loop reset: if we reach the end of the text
            const maxScroll = scrollContainer.scrollHeight - scrollContainer.offsetHeight;
            if (this.lyricsScrollPos >= maxScroll && maxScroll > 0) {
                this.lyricsScrollPos = 0;
            }


            scrollContainer.scrollTop = this.lyricsScrollPos;

            this.scrollAnimationId = requestAnimationFrame(scroll);
        };
        this.scrollAnimationId = requestAnimationFrame(scroll);

        if (!this.scrollListenersAdded) {
            const handleInteractStart = () => {
                this.isUserInteracting = true;
                this.wasPausedBeforeInteraction = this.isLyricsPaused;
                this.isLyricsPaused = true;
            };
            const handleInteractEnd = () => {
                if (this.isUserInteracting) {
                    this.isUserInteracting = false;
                    this.isLyricsPaused = this.wasPausedBeforeInteraction;
                    // Sync our internal position with the user's manual scroll
                    this.lyricsScrollPos = scrollContainer.scrollTop;
                }
            };

            scrollContainer.addEventListener('touchstart', handleInteractStart, { passive: true });
            scrollContainer.addEventListener('touchend', handleInteractEnd, { passive: true });
            scrollContainer.addEventListener('mousedown', handleInteractStart);
            window.addEventListener('mouseup', handleInteractEnd);

            // Also sync during manual scroll
            scrollContainer.addEventListener('scroll', () => {
                if (this.isUserInteracting) {
                    this.lyricsScrollPos = scrollContainer.scrollTop;
                }
            });

            this.scrollListenersAdded = true;
        }
    }

    stopAutoScroll() {
        if (this.scrollAnimationId) {
            cancelAnimationFrame(this.scrollAnimationId);
            this.scrollAnimationId = null;
        }
    }

    toggleLyricsPause() {
        this.isLyricsPaused = !this.isLyricsPaused;
        this.updatePauseButton();
    }

    updatePauseButton() {
        const pauseBtn = document.getElementById('lyricsPauseBtn');
        if (pauseBtn) {
            const pauseIcon = pauseBtn.querySelector('.pause-icon');
            const playIcon = pauseBtn.querySelector('.play-icon');

            if (this.isLyricsPaused) {
                if (pauseIcon) pauseIcon.classList.add('hidden');
                if (playIcon) playIcon.classList.remove('hidden');
                pauseBtn.title = 'Play';
            } else {
                if (pauseIcon) pauseIcon.classList.remove('hidden');
                if (playIcon) playIcon.classList.add('hidden');
                pauseBtn.title = 'Pause';
            }
        }
    }

    adjustLyricsSpeed(delta) {
        this.lyricsSpeedFactor = Math.max(0.1, Math.min(5.0, this.lyricsSpeedFactor + delta));
        console.log(`Lyrics Speed Factor: ${this.lyricsSpeedFactor.toFixed(1)}x`);
    }

    updateTickerSpeed() {
        // Obsolete in JS-scrolling mode
    }

    formatKeyText(keyText) {
        if (!keyText) return '';

        let formatted = keyText.trim();

        // Ensure first letter is uppercase
        if (formatted.length > 0) {
            formatted = formatted.charAt(0).toUpperCase() + formatted.slice(1);
        }

        // Handle minor 'm' - if it ends with 'M' or 'm', make it 'm'
        // But be careful with keys like 'Am', 'Abm'
        if (formatted.toLowerCase().endsWith('m')) {
            formatted = formatted.slice(0, -1) + 'm';
        }

        // Handle flats 'b' - ensure 'B' becomes 'b' after the note name
        // e.g., 'AB' becomes 'Ab'
        if (formatted.length > 1 && (formatted.charAt(1) === 'B' || formatted.charAt(1) === 'b')) {
            formatted = formatted.charAt(0) + 'b' + formatted.slice(2);
        }

        return formatted;
    }

    setSongs(songs) {
        this.allSongs = songs;
    }

    async toggleInstrumentMode() {
        if (this.instrumentMode === 'piano') {
            this.instrumentMode = 'guitar';
        } else if (this.instrumentMode === 'guitar') {
            this.instrumentMode = 'ukulele';
        } else {
            this.instrumentMode = 'piano';
        }

        const user = this.songManager.firebaseManager ? this.songManager.firebaseManager.getCurrentUser() : null;
        const uid = user ? user.uid : 'guest';
        
        // Save to LocalStorage
        localStorage.setItem(`instrument-mode-${uid}`, this.instrumentMode);
        // Fallback for index.html/other parts
        localStorage.setItem('instrumentMode', this.instrumentMode);

        // Save to Firebase if authenticated
        if (user && this.songManager.firebaseManager) {
            try {
                await this.songManager.firebaseManager.updatePreference('instrument', this.instrumentMode);
            } catch (e) {
                console.error('Error saving instrument to Firebase:', e);
            }
        }

        this.updateInstrumentToggleUI();
        this.refreshNotation();

        // Sync with timeline if open
        if (this.scrollingChordsFrame && this.scrollingChordsFrame.contentWindow) {
            this.scrollingChordsFrame.contentWindow.postMessage({
                type: 'setInstrumentMode',
                instrumentMode: this.instrumentMode,
                capo: this.capoValue
            }, '*');
        }

        // Sync with Profile Modal if it exists
        if (window.appInstance && window.appInstance.profileModal) {
            window.appInstance.profileModal.updateInstrumentUI(this.instrumentMode);
        }

        // Update lessons button visibility in sidebar
        if (window.appInstance && typeof window.appInstance.updateLessonsBtnVisibility === 'function') {
            window.appInstance.updateLessonsBtnVisibility();
        }
    }

    updateInstrumentToggleUI() {
        const toggleBtn = document.getElementById('instrumentToggleBtn');
        if (toggleBtn) {
            const icon = toggleBtn.querySelector('.icon');
            const label = toggleBtn.querySelector('.label');
            if (this.instrumentMode === 'guitar') {
                if (icon) icon.textContent = '🎸';
                if (label) label.textContent = 'guitar';
                toggleBtn.title = 'Switch to Ukulele Mode';
                toggleBtn.classList.remove('instrument-ukulele');
            } else if (this.instrumentMode === 'ukulele') {
                if (icon) icon.innerHTML = `
                    <svg viewBox="0 0 100 100" width="34" height="34" style="vertical-align: middle; margin-top: -2px;">
                        <g transform="rotate(-35 50 50)">
                            <!-- Neck -->
                            <rect x="45" y="5" width="10" height="42" rx="2" fill="#8d6e63" stroke="#5d4037" stroke-width="2"/>
                            <!-- Body -->
                            <path d="M50,42 c-15,0 -25,12 -25,28 c0,22 12,32 25,32 s25,-10 25,-32 c0,-16 -10,-28 -25,-28" fill="#c08e51" stroke="#5d4037" stroke-width="3"/>
                            <!-- Details -->
                            <circle cx="50" cy="65" r="9" fill="#3e2723"/>
                            <rect x="40" y="85" width="20" height="6" rx="1.5" fill="#3e2723"/>
                        </g>
                    </svg>`;
                if (label) label.textContent = 'ukulele';
                toggleBtn.title = 'Switch to Piano Mode';
                toggleBtn.classList.add('instrument-ukulele');
            } else {
                if (icon) icon.textContent = '🎹';
                if (label) label.textContent = 'piano';
                toggleBtn.title = 'Switch to Guitar Mode';
                toggleBtn.classList.remove('instrument-ukulele');
            }
        }

        // Update header block instrument button
        if (this.instrumentHeaderBtn) {
            const icon = this.instrumentHeaderBtn.querySelector('.icon');
            if (icon) {
                if (this.instrumentMode === 'guitar') {
                    icon.textContent = '🎸';
                    this.instrumentHeaderBtn.title = 'Show Guitar Chords';
                } else if (this.instrumentMode === 'ukulele') {
                    icon.innerHTML = `
                        <svg viewBox="0 0 100 100" width="20" height="20" style="vertical-align: middle;">
                            <g transform="rotate(-35 50 50)">
                                <rect x="45" y="5" width="10" height="42" rx="2" fill="#8d6e63" stroke="#5d4037" stroke-width="2"/>
                                <path d="M50,42 c-15,0 -25,12 -25,28 c0,22 12,32 25,32 s25,-10 25,-32 c0,-16 -10,-28 -25,-28" fill="#c08e51" stroke="#5d4037" stroke-width="3"/>
                                <circle cx="50" cy="65" r="9" fill="#3e2723"/>
                                <rect x="40" y="85" width="20" height="6" rx="1.5" fill="#3e2723"/>
                            </g>
                        </svg>`;
                    this.instrumentHeaderBtn.title = 'Show Ukulele Chords';
                } else {
                    icon.textContent = '🎹';
                    this.instrumentHeaderBtn.title = 'Show Piano Chords';
                }
            }
        }

        const isGuitar = this.instrumentMode === 'guitar';
        const transposeContainer = this.transposeBtn ? this.transposeBtn.closest('.transpose-menu-container') : null;

        if (isGuitar) {
            // Unify: Switch Transpose for Capo button on ALL devices
            if (transposeContainer) transposeContainer.classList.add('hidden');
            if (this.capoMenuContainer) this.capoMenuContainer.classList.remove('hidden');
            this.updateCapoUI();
        } else {
            if (this.capoMenuContainer) this.capoMenuContainer.classList.add('hidden');
            if (transposeContainer) transposeContainer.classList.remove('hidden');
        }
    }



    /**
     * Positions a menu using position:fixed anchored to the real screen position
     * of the trigger button. This bypasses any CSS transforms (scale, translateY)
     * applied to parent elements, which was causing the menu to shift/shrink on touch.
     */
    _positionMenuFixed(menu, triggerBtn) {
        // Move menu to body root to escape any parent CSS transforms/stacking contexts
        if (menu.parentElement !== document.body) {
            document.body.appendChild(menu);
        }

        // Apply clean fixed position state
        menu.style.position = 'fixed';
        menu.style.zIndex = '9999';
        menu.style.margin = '0';
        menu.style.transform = 'none';
        menu.style.display = 'block';
        menu.style.top = '-9999px';
        menu.style.left = '-9999px';

        requestAnimationFrame(() => {
            const rect = triggerBtn.getBoundingClientRect();
            const menuWidth = menu.offsetWidth || 180;

            // Anchor exactly below the button with a small gap
            let top = rect.bottom + 8;
            
            // Safety Clamp: Don't let it start below the screen
            const maxTop = window.innerHeight - 60;
            top = Math.min(top, maxTop);

            // Centering logic with viewport clamping
            let left = rect.left + rect.width / 2 - menuWidth / 2;
            const horizontalPadding = 12;
            left = Math.max(horizontalPadding, Math.min(left, window.innerWidth - menuWidth - horizontalPadding));

            menu.style.top = top + 'px';
            menu.style.left = left + 'px';
            menu.style.display = 'flex'; // Ensure flex layout
        });
    }

    updateCapoUI() {
        // Update Mobile Button/Menu UI
        if (this.capoBadge) {
            if (this.capoValue !== 0) {
                if (this.capoValue === -1) {
                    this.capoBadge.textContent = 'Eb';
                } else if (this.capoValue === -2) {
                    this.capoBadge.textContent = 'D';
                } else {
                    this.capoBadge.textContent = this.capoValue;
                }
                this.capoBadge.classList.remove('hidden');
            } else {
                this.capoBadge.classList.add('hidden');
            }
        }

        if (this.capoMenu) {
            const items = this.capoMenu.querySelectorAll('.capo-menu-item');
            items.forEach(item => {
                const val = parseInt(item.getAttribute('data-capo'));
                if (val === this.capoValue) {
                    item.classList.add('active');
                } else {
                    item.classList.remove('active');
                }
            });
        }
    }

    setupEventListeners() {
        if (!this.modal) return;
        if (this.closeBtn) {
            this.closeBtn.addEventListener('click', () => {
                if (window.appInstance) {
                    window.appInstance.popModalState('songDetail');
                } else {
                    this.hide();
                }
            });
        }
        if (this.chordTrainerBtn) {
            this.chordTrainerBtn.onclick = () => {
                if (!this.currentSongId) return;
                
                // Determine URL
                let url = '';
                if (this.instrumentMode === 'guitar') {
                    url = `GuitarChordTrainer.html?songId=${this.currentSongId}&embed=true`;
                } else {
                    url = `ChordTrainer.html?songId=${this.currentSongId}&mode=songPractice&embed=true`;
                }
                
                // Open in Chord Trainer Modal
                const trainerModal = document.getElementById('chordTrainerModal');
                const trainerFrame = document.getElementById('chordTrainerFrame');
                
                if (trainerModal && trainerFrame) {
                    trainerFrame.src = url;
                    trainerModal.classList.remove('hidden');
                    
                    if (window.appInstance) {
                        window.appInstance.pushModalState('chordTrainer', () => {
                            this.handleTrainerClose();
                        });
                    }
                } else {
                    // Fallback to direct redirect if elements don't exist
                    window.location.href = url;
                }
            };
        }
        if (this.prevBtn) this.prevBtn.addEventListener('click', () => this.navigatePrevious());
        if (this.nextBtn) this.nextBtn.addEventListener('click', () => this.navigateNext());

        // Unified Instrument Mode Switcher (replaces lyrics button space)
        const instrToggle = document.getElementById('instrumentToggleBtn');
        if (instrToggle) {
            instrToggle.addEventListener('click', (e) => {
                e.stopPropagation();
                this.toggleInstrumentMode();
            });
        }



        if (this.capoBtn && this.capoMenu) {
            this.capoBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                const isHidden = this.capoMenu.classList.contains('hidden');
                this.capoMenu.classList.toggle('hidden');
                if (isHidden) {
                    this._positionMenuFixed(this.capoMenu, this.capoBtn);
                }
            });

            // Handle Capo Menu selection
            const capoMenuItems = this.capoMenu.querySelectorAll('.capo-menu-item');
            capoMenuItems.forEach(item => {
                item.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const oldCapo = this.capoValue || 0;
                    const val = parseInt(item.getAttribute('data-capo'));
                    this.capoValue = val;
                    this.updateCapoUI();

                    // Notify timeline iframe of the new capo value
                    if (this.scrollingChordsFrame && this.scrollingChordsFrame.contentWindow) {
                        this.scrollingChordsFrame.contentWindow.postMessage({
                            type: 'setCapoValue',
                            capo: this.capoValue
                        }, '*');
                    }

                    // If a chord block is currently being edited, update its text to match new Capo
                    Object.keys(this.sections).forEach(key => {
                        const section = this.sections[key];
                        if (section.editInput && !section.editInput.classList.contains('hidden')) {
                            // Convert current display text back to original, then to new transposed version
                            const originalText = this.transposeBlockText(section.editInput.value, oldCapo);
                            section.editInput.value = this.transposeBlockText(originalText, -this.capoValue);
                        }
                    });

                    this.refreshNotation();
                    this.checkForChanges(); // Trigger change check
                    this.capoMenu.classList.add('hidden');
                });
            });

            // Close menu when clicking outside
            document.addEventListener('click', (e) => {
                if (this.capoMenu && !this.capoMenu.classList.contains('hidden') &&
                    !this.capoMenu.contains(e.target) &&
                    e.target !== this.capoBtn &&
                    !this.capoBtn.contains(e.target)) {
                    this.capoMenu.classList.add('hidden');
                }
            });
        }

        if (this.closeLyricsBtn) {
            this.closeLyricsBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (this.lyricsOverlay) {
                    this.lyricsOverlay.classList.add('hidden');
                    this.stopAutoScroll();
                }
            });
        }

        const lyricsPauseBtn = document.getElementById('lyricsPauseBtn');
        if (lyricsPauseBtn) {
            lyricsPauseBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.toggleLyricsPause();
            });
        }

        if (this.speedUpBtn) {
            this.speedUpBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.adjustLyricsSpeed(0.2);
            });
        }

        if (this.speedDownBtn) {
            this.speedDownBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.adjustLyricsSpeed(-0.2);
            });
        }

        if (this.saveBtn) {
            this.saveBtn.addEventListener('click', async () => {
                await this.saveChanges(false);
            });
        }

        if (this.notesInput) {
            this.notesInput.addEventListener('input', () => {
                this.checkForChanges();
            });
        }

        if (this.favoriteBtn) {
            this.favoriteBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.toggleFavorite();
            });
        }

        if (this.simplifyBtn) {
            this.simplifyBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                // ONLY show the selection menu when instrument is KEYBOARD (piano)
                if (this.instrumentMode === 'piano') {
                    if (this.simplifyMenu) {
                        const isHidden = this.simplifyMenu.classList.contains('hidden');
                        this.simplifyMenu.classList.toggle('hidden');
                        if (isHidden) {
                            this._positionMenuFixed(this.simplifyMenu, this.simplifyBtn);
                        }
                    }
                } else {
                    // For Guitar / Ukulele, toggle simplify chords directly
                    this.toggleSimplifyChords(this.currentSongId);
                }
            });
        }

        if (this.simplifyToggleBtn) {
            this.simplifyToggleBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (this.simplifyMenu) this.simplifyMenu.classList.add('hidden');
                this.toggleSimplifyChords(this.currentSongId);
            });
        }

        if (this.whiteKeysBtn) {
            this.whiteKeysBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (this.simplifyMenu) this.simplifyMenu.classList.add('hidden');
                this.applyWhiteKeysOnly();
            });
        }

        if (this.simplifyResetBtn) {
            this.simplifyResetBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (this.simplifyMenu) this.simplifyMenu.classList.add('hidden');
                this.resetToNormal();
            });
        }

        if (this.tipBannerClose) {
            this.tipBannerClose.addEventListener('click', (e) => {
                e.stopPropagation();
                this.hideTipBanner();
            });
        }

        if (this.chordSearchBtn) {
            this.chordSearchBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (this.hamburgerMenu) {
                    this.hamburgerMenu.classList.add('hidden');
                }
                this.searchChords();
            });
        }

        if (this.practiceBtn) {
            this.practiceBtn.addEventListener('click', async (e) => {
                e.stopPropagation();
                if (this.onTogglePractice) {
                    const isNowActive = await this.onTogglePractice(this.currentSongId);
                    this.setPracticeState(isNowActive);
                }
            });
        }

        if (this.songMapBtn) {
            this.songMapBtn.addEventListener('click', (e) => {
                console.log('Song Map button clicked - opening overlay with map flag');
                this._shouldOpenSongMap = true;
                if (this.scrollingChordsBtn) {
                    this.scrollingChordsBtn.click();
                }
            });
        }

        // Setup Scrolling Chords Button
        const scrollingChordsBtn = document.getElementById('songDetailScrollingChordsBtn');
        const scrollingChordsModal = document.getElementById('scrollingChordsModal');
        const scrollingChordsFrame = document.getElementById('scrollingChordsFrame');
        const scrollingChordsCloseBtn = document.getElementById('scrollingChordsModalClose');

        console.log('Setup Scrolling Chords:', { btn: !!scrollingChordsBtn, modal: !!scrollingChordsModal });
        if (scrollingChordsBtn && scrollingChordsModal) {
            scrollingChordsBtn.addEventListener('click', (e) => {
                console.log('Scrolling chords button clicked - opening overlay');
                e.preventDefault();
                e.stopPropagation();

                // If timeline is minimized, just restore it instantly — no reload
                if (this._timelineMinimized) {
                    this._timelineMinimized = false;
                    scrollingChordsModal.classList.remove('timeline-hidden');
                    this._updateTimelineMinimizedIndicator(false);

                    // Sync data on restore to ensure any changes made while minimized are active
                    this.sendDataToTimeline();

                    if (window.appInstance) {
                        window.appInstance.pushModalState('scrollingChords', () => {
                            this.handleTimelineClose();
                        });
                    }
                    return;
                }

                // Define helper to send data - replaced by this.sendDataToTimeline()

                // Force reload iframe on each open by recreating it to ensure fresh state and prevent history stack pollution
                if (this.scrollingChordsFrame) {
                    const parentNode = this.scrollingChordsFrame.parentNode;
                    const newFrame = document.createElement('iframe');
                    newFrame.id = 'scrollingChordsFrame';
                    newFrame.style.width = '100%';
                    newFrame.style.height = '100%';
                    newFrame.style.border = 'none';
                    newFrame.setAttribute('allow', 'autoplay; screen-wake-lock');

                    // 1. Assign onload logic
                    newFrame.onload = () => {
                        console.log('Iframe loaded (onload event). Handshake will trigger data transfer.');
                    };

                    // 2. Set src to trigger load
                    let url = 'scrolling_chords.html?v=3.150&embed=true&t=' + Date.now();
                    if (this._shouldOpenSongMap) {
                        url += '&openMap=true';
                        this._shouldOpenSongMap = false; // Reset flag
                    }
                    if (this._shouldOpenPureTimeline) {
                        url += '&pure=true';
                        this._shouldOpenPureTimeline = false; // Reset flag
                    }
                    newFrame.src = url;

                    // 3. Replace old iframe in DOM
                    parentNode.replaceChild(newFrame, this.scrollingChordsFrame);

                    // 4. Update parent class references
                    this.scrollingChordsFrame = newFrame;
                }

                // Show modal overlay
                scrollingChordsModal.classList.remove('timeline-hidden');

                // Push modal state to history stack
                if (window.appInstance) {
                    const hasStateInStack = window.appInstance.modalStack.some(m => m.id === 'scrollingChords');
                    if (!hasStateInStack) {
                        window.appInstance.pushModalState('scrollingChords', () => {
                            console.log('Closing Scrolling Chords Modal via state pop');
                            this.handleTimelineClose();
                        });
                    }
                }
            });

            // Minimize logic
            if (this.scrollingChordsMinimizeBtn) {
                this.scrollingChordsMinimizeBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    // Hide modal but keep iframe alive
                    this._timelineMinimized = true;
                    scrollingChordsModal.classList.add('timeline-hidden');
                    this._updateTimelineMinimizedIndicator(true);
                    // Pop modal state so back button / backdrop click doesn't interfere
                    if (window.appInstance) {
                        window.appInstance.popModalState('scrollingChords');
                    }
                });
            }

            // Close logic
            if (this.scrollingChordsCloseBtn) {
                this.scrollingChordsCloseBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    if (window.appInstance) {
                        window.appInstance.popModalState('scrollingChords');
                    } else {
                        this.handleTimelineClose();
                    }
                });
            }

            // Close on background click
            if (this.scrollingChordsModal) {
                let isTimelineModalMouseDown = false;
                this.scrollingChordsModal.addEventListener('mousedown', (e) => {
                    isTimelineModalMouseDown = (e.target === this.scrollingChordsModal);
                });
                this.scrollingChordsModal.addEventListener('click', (e) => {
                    if (e.target === this.scrollingChordsModal && isTimelineModalMouseDown) {
                        if (window.appInstance) {
                            window.appInstance.popModalState('scrollingChords');
                        } else {
                            this.handleTimelineClose();
                        }
                    }
                    isTimelineModalMouseDown = false;
                });
            }
            // Close chord trainer modal
            const trainerModalClose = document.getElementById('chordTrainerModalClose');
            if (trainerModalClose) {
                trainerModalClose.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    this.handleTrainerClose();
                });
            }

            // Listen for Save message from iframe
            // Listen for messages from iframe
            window.addEventListener('message', async (event) => {
                if (!event.data) return;

                // 1. Handshake: Iframe says "I'm Ready"
                if (event.data.type === 'scrollingChordsReady') {
                    console.log('Received Ready signal from Scrolling Chords');
                    // Always send data if we have the frame, even if hidden (it might be minimized)
                    if (this.scrollingChordsFrame) {
                        this.sendDataToTimeline();
                        // Focus the frame so keyboard events (Spacebar) work immediately
                        this.scrollingChordsFrame.focus();
                    }
                }

                else if (event.data.type === 'toggleTimelineCloseBtn') {
                    // Hide/Show the entire group of buttons (Close/Minimize) to prevent accidental closing
                    const btnGroup = document.querySelector('.scrolling-chords-btn-group');
                    if (btnGroup) {
                        btnGroup.style.display = event.data.visible ? 'flex' : 'none';
                    }
                    // ALSO hide the main Song Detail Close button while Song Map is active to avoid 'double X'
                    if (this.closeBtn) {
                        this.closeBtn.style.display = event.data.visible ? 'flex' : 'none';
                    }
                }
                else if (event.data.type === 'closeScrollingChordsModal') {
                    // Force complete close of the modal (iframe) from the Map's close button
                    this.handleTimelineClose();
                }
                else if (event.data.type === 'closeChordTrainer') {
                    console.log('SongDetailModal: Received closeChordTrainer from Trainer iframe');
                    this.handleTrainerClose();
                }
                // 2. Change status response
                else if (event.data.type === 'unsavedChangesResult') {
                    // Save the current playback position for this song
                    if (event.data.currentTime !== undefined && this.currentSongId) {
                        if (!this._timelinePositions) this._timelinePositions = {};
                        this._timelinePositions[this.currentSongId] = event.data.currentTime;
                    }
                    if (this.timelineChangesResolve) {
                        this.timelineChangesResolve(event.data.hasChanges);
                        this.timelineChangesResolve = null;
                    }
                }

                // 2. Save Data
                else if (event.data.type === 'saveChordData' && this.currentSongId) {
                    const chordData = event.data.data;
                    console.log('SongDetailModal: Received saveChordData from Timeline', chordData);

                    try {
                        const song = this.songManager.getSongById(this.currentSongId);
                        const updates = { chordData: chordData };
                        if (Array.isArray(chordData.drumBeats)) {
                            updates.drumBeats = chordData.drumBeats;
                            delete chordData.drumBeats;
                        }
                        
                        if (chordData.tempo) {
                            const savedTempo = Math.round(chordData.tempo * 100) / 100;
                            updates.tempo = savedTempo;
                            if (this.bpmDisplay) {
                                this.bpmDisplay.textContent = Math.round(savedTempo);
                            }
                        } else if (chordData.tempo === null || chordData.tempo === '') {
                            // If timeline has no tempo, keep song tempo empty unless manually entered in modal
                            if (!song.tempo) {
                                updates.tempo = '';
                                if (this.bpmDisplay) {
                                    this.bpmDisplay.textContent = '';
                                }
                            }
                        }

                        // FORK CHECK: If this is a public song we don't own, fork it first
                        if (song && song.isPublic && !this.songManager.canEditPublicSong(song)) {
                            console.log('SongDetailModal: Forking public song on timeline save...');
                            const newSong = await this.forkCurrentSong(updates);
                            if (newSong) {
                                console.log('SongDetailModal: Successfully forked song during timeline save:', newSong.id);
                            }
                            return;
                        }

                        await this.songManager.updateSong(this.currentSongId, updates);
                        if (this.originalSongData) {
                            if (updates.tempo !== undefined) {
                                this.originalSongData.tempo = updates.tempo;
                            }
                        }
                        this.checkForChanges();
                        console.log('Chord data saved to database');
                    } catch (e) {
                        console.error('Error saving chord data from timeline:', e);
                    }
                }

                // 2.5 Save Teacher Notes
                else if (event.data.type === 'saveTeacherNotes' && this.currentSongId) {
                    const notesText = event.data.text;
                    console.log('SongDetailModal: Received saveTeacherNotes from Timeline', notesText);

                    try {
                        const song = this.songManager.getSongById(this.currentSongId);
                        const updates = { teacherNotes: notesText };

                        // FORK CHECK: If this is a public song we don't own, fork it first
                        if (song && song.isPublic && !this.songManager.canEditPublicSong(song)) {
                            console.log('SongDetailModal: Forking public song on saveTeacherNotes...');
                            const newSong = await this.forkCurrentSong(updates);
                            if (newSong && this.scrollingChordsFrame && this.scrollingChordsFrame.contentWindow) {
                                this.scrollingChordsFrame.contentWindow.postMessage({ type: 'songForked', newSongId: newSong.id }, '*');
                            }
                            return;
                        }

                        await this.songManager.updateSong(this.currentSongId, updates);
                        this.checkForChanges();
                        console.log('Teacher notes saved to database');
                    } catch (e) {
                        console.error('Error saving teacher notes from timeline:', e);
                    }
                }

                // 2.6 Save Timeline Notes
                else if (event.data.type === 'saveTimelineNotes' && this.currentSongId) {
                    const notesArray = event.data.timelineNotes;
                    console.log('SongDetailModal: Received saveTimelineNotes from Timeline', notesArray);

                    try {
                        const song = this.songManager.getSongById(this.currentSongId);
                        const updates = { 
                            timelineNotes: notesArray,
                            teacherNotes: "" // Clear legacy teacherNotes to prevent re-migration on reload
                        };

                        // FORK CHECK: If this is a public song we don't own, fork it first
                        if (song && song.isPublic && !this.songManager.canEditPublicSong(song)) {
                            console.log('SongDetailModal: Forking public song on saveTimelineNotes...');
                            const newSong = await this.forkCurrentSong(updates);
                            if (newSong && this.scrollingChordsFrame && this.scrollingChordsFrame.contentWindow) {
                                this.scrollingChordsFrame.contentWindow.postMessage({ type: 'songForked', newSongId: newSong.id }, '*');
                            }
                            return;
                        }

                        await this.songManager.updateSong(this.currentSongId, updates);
                        this.checkForChanges();
                        console.log('Timeline notes saved to database');
                    } catch (e) {
                        console.error('Error saving timeline notes:', e);
                    }
                }

                // 2.7 Save Timeline Tabs
                else if (event.data.type === 'saveTimelineTabs' && this.currentSongId) {
                    const tabsArray = event.data.timelineTabs;
                    console.log('SongDetailModal: Received saveTimelineTabs from Timeline', tabsArray);

                    try {
                        const song = this.songManager.getSongById(this.currentSongId);
                        const updates = { timelineTabs: tabsArray };

                        // FORK CHECK: If this is a public song we don't own, fork it first
                        if (song && song.isPublic && !this.songManager.canEditPublicSong(song)) {
                            console.log('SongDetailModal: Forking public song on saveTimelineTabs...');
                            const newSong = await this.forkCurrentSong(updates);
                            if (newSong && this.scrollingChordsFrame && this.scrollingChordsFrame.contentWindow) {
                                this.scrollingChordsFrame.contentWindow.postMessage({ type: 'songForked', newSongId: newSong.id }, '*');
                            }
                            return;
                        }

                        await this.songManager.updateSong(this.currentSongId, updates);
                        this.checkForChanges();
                        console.log('Timeline tabs saved to database');
                    } catch (e) {
                        console.error('Error saving timeline tabs:', e);
                    }
                }

                // 2.8 Save Drum Beats (Experimental Kick & Snare Tap Track)
                else if (event.data.type === 'saveDrumBeats' && this.currentSongId) {
                    const beatsArray = Array.isArray(event.data.drumBeats) ? event.data.drumBeats : [];
                    try {
                        const song = this.songManager.getSongById(this.currentSongId);
                        const updates = { drumBeats: beatsArray };

                        if (song && song.isPublic && !this.songManager.canEditPublicSong(song)) {
                            const newSong = await this.forkCurrentSong(updates);
                            if (newSong && this.scrollingChordsFrame && this.scrollingChordsFrame.contentWindow) {
                                this.scrollingChordsFrame.contentWindow.postMessage({ type: 'songForked', newSongId: newSong.id }, '*');
                            }
                            return;
                        }

                        await this.songManager.updateSong(this.currentSongId, updates);
                        this.checkForChanges();
                    } catch (e) {
                        console.error('Error saving drum beats:', e);
                    }
                }

                // 3. Update lyric sync offset
                else if (event.data.type === 'updateLyricSync' && this.currentSongId) {
                    const offset = event.data.offset;
                    console.log('SongDetailModal: Received updateLyricSync from Timeline', offset);

                    try {
                        const song = this.songManager.getSongById(this.currentSongId);
                        const updates = { lyricOffset: offset };

                        if (this.lyricOffsetInput) {
                            this.lyricOffsetInput.value = offset.toFixed(2);
                        }

                        // FORK CHECK: If this is a public song we don't own, fork it first
                        if (song && song.isPublic && !this.songManager.canEditPublicSong(song)) {
                            console.log('SongDetailModal: Forking public song on lyric sync update...');
                            await this.forkCurrentSong(updates);
                            return;
                        }

                        // Update in memory and database
                        await this.songManager.updateSong(this.currentSongId, updates);
                        if (this.originalSongData) {
                            this.originalSongData.lyricOffset = offset;
                        }
                        this.checkForChanges();
                        console.log('LyricSync offset updated in database:', offset);
                    } catch (e) {
                        console.error('Error updating lyric sync from timeline:', e);
                    }
                }

                // 3.5 Save Full Lyrics (Live Lyric Line Timestamping from Timeline HUD)
                else if (event.data.type === 'saveFullLyrics' && this.currentSongId) {
                    const updatedLyrics = typeof event.data.fullLyrics === 'string' ? event.data.fullLyrics : '';
                    console.log('SongDetailModal: Received saveFullLyrics from Timeline');

                    try {
                        const song = this.songManager.getSongById(this.currentSongId);
                        const updates = { fullLyrics: updatedLyrics };
                        if (song && song.lyrics) {
                            updates.lyrics = updatedLyrics;
                        }
                        if (event.data.lyricOffset !== undefined) {
                            updates.lyricOffset = event.data.lyricOffset;
                            if (this.lyricOffsetInput) {
                                this.lyricOffsetInput.value = event.data.lyricOffset ? Number(event.data.lyricOffset).toFixed(2) : '';
                            }
                        }

                        if (this.fullLyricsInput) {
                            this.fullLyricsInput.value = updatedLyrics;
                        }
                        if (this.lyricsStatusText) {
                            const hasLyrics = updatedLyrics.trim() !== '';
                            this.lyricsStatusText.style.display = hasLyrics ? 'block' : 'none';
                        }
                        const lyricsBadge = document.getElementById('lyricsAlertBadge');
                        if (lyricsBadge) {
                            lyricsBadge.classList.toggle('hidden', updatedLyrics.trim() !== '');
                        }

                        // FORK CHECK: If this is a public song we don't own, fork it first
                        if (song && song.isPublic && !this.songManager.canEditPublicSong(song)) {
                            console.log('SongDetailModal: Forking public song on saveFullLyrics...');
                            const newSong = await this.forkCurrentSong(updates);
                            if (newSong && this.scrollingChordsFrame && this.scrollingChordsFrame.contentWindow) {
                                this.scrollingChordsFrame.contentWindow.postMessage({ type: 'songForked', newSongId: newSong.id }, '*');
                            }
                            return;
                        }

                        await this.songManager.updateSong(this.currentSongId, updates);
                        if (this.originalSongData) {
                            this.originalSongData.fullLyrics = updatedLyrics;
                            if (updates.lyricOffset !== undefined) {
                                this.originalSongData.lyricOffset = updates.lyricOffset;
                            }
                        }
                        if (this.lyricsOverlay && !this.lyricsOverlay.classList.contains('hidden')) {
                            this.updateLyricsTickerContent();
                        }
                        this.checkForChanges();
                        console.log('Full lyrics updated and saved to database.');
                    } catch (e) {
                        console.error('Error saving full lyrics from timeline:', e);
                    }
                }

                // 4. Update Chord Block from Inline Editor in Timeline
                else if (event.data.type === 'updateChordBlock' && this.currentSongId) {
                    const { sectionType, text, title } = event.data;
                    console.log('SongDetailModal: Received updateChordBlock from Timeline', sectionType, text, title);

                    try {
                        const song = this.songManager.getSongById(this.currentSongId);
                        const updates = {};
                        if (sectionType === 'verse') {
                            updates.verse = text;
                            if (title !== undefined) updates.verseTitle = title;
                        } else if (sectionType === 'chorus') {
                            updates.chorus = text;
                            if (title !== undefined) updates.chorusTitle = title;
                        } else if (sectionType === 'pre-chorus') {
                            updates.preChorus = text;
                            if (title !== undefined) updates.preChorusTitle = title;
                        } else if (sectionType === 'bridge') {
                            updates.bridge = text;
                            if (title !== undefined) updates.bridgeTitle = title;
                        }

                        if (Object.keys(updates).length > 0) {
                            // Update UI textareas & titles
                            const sectionKey = sectionType === 'pre-chorus' ? 'preChorus' : sectionType;
                            const section = this.sections[sectionKey];
                            if (section) {
                                if (title !== undefined && section.title) {
                                    section.title.textContent = title;
                                }
                                if (section.editInput) {
                                    const isEditing = !section.editInput.classList.contains('hidden');
                                    let valueToSet = text;
                                    if (isEditing && this.instrumentMode === 'guitar' && this.capoValue !== 0) {
                                        valueToSet = this.transposeBlockText(text, -this.capoValue);
                                    }
                                    section.editInput.value = valueToSet;
                                    // Trigger input event to let other logic know it changed
                                    section.editInput.dispatchEvent(new Event('input', { bubbles: true }));
                                    // Re-render the buttons
                                    if (!isEditing) {
                                        this.renderChordBlock(sectionKey, text);
                                    }
                                }
                            }

                            // FORK CHECK: If this is a public song we don't own, fork it first
                            if (song && song.isPublic && !this.songManager.canEditPublicSong(song)) {
                                console.log('SongDetailModal: Forking public song on block update...');
                                await this.forkCurrentSong(updates);
                                return;
                            }

                            // Save to database
                            await this.songManager.updateSong(this.currentSongId, updates);
                            if (this.originalSongData) {
                                if (updates.verse !== undefined) this.originalSongData.verse = updates.verse;
                                if (updates.verseTitle !== undefined) this.originalSongData.verseTitle = updates.verseTitle;
                                if (updates.preChorus !== undefined) this.originalSongData.preChorus = updates.preChorus;
                                if (updates.preChorusTitle !== undefined) this.originalSongData.preChorusTitle = updates.preChorusTitle;
                                if (updates.chorus !== undefined) this.originalSongData.chorus = updates.chorus;
                                if (updates.chorusTitle !== undefined) this.originalSongData.chorusTitle = updates.chorusTitle;
                                if (updates.bridge !== undefined) this.originalSongData.bridge = updates.bridge;
                                if (updates.bridgeTitle !== undefined) this.originalSongData.bridgeTitle = updates.bridgeTitle;
                            }
                            this.checkForChanges();
                            console.log(`Chord block ${sectionType} updated and saved.`);

                            // Refresh only the timeline toolbar buttons without reloading the song, YouTube player, or playback position
                            this.sendSuggestedChordsToTimeline();
                        }
                    } catch (e) {
                        console.error('Error updating chord block from timeline:', e);
                    }
                }
            });
        }

        if (this.performAbilityStars) {
            this.performAbilityStars.addEventListener('click', (e) => {
                e.stopPropagation();
                this.cycleAbility();
            });
        }

        if (this.practiceControlsContainer) {
            this.practiceControlsContainer.addEventListener('click', async (e) => {
                e.preventDefault(); // Prevent accidental double-firing on some touch browsers
                e.stopPropagation();

                // Add visual feedback directly in JS for instant response
                this.practiceControlsContainer.style.transition = 'transform 0.1s ease';
                this.practiceControlsContainer.style.transform = 'scale(0.85)';
                setTimeout(() => {
                    if (this.practiceControlsContainer) {
                        this.practiceControlsContainer.style.transform = '';
                    }
                }, 100);

                await this.incrementPracticeCount();
            });
        }

        // Setup YouTube URL button
        if (this.youtubeBtn) {
            this.youtubeBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.openYouTubeUrlModal();
            });
        }

        // Copy current song title & artist when clicking LyricRadar.com (since LyricRadar does not support URL query pre-fill)
        if (this.lyricradarLink && !this.lyricradarLink.dataset.copyBound) {
            this.lyricradarLink.dataset.copyBound = '1';
            this.lyricradarLink.addEventListener('click', () => {
                if (!this.currentSongId) return;
                const song = this.songManager.getSongById(this.currentSongId);
                if (!song) return;
                const title = (song.title || '').trim();
                const artist = (song.artist || '').trim();
                const searchText = [title, artist].filter(Boolean).join(' ');
                if (!searchText) return;

                const showCopyToast = () => {
                    const existing = document.getElementById('lyricradarCopyToast');
                    if (existing) existing.remove();
                    const toast = document.createElement('div');
                    toast.id = 'lyricradarCopyToast';
                    toast.textContent = `Copied "${searchText}" — paste into LyricRadar search`;
                    toast.style.cssText = 'position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:#0f172a;color:#f8fafc;padding:10px 16px;border-radius:10px;font-size:13px;font-weight:600;box-shadow:0 10px 25px rgba(0,0,0,0.35);z-index:99999;pointer-events:none;border:1px solid rgba(99,102,241,0.5);';
                    document.body.appendChild(toast);
                    setTimeout(() => toast.remove(), 3500);
                };

                if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
                    navigator.clipboard.writeText(searchText).then(showCopyToast).catch(() => {
                        try {
                            const temp = document.createElement('textarea');
                            temp.value = searchText;
                            temp.style.position = 'fixed';
                            temp.style.opacity = '0';
                            document.body.appendChild(temp);
                            temp.select();
                            document.execCommand('copy');
                            temp.remove();
                            showCopyToast();
                        } catch (err) {}
                    });
                }
            });
        }

        // Setup Lyrics Edit Modal buttons
        if (this.openLyricsModalBtn && this.lyricsEditModal) {
            this.openLyricsModalBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.lyricsEditModal.classList.remove('hidden');

                // Dynamically update external links with current song data
                if (this.currentSongId) {
                    const song = this.songManager.getSongById(this.currentSongId);
                    if (song) {
                        const artist = (song.artist || '').trim();
                        const title = (song.title || '').trim();
                        const query = encodeURIComponent(`${artist} ${title}`).replace(/%20/g, '+');
                        
                        if (this.lrclibLink) {
                            this.lrclibLink.href = `https://lrclib.net/search/${query}`;
                        }
                        if (this.lrclibSearchBtn) {
                            this.lrclibSearchBtn.href = `https://lrclib.net/search/${query}`;
                        }
                    }
                }

                if (window.appInstance) {
                    window.appInstance.pushModalState('lyricsEdit', () => {
                        if (this.lyricsEditModal) this.lyricsEditModal.classList.add('hidden');
                    });
                }
                if (this.fullLyricsInput) this.fullLyricsInput.focus();
            });
        }

        if (this.lyricsEditModalClose) {
            this.lyricsEditModalClose.addEventListener('click', (e) => {
                e.stopPropagation();
                if (window.appInstance) {
                    window.appInstance.popModalState('lyricsEdit');
                } else {
                    if (this.lyricsEditModal) this.lyricsEditModal.classList.add('hidden');
                }
            });
        }

        if (this.lyricsEditDoneBtn) {
            this.lyricsEditDoneBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (window.appInstance) {
                    window.appInstance.popModalState('lyricsEdit');
                } else {
                    if (this.lyricsEditModal) this.lyricsEditModal.classList.add('hidden');
                }
                // Update status text in parent modal
                if (this.lyricsStatusText && this.fullLyricsInput) {
                    const hasLyrics = this.fullLyricsInput.value.trim() !== '';
                    this.lyricsStatusText.style.display = hasLyrics ? 'block' : 'none';
                    const lyricsBadge = document.getElementById('lyricsAlertBadge');
                    if (lyricsBadge) {
                        lyricsBadge.classList.toggle('hidden', hasLyrics);
                    }
                }
                // Check for changes after editing lyrics
                this.checkForChanges();
            });
        }

        if (this.lyricsEditModal) {
            let isLyricsModalMouseDown = false;
            this.lyricsEditModal.addEventListener('mousedown', (e) => {
                isLyricsModalMouseDown = (e.target === this.lyricsEditModal);
            });
            this.lyricsEditModal.addEventListener('click', (e) => {
                if (e.target === this.lyricsEditModal && isLyricsModalMouseDown) {
                    this.lyricsEditModal.classList.add('hidden');
                }
                isLyricsModalMouseDown = false;
            });
        }

        // Setup title listeners for change detection
        Object.values(this.sections).forEach(section => {
            if (section.title) {
                section.title.addEventListener('focus', () => {
                    this.showTitleSuggestions(section.title);
                });
                section.title.addEventListener('blur', () => {
                    // Delay hide to allow click on suggestion to register
                    setTimeout(() => this.hideTitleSuggestions(), 200);
                });
                section.title.addEventListener('input', () => {
                    const text = section.title.textContent;
                    if (text.length > 50) {
                        section.title.textContent = text.substring(0, 50);
                        // Move cursor to end to prevent jumping to start
                        const range = document.createRange();
                        const sel = window.getSelection();
                        range.selectNodeContents(section.title);
                        range.collapse(false);
                        sel.removeAllRanges();
                        sel.addRange(range);
                    }
                    this.checkForChanges();
                });
                section.title.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter') {
                        e.preventDefault();
                        section.title.blur();
                    }
                });
            }
        });

        // Setup YouTube Play button
        if (this.youtubePlayBtn) {
            this.youtubePlayBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (this.onPlayYouTube && this.currentSongId) {
                    this.onPlayYouTube(this.currentSongId);
                }
            });
        }

        // Setup External URL button
        if (this.externalUrlBtn) {
            this.externalUrlBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.openExternalUrl();
            });
        }

        // Setup Delete Song button
        if (this.deleteBtn) {
            this.deleteBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (this.hamburgerMenu) {
                    this.hamburgerMenu.classList.add('hidden');
                }
                this.handleDeleteSong();
            });
        }

        // Setup Start Edit Mode button (opens Circle of Fifths widget and enters edit mode)
        if (this.startEditModeBtn) {
            this.startEditModeBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (this.hamburgerMenu) {
                    this.hamburgerMenu.classList.add('hidden');
                }
                const anyEditing = Object.keys(this.sections).some(k => this.sections[k] && this.sections[k].editInput && !this.sections[k].editInput.classList.contains('hidden'));
                if (!anyEditing) {
                    this.toggleBlockEdit('verse');
                } else {
                    const song = this.currentSongId ? this.songManager.getSongById(this.currentSongId) : null;
                    const songKey = song ? (song.key || '') : '';
                    this.openCofWidget(songKey);
                }
            });
        }

        // Setup Add To Setlist button
        if (this.addToSetlistBtn) {
            this.addToSetlistBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (this.hamburgerMenu) {
                    this.hamburgerMenu.classList.add('hidden');
                }
                if (this.onAddToSetlist && this.currentSongId) {
                    this.onAddToSetlist(this.currentSongId);
                }
            });
        }

        // Setup Remove From Setlist button
        if (this.removeFromSetlistBtn) {
            this.removeFromSetlistBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (this.hamburgerMenu) {
                    this.hamburgerMenu.classList.add('hidden');
                }
                if (this.onRemoveFromSetlist && this.currentSongId) {
                    this.onRemoveFromSetlist(this.currentSongId);
                }
            });
        }

        // Setup Publish Song button
        if (this.publishSongBtn) {
            this.publishSongBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (this.hamburgerMenu) {
                    this.hamburgerMenu.classList.add('hidden');
                }
                this.handlePublishSong();
            });
        }
        if (this.shareSongBtn) {
            this.shareSongBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (this.hamburgerMenu) {
                    this.hamburgerMenu.classList.add('hidden');
                }
                this.handleShareSong();
            });
        }
        // Setup Swap Blocks button
        if (this.swapBlocksBtn) {
            this.swapBlocksBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (this.hamburgerMenu) {
                    this.hamburgerMenu.classList.add('hidden');
                }
                this.handleSwapBlocks2and3();
            });
        }

        // Setup Convert Notation button
        if (this.convertNotationBtn) {
            this.convertNotationBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (this.hamburgerMenu) {
                    this.hamburgerMenu.classList.add('hidden');
                }
                this.handleConvertNotation();
            });
        }

        // Setup Transpose buttons
        if (this.transposeUpBtn) {
            this.transposeUpBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.transposeChords(1);
            });
        }

        if (this.transposeDownBtn) {
            this.transposeDownBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.transposeChords(-1);
            });
        }

        // Setup Transpose Menu Toggle
        if (this.transposeBtn && this.transposeMenu) {
            this.transposeBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                const isHidden = this.transposeMenu.classList.contains('hidden');
                this.transposeMenu.classList.toggle('hidden');
                if (isHidden) {
                    this._positionMenuFixed(this.transposeMenu, this.transposeBtn);
                }
            });

            // Hamburger Menu Toggle
            if (this.hamburgerBtn && this.hamburgerMenu) {
                this.hamburgerBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.updateConvertNotationLabel();
                    this.hamburgerMenu.classList.toggle('hidden');
                });
            }

            // Close menu when clicking outside
            document.addEventListener('click', (e) => {
                // Transpose Menu logic
                if (this.transposeMenu && !this.transposeMenu.classList.contains('hidden') &&
                    !this.transposeMenu.contains(e.target) &&
                    e.target !== this.transposeBtn &&
                    !this.transposeBtn.contains(e.target)) {
                    this.transposeMenu.classList.add('hidden');
                }

                // Simplify Menu logic
                if (this.simplifyMenu && !this.simplifyMenu.classList.contains('hidden') &&
                    !this.simplifyMenu.contains(e.target) &&
                    e.target !== this.simplifyBtn &&
                    !this.simplifyBtn.contains(e.target)) {
                    this.simplifyMenu.classList.add('hidden');
                }

                // Hamburger Menu logic
                if (this.hamburgerMenu && !this.hamburgerMenu.classList.contains('hidden') &&
                    !this.hamburgerMenu.contains(e.target) &&
                    e.target !== this.hamburgerBtn &&
                    !this.hamburgerBtn.contains(e.target)) {
                    this.hamburgerMenu.classList.add('hidden');
                }
            });

            // Close editing chord blocks when clicking anywhere outside of them
            // Use capture: true to catch the event before stopPropagation() blocks it
            document.addEventListener('mousedown', (e) => {
                if (!this.sections) return;

                // Ignore clicks inside known tool overlays that need the editor open
                const isInsideHelper = e.target.closest(
                    '.song-detail-cof-widget, #songDetailCofWidget, ' +
                    '.piano-chord-overlay, .chord-progression-overlay, .chord-finder-overlay, ' +
                    '.title-suggestions-portal, #youtubeUrlModal, #lyricsEditModal, ' +
                    '#confirmationModal, .confirmation-modal-overlay'
                );
                if (isInsideHelper) return;

                Object.keys(this.sections).forEach(key => {
                    const section = this.sections[key];
                    if (section && section.editInput && !section.editInput.classList.contains('hidden')) {
                        // If click is outside this specific section's container, close it
                        if (!section.section.contains(e.target)) {
                            this.toggleBlockEdit(key);
                        }
                    }
                });
            }, { capture: true });
        }

        if (this.transposeResetBtn) {
            this.transposeResetBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (this.transposeOffset !== 0) {
                    this.transposeChords(-this.transposeOffset);
                    this.transposeOffset = 0;
                    this.transposeMenu.classList.add('hidden');
                }
            });
        }

        if (this.deleteBtn) {
            this.deleteBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.handleDeleteSong();
            });
        }

        // Setup Timeline CTA Banner Button click handler
        const bannerStartBtn = document.getElementById('songDetailBannerStartBtn');
        if (bannerStartBtn) {
            bannerStartBtn.addEventListener('click', (e) => {
                console.log('Banner Start button clicked - launching timeline');
                if (this.scrollingChordsBtn) {
                    this.scrollingChordsBtn.click();
                }
            });
        }

        // Add window resize listener to update banner visibility responsively
        window.addEventListener('resize', () => {
            if (this.modal && !this.modal.classList.contains('hidden') && this.currentSongId) {
                const song = this.songManager.getSongById(this.currentSongId);
                if (song) {
                    this.updateTimelineBannerVisibility(song);
                }
            }
        });
        
        this.setupRemainingEventListeners();
    }

    handleSwapBlocks2and3() {
        if (!this.sections) return;
        const keys = Object.keys(this.sections);
        if (keys.length < 3) return;

        const key2 = keys[1]; // Block 2 (preChorus in constructor)
        const key3 = keys[2]; // Block 3 (chorus in constructor)

        const section2 = this.sections[key2];
        const section3 = this.sections[key3];

        if (!section2 || !section3) return;

        // Get current values
        const title2 = section2.title ? section2.title.textContent : '';
        const input2 = section2.editInput ? section2.editInput.value : '';
        const cue2 = section2.cue ? section2.cue.value : '';

        const title3 = section3.title ? section3.title.textContent : '';
        const input3 = section3.editInput ? section3.editInput.value : '';
        const cue3 = section3.cue ? section3.cue.value : '';

        // Perform swap
        if (section2.title) section2.title.textContent = title3;
        if (section2.editInput) section2.editInput.value = input3;
        if (section2.cue) section2.cue.value = cue3;

        if (section3.title) section3.title.textContent = title2;
        if (section3.editInput) section3.editInput.value = input2;
        if (section3.cue) section3.cue.value = cue2;

        // Re-render blocks to update visual spans
        this.renderChordBlock(key2, input3);
        this.renderChordBlock(key3, input2);

        // Notify system of changes to enable Save button
        this.hasUnsavedChanges = true;
        this.checkForChanges();

        // Provide feedback
        if (window.appInstance && typeof window.appInstance.showHUD === 'function') {
            window.appInstance.showHUD('Blocks 2 & 3 Swapped 🔀');
        } else {
            console.log('Blocks 2 & 3 Swapped');
        }
    }

    updateConvertNotationLabel() {
        const display = document.getElementById('songDetailConvertNotationDisplay');
        if (!display) return;

        let hasSharp = false;
        if (this.sections) {
            ['verse', 'preChorus', 'chorus', 'bridge'].forEach(key => {
                const section = this.sections[key];
                if (section && section.editInput && section.editInput.value && section.editInput.value.includes('#')) {
                    hasSharp = true;
                }
            });
        }
        if (this.keyDisplay && this.keyDisplay.textContent && this.keyDisplay.textContent.includes('#')) {
            hasSharp = true;
        }
        const song = this.currentSongId ? this.songManager.getSongById(this.currentSongId) : null;
        if (song && song.chordData && Array.isArray(song.chordData.chords)) {
            if (song.chordData.chords.some(c => c.name && c.name.includes('#'))) {
                hasSharp = true;
            }
        }

        if (hasSharp) {
            display.textContent = 'Flats ♭';
        } else {
            display.textContent = 'Sharps #';
        }
    }

    handleConvertNotation() {
        const toFlatMap = {
            'A#': 'Bb', 'C#': 'Db', 'D#': 'Eb', 'F#': 'Gb', 'G#': 'Ab'
        };
        const toSharpMap = {
            'Bb': 'A#', 'Db': 'C#', 'Eb': 'D#', 'Gb': 'F#', 'Ab': 'G#'
        };

        // Detect if anything currently uses sharp notation
        let hasSharp = false;
        if (this.sections) {
            ['verse', 'preChorus', 'chorus', 'bridge'].forEach(key => {
                const section = this.sections[key];
                if (section && section.editInput && section.editInput.value && section.editInput.value.includes('#')) {
                    hasSharp = true;
                }
            });
        }
        if (this.keyDisplay && this.keyDisplay.textContent && this.keyDisplay.textContent.includes('#')) {
            hasSharp = true;
        }
        const song = this.currentSongId ? this.songManager.getSongById(this.currentSongId) : null;
        if (song && song.chordData && Array.isArray(song.chordData.chords)) {
            if (song.chordData.chords.some(c => c.name && c.name.includes('#'))) {
                hasSharp = true;
            }
        }

        const toFlats = hasSharp;
        const map = toFlats ? toFlatMap : toSharpMap;

        const convertChordString = (text) => {
            if (!text || typeof text !== 'string') return text;
            return text.replace(/\[.*?\]|\||\d+x|[^\s|]+/g, (token) => {
                const trimmed = token.trim();
                if (trimmed.startsWith('[') && trimmed.endsWith(']')) return token;
                if (trimmed === '|' || /^\d+x$/.test(trimmed)) return token;
                return token.replace(/([A-G][#b]?)/g, (m) => map[m] !== undefined ? map[m] : m);
            });
        };

        let hasChanges = false;

        // Convert all chord sections
        if (this.sections) {
            ['verse', 'preChorus', 'chorus', 'bridge'].forEach(key => {
                const section = this.sections[key];
                if (section && section.editInput) {
                    const currentText = section.editInput.value || '';
                    if (currentText.trim()) {
                        const newText = convertChordString(currentText);
                        if (newText !== currentText) {
                            section.editInput.value = newText;
                            this.renderChordBlock(key, newText);
                            hasChanges = true;
                        }
                    }
                }
            });
        }

        // Convert Key
        if (this.keyDisplay && this.keyDisplay.textContent.trim()) {
            const currentKey = this.keyDisplay.textContent.trim();
            const newKey = convertChordString(currentKey);
            if (newKey !== currentKey) {
                this.keyDisplay.textContent = newKey;
                this.updateKeyDisplay();
                hasChanges = true;
            }
        }

        // Convert Timeline chordData if present on the song object
        if (song && song.chordData && Array.isArray(song.chordData.chords) && song.chordData.chords.length > 0) {
            let chordDataChanged = false;
            song.chordData.chords.forEach(c => {
                if (c.name) {
                    const newName = convertChordString(c.name);
                    if (newName !== c.name) {
                        c.name = newName;
                        chordDataChanged = true;
                    }
                }
            });
            song.chordData.useFlatNotation = toFlats;
            if (chordDataChanged) {
                hasChanges = true;
            }
        }

        if (hasChanges) {
            this.hasUnsavedChanges = true;
            this.checkForChanges();
        }

        this.updateConvertNotationLabel();

        const msg = toFlats ? 'Chords converted to Flats ♭' : 'Chords converted to Sharps #';
        if (window.appInstance && typeof window.appInstance.showHUD === 'function') {
            window.appInstance.showHUD(msg);
        } else {
            console.log(msg);
        }
    }

    setupRemainingEventListeners() {
        // Setup YouTube URL modal
        if (this.youtubeUrlModal) {
            if (this.youtubeSearchBtn) {
                this.youtubeSearchBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.searchYouTubeForCurrentSong();
                });
            }
            if (this.youtubeUrlInput) {
                this.youtubeUrlInput.addEventListener('input', () => {
                    this.updateYouTubeSearchBtnVisibility();
                });
            }
            if (this.youtubeUrlModalClose) {
                this.youtubeUrlModalClose.addEventListener('click', () => {
                    this.closeYouTubeUrlModal();
                });
            }
            if (this.youtubeUrlCancelBtn) {
                this.youtubeUrlCancelBtn.addEventListener('click', () => {
                    this.closeYouTubeUrlModal();
                });
            }
            if (this.youtubeUrlSaveBtn) {
                this.youtubeUrlSaveBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    e.preventDefault();
                    this.saveYouTubeUrl();
                });
            }
            let isYoutubeModalMouseDown = false;
            this.youtubeUrlModal.addEventListener('mousedown', (e) => {
                isYoutubeModalMouseDown = (e.target === this.youtubeUrlModal);
            });
            this.youtubeUrlModal.addEventListener('click', (e) => {
                if (e.target === this.youtubeUrlModal && isYoutubeModalMouseDown) {
                    this.closeYouTubeUrlModal();
                }
                isYoutubeModalMouseDown = false;
            });
            if (this.youtubeUrlInput) {
                this.youtubeUrlInput.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter') {
                        e.preventDefault();
                        this.saveYouTubeUrl();
                    } else if (e.key === 'Escape') {
                        e.preventDefault();
                        this.closeYouTubeUrlModal();
                    }
                });
                this.youtubeUrlInput.addEventListener('input', () => {
                    const hasValue = this.youtubeUrlInput.value.trim() !== '';
                    const youtubeBadge = document.getElementById('youtubeUrlAlertBadge');
                    if (youtubeBadge) {
                        youtubeBadge.classList.toggle('hidden', hasValue);
                    }
                });
            }
            if (this.externalUrlInput) {
                this.externalUrlInput.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter') {
                        e.preventDefault();
                        this.saveYouTubeUrl();
                    } else if (e.key === 'Escape') {
                        e.preventDefault();
                        this.closeYouTubeUrlModal();
                    }
                });
            }
        }

        // Setup Genre Chip selection listeners
        const genreChips = this.youtubeUrlModal ? this.youtubeUrlModal.querySelectorAll('.genre-chip') : [];
        genreChips.forEach(chip => {
            chip.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const genre = chip.getAttribute('data-genre');
                if (!this.selectedGenres) this.selectedGenres = [];
                if (this.selectedGenres.includes(genre)) {
                    // Deselect
                    this.selectedGenres = this.selectedGenres.filter(g => g !== genre);
                } else {
                    // Select if limit of 2 is not reached
                    if (this.selectedGenres.length < 2) {
                        this.selectedGenres.push(genre);
                    } else {
                        // Max 2 genres warning
                        this.showInfoModal('Limit Reached', 'You can select a maximum of 2 genres per song.');
                        // Visual feedback (shake)
                        chip.classList.add('shake');
                        setTimeout(() => chip.classList.remove('shake'), 400);
                        return;
                    }
                }
                this.updateGenreChipsUI();
            });
        });

        let isMainModalMouseDown = false;
        this.modal.addEventListener('mousedown', (e) => {
            isMainModalMouseDown = (e.target === this.modal);
        });
        this.modal.addEventListener('click', async (e) => {
            if (e.target === this.modal && isMainModalMouseDown) {
                await this.hide();
            }
            isMainModalMouseDown = false;
        });

        // Make fields editable on click
        this.setupEditableFields();

        // Keyboard navigation
        document.addEventListener('keydown', async (e) => {
            if (this.modal.classList.contains('hidden')) return;

            // If scrolling chords timeline is open, do not handle modal navigation/shortcuts here
            // (parent app.js forwards timeline keys to the iframe)
            const scrollingChordsModal = document.getElementById('scrollingChordsModal');
            const isTimelineOpen = scrollingChordsModal && !scrollingChordsModal.classList.contains('timeline-hidden');
            if (isTimelineOpen) {
                if ((e.key === 'z' || e.key === 'Z') && (e.ctrlKey || e.metaKey)) {
                    e.preventDefault();
                    const scrollingChordsFrame = document.getElementById('scrollingChordsFrame');
                    if (scrollingChordsFrame && scrollingChordsFrame.contentWindow) {
                        scrollingChordsFrame.contentWindow.postMessage({ type: 'undoAction' }, '*');
                    }
                }
                return;
            }

            const activeElement = document.activeElement;
            const isEditing = (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.isContentEditable)) ||
                              (activeElement && (activeElement.tagName === 'INPUT' || activeElement.tagName === 'TEXTAREA' || activeElement.isContentEditable || activeElement.getAttribute('contenteditable') === 'true'));

            if (e.key === 'Escape') {
                // If editing, exit edit mode; otherwise close modal
                if (activeElement && activeElement.hasAttribute('contenteditable') && activeElement.getAttribute('contenteditable') === 'true') {
                    activeElement.setAttribute('contenteditable', 'false');
                    activeElement.blur();
                } else {
                    await this.hide();
                }
                return;
            }

            // Do not trigger navigation or playback shortcuts when user is editing text
            if (isEditing) return;

            // Space: Invoke / Start Scrolling Timeline
            if (e.code === 'Space' || e.key === ' ') {
                e.preventDefault();
                if (this.scrollingChordsBtn && !this.scrollingChordsBtn.classList.contains('hidden')) {
                    this.scrollingChordsBtn.click();
                } else {
                    const btn = document.getElementById('songDetailScrollingChordsBtn');
                    if (btn && !btn.classList.contains('hidden')) {
                        btn.click();
                    }
                }
                return;
            }

            if (e.key === 'ArrowLeft') {
                this.navigatePrevious();
                return;
            }

            if (e.key === 'ArrowRight') {
                this.navigateNext();
                return;
            }

            // P: Next Practice Song
            if ((e.key === 'p' || e.key === 'P') && !e.ctrlKey && !e.metaKey && !e.altKey) {
                e.preventDefault();
                if (this.onPracticeRandomNext) {
                    this.onPracticeRandomNext();
                } else if (window.appInstance && typeof window.appInstance.openPracticeRandomSong === 'function') {
                    window.appInstance.openPracticeRandomSong();
                }
                return;
            }

            // R: Next Random Song
            if ((e.key === 'r' || e.key === 'R') && !e.ctrlKey && !e.metaKey && !e.altKey) {
                e.preventDefault();
                if (window.appInstance && typeof window.appInstance.openRandomSong === 'function') {
                    window.appInstance.openRandomSong();
                } else if (this.allSongs && this.allSongs.length > 0 && this.onNavigate) {
                    const randomSong = this.allSongs[Math.floor(Math.random() * this.allSongs.length)];
                    this.onNavigate(randomSong.id, true);
                }
                return;
            }

            // Ctrl+S: Save changes
            if ((e.key === 's' || e.key === 'S') && (e.ctrlKey || e.metaKey)) {
                e.preventDefault();
                if (this.hasUnsavedChanges) {
                    await this.saveChanges(false);
                }
                return;
            }
        });
    }

    setupPianoButtons() {
        if (!this.instrumentHeaderBtn) return;

        this.instrumentHeaderBtn.onclick = (e) => {
            e.stopPropagation();
            e.preventDefault();

            // Always show overlay for the last active section or verse by default
            const sectionKey = this._lastActiveSection || 'verse';

            if (this.instrumentMode === 'guitar') {
                this.showGuitarChords(sectionKey);
            } else if (this.instrumentMode === 'ukulele') {
                this.showUkuleleChords(sectionKey);
            } else if (this.pianoChordOverlay) {
                const blocks = [
                    { name: this.sections.verse.title.textContent || 'Block 1', text: this.sections.verse.editInput.value || '' },
                    { name: this.sections.chorus.title.textContent || 'Block 2', text: this.sections.chorus.editInput.value || '' },
                    { name: this.sections.preChorus.title.textContent || 'Block 3', text: this.sections.preChorus.editInput.value || '' },
                    { name: this.sections.bridge.title.textContent || 'Block 4', text: this.sections.bridge.editInput.value || '' }
                ];

                const sectionKeyToIdx = { 'verse': 0, 'chorus': 1, 'preChorus': 2, 'bridge': 3 };

                this.pianoChordOverlay.show(blocks, 0);
            }
        };
    }

    setupChordEditorButtons() {
        if (!this.modal) return;
        const editorButtons = this.modal.querySelectorAll('.chord-editor-btn');
        editorButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                e.preventDefault();

                const focusedField = document.activeElement;
                const isChordField = focusedField &&
                    focusedField.classList.contains('chord-section-content') &&
                    focusedField.getAttribute('contenteditable') === 'true';

                let sectionKey = btn.dataset.section;
                if (isChordField) {
                    sectionKey = focusedField.dataset.field || sectionKey;
                }

                if (this.sections[sectionKey] && this.chordProgressionEditor) {
                    const blocks = [
                        { name: this.sections.verse.title.textContent || 'Block 1', field: this.sections.verse.editInput, songKey: this.getSongKey() },
                        { name: this.sections.chorus.title.textContent || 'Block 2', field: this.sections.chorus.editInput, songKey: this.getSongKey() },
                        { name: this.sections.preChorus.title.textContent || 'Block 3', field: this.sections.preChorus.editInput, songKey: this.getSongKey() },
                        { name: this.sections.bridge.title.textContent || 'Block 4', field: this.sections.bridge.editInput, songKey: this.getSongKey() }
                    ];
                    const sectionKeyToIdx = { 'verse': 0, 'chorus': 1, 'preChorus': 2, 'bridge': 3 };
                    const startIndex = sectionKeyToIdx[sectionKey] || 0;
                    this.chordProgressionEditor.show(blocks, startIndex, () => this.checkForChanges());
                }
            });
        });
    }

    setupSongDetailKeyboard() {
        if (!this.modal) return;
        const keys = this.modal.querySelectorAll('#songKeyboardSection .key');
        keys.forEach(key => {
            key.addEventListener('pointerdown', async (e) => {
                e.stopPropagation();
                if (e.cancelable) e.preventDefault();
                const note = parseInt(key.dataset.note);
                
                // Visual Feedback
                key.classList.add('active');
                
                // Audio Feedback
                if (this.sharedAudioPlayer) {
                    try {
                        await this.sharedAudioPlayer.initialize();
                        this.sharedAudioPlayer.playNote(note, 2.0, 0.6);
                    } catch (err) {
                        console.error('Error playing note:', err);
                    }
                }
            });

            const stopKey = () => key.classList.remove('active');
            key.addEventListener('pointerup', stopKey);
            key.addEventListener('pointerleave', stopKey);
            key.addEventListener('pointercancel', stopKey);
        });

        // Listen to global MIDI events for visual feedback
        window.addEventListener('midi-note-on', (e) => {
            if (!this.modal || !this.songKeyboardSection || this.songKeyboardSection.classList.contains('hidden')) return;
            const key = this.modal.querySelector(`#songKeyboardSection .key[data-note="${e.detail.note}"]`);
            if (key) {
                key.classList.add('active');
            }
        });

        window.addEventListener('midi-note-off', (e) => {
            if (!this.modal || !this.songKeyboardSection || this.songKeyboardSection.classList.contains('hidden')) return;
            const key = this.modal.querySelector(`#songKeyboardSection .key[data-note="${e.detail.note}"]`);
            if (key) {
                key.classList.remove('active');
            }
        });
    }

    setupBarDividerButtons() {
        if (!this.modal) return;
        Object.keys(this.sections).forEach(key => {
            const section = this.sections[key];
            
            // Re-query if null (safety check for delayed DOM availability)
            if (!section.dividerBtn) {
                section.dividerBtn = document.querySelector(`.bar-divider-btn[data-section="${key}"]`);
            }
            
            if (!section.dividerBtn) return;

            const handleDividerInteration = (e) => {
                if (e) {
                    e.stopPropagation();
                    if (e.cancelable) e.preventDefault();
                }

                // Support both ContentEditable (DIV) and Textarea mode
                const focusedField = document.activeElement;
                const isContentEditable = focusedField && 
                    focusedField.classList.contains('chord-section-content') &&
                    focusedField.getAttribute('contenteditable') === 'true';

                if (isContentEditable) {
                    this.insertTextToContent(focusedField, ' | ');
                    this.checkForChanges();
                    return;
                }

                const input = section.editInput;
                if (!input) return;
                
                const isEditing = !input.classList.contains('hidden');
                let newValue;

                if (!isEditing) {
                    // Switch to edit mode first
                    this.toggleBlockEdit(key);

                    // Append strictly to the end since there was no cursor focus
                    const value = input.value;
                    const needsSpace = value.length > 0 && !value.match(/\s$/);
                    newValue = value + (needsSpace ? ' | ' : '| ');
                    input.value = newValue;

                    // Move cursor to the absolute end
                    if (this.cofViewMode === 'text') {
                        input.focus();
                        input.selectionStart = input.selectionEnd = newValue.length;
                    } else {
                        input.blur();
                    }
                } else {
                    // Already in edit mode: insert exactly at current cursor position
                    const startPos = input.selectionStart;
                    const endPos = input.selectionEnd;
                    const value = input.value;

                    const prefix = value.substring(0, startPos);
                    const needsSpaceBefore = prefix.length > 0 && !prefix.match(/\s$/);

                    newValue = prefix + (needsSpaceBefore ? ' | ' : '| ') + value.substring(endPos);
                    input.value = newValue;

                    // Move cursor right after the newly inserted part
                    const newPos = startPos + (needsSpaceBefore ? 3 : 2);
                    if (this.cofViewMode === 'text') {
                        input.focus();
                        input.setSelectionRange(newPos, newPos);
                    } else {
                        input.blur();
                    }
                }

                // Trigger change detection and re-render
                this.renderChordBlock(key, newValue);
                this.checkForChanges();
            };

            // Use mousedown to prevent focus loss from the textarea
            section.dividerBtn.addEventListener('mousedown', handleDividerInteration);
            
            // Use touchstart for mobile to prevent keyboard flickering
            section.dividerBtn.addEventListener('touchstart', (e) => {
                if (e.cancelable) e.preventDefault();
                handleDividerInteration(e);
            }, { passive: false });

            // Handle click as fallback for accessibility/keyboard
            section.dividerBtn.addEventListener('click', (e) => {
                // If it was a real mouse click it was already handled by mousedown
                if (e.detail === 0) { // Keyboard triggered
                    handleDividerInteration(e);
                }
            });
        });
    }

    setupTextInsertButtons() {
        if (!this.modal) return;
        Object.keys(this.sections).forEach(key => {
            const section = this.sections[key];
            
            if (!section.textInsertBtn) {
                section.textInsertBtn = document.querySelector(`.text-insert-btn[data-section="${key}"]`);
            }
            
            if (!section.textInsertBtn) return;

            const handleTextInsertInteraction = (e) => {
                if (e) {
                    e.stopPropagation();
                    if (e.cancelable) e.preventDefault();
                }

                const focusedField = document.activeElement;
                const isContentEditable = focusedField && 
                    focusedField.classList.contains('chord-section-content') &&
                    focusedField.getAttribute('contenteditable') === 'true';

                if (isContentEditable) {
                    this.insertTextToContent(focusedField, ' [ Type short text here ] ');
                    this.checkForChanges();
                    return;
                }

                const input = section.editInput;
                if (!input) return;
                
                const isEditing = !input.classList.contains('hidden');
                let newValue;
                const textToInsert = '[ Type short text here ]';

                if (!isEditing) {
                    // Switch to edit mode first
                    this.toggleBlockEdit(key);

                    // Append strictly to the end since there was no cursor focus
                    const value = input.value;
                    const needsSpace = value.length > 0 && !value.match(/\s$/);
                    newValue = value + (needsSpace ? ' ' : '') + textToInsert + ' ';
                    input.value = newValue;

                    // Move cursor to highlight the placeholder text
                    input.focus();
                    const newPos = newValue.length - 25 + 2; // start of "Type short text here"
                    input.setSelectionRange(newPos, newPos + 20); // select "Type short text here"
                } else {
                    // Already in edit mode: insert exactly at current cursor position
                    const startPos = input.selectionStart;
                    const endPos = input.selectionEnd;
                    const value = input.value;

                    const prefix = value.substring(0, startPos);
                    const needsSpaceBefore = prefix.length > 0 && !prefix.match(/\s$/);

                    newValue = prefix + (needsSpaceBefore ? ' ' : '') + textToInsert + ' ' + value.substring(endPos);
                    input.value = newValue;

                    // Move cursor to highlight the placeholder text
                    input.focus();
                    const insertStartPos = startPos + (needsSpaceBefore ? 1 : 0) + 2; // +2 for "[ "
                    input.setSelectionRange(insertStartPos, insertStartPos + 20); // Select "Type short text here"
                }

                // Trigger change detection and re-render
                this.renderChordBlock(key, newValue);
                this.checkForChanges();
            };

            // Use mousedown to prevent focus loss from the textarea
            section.textInsertBtn.addEventListener('mousedown', handleTextInsertInteraction);
            
            // Use touchstart for mobile to prevent keyboard flickering
            section.textInsertBtn.addEventListener('touchstart', (e) => {
                if (e.cancelable) e.preventDefault();
                handleTextInsertInteraction(e);
            }, { passive: false });

            // Handle click as fallback for accessibility/keyboard
            section.textInsertBtn.addEventListener('click', (e) => {
                // If it was a real mouse click it was already handled by mousedown
                if (e.detail === 0) { // Keyboard triggered
                    handleTextInsertInteraction(e);
                }
            });
        });

        // ── REMOVE chord block buttons (one per section) ────────────────────
        document.querySelectorAll('.remove-block-btn').forEach(btn => {
            btn.addEventListener('mousedown', (e) => {
                e.stopPropagation();
                if (e.cancelable) e.preventDefault();
            });
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (e.cancelable) e.preventDefault();
                const sectionKey = btn.dataset.section || '';
                this.handleRemoveChordBlock(sectionKey);
            });
        });

        // ── TAB insert buttons (one per section) ─────────────────────────────
        document.querySelectorAll('.tab-insert-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const section = btn.dataset.section || '';
                this.openTabViewerForSection(section);
            });
        });
    }

    /**
     * Clears the chords, block label, and notes/cue line for the given chord block section.
     */
    handleRemoveChordBlock(key) {
        const section = this.sections ? this.sections[key] : null;
        if (!section) return;

        // Clear the block label (title)
        if (section.title) {
            section.title.textContent = '';
        }

        // Clear cue / notes line if present
        if (section.cue) {
            section.cue.value = '';
        }

        // Clear entered chords and exit edit mode if active
        if (section.editInput) {
            const isEditing = !section.editInput.classList.contains('hidden');
            section.editInput.value = '';
            section.initialEditValue = '';
            if (isEditing) {
                section.section.classList.remove('editing');
                section.editInput.classList.add('hidden');
                if (section.applyBtn) section.applyBtn.classList.add('hidden');
                if (section.content) section.content.classList.remove('hidden');

                const anyEditing = Object.keys(this.sections).some(k => this.sections[k] && this.sections[k].editInput && !this.sections[k].editInput.classList.contains('hidden'));
                if (!anyEditing && this.cofWidget) {
                    this.cofWidget.classList.add('hidden');
                }
            }
        }

        // Re-render empty chord block
        this.renderChordBlock(key, '');

        // Update Circle of Fifths block selector pill label if open
        if (this.cofWidget) {
            const defaultLabels = { verse: 'Block 1', chorus: 'Block 2', preChorus: 'Block 3', bridge: 'Block 4' };
            const pill = this.cofWidget.querySelector(`.cof-block-pill[data-block="${key}"]`);
            if (pill) {
                pill.textContent = defaultLabels[key] || key;
            }
        }

        // Trigger change detection so Save button appears
        this.hasUnsavedChanges = true;
        this.checkForChanges();
    }

    /**
     * Opens the tab viewer popup, showing tabs linked to the given section.
     */
    openTabViewerForSection(section) {
        const song = this.currentSongId ? this.songManager.getSongById(this.currentSongId) : null;
        const allTabs = (song && Array.isArray(song.timelineTabs)) ? song.timelineTabs : [];

        // Filter to this section, fallback to all tabs if none for section
        let sectionTabs = allTabs.filter(t => t.section === section);
        if (sectionTabs.length === 0) sectionTabs = allTabs; // show all if no section-specific ones

        const popup = document.getElementById('tabViewerPopup');
        const backdrop = document.getElementById('tabViewerBackdrop');
        const titleEl = document.getElementById('tabViewerTitle');
        const contentEl = document.getElementById('tabViewerContent');
        const navEl = document.getElementById('tabViewerNav');
        const navLabel = document.getElementById('tabViewerNavLabel');
        const noTabsEl = document.getElementById('tabViewerNoTabs');
        if (!popup) return;

        // Display logic
        const sectionLabel = section ? section.charAt(0).toUpperCase() + section.slice(1) : 'Song';
        if (titleEl) titleEl.textContent = `🎸 Guitar Tab — ${sectionLabel}`;

        let currentIdx = 0;

        const showTab = (idx) => {
            if (sectionTabs.length === 0) {
                if (noTabsEl) { noTabsEl.style.display = 'block'; }
                if (contentEl) contentEl.textContent = '';
                if (navEl) navEl.style.display = 'none';
                return;
            }
            if (noTabsEl) noTabsEl.style.display = 'none';
            const tab = sectionTabs[idx];
            if (contentEl) contentEl.textContent = tab.content || '';
            if (titleEl) {
                const lbl = tab.label || 'Guitar Tab';
                const sec = tab.section ? ` — ${tab.section.charAt(0).toUpperCase() + tab.section.slice(1)}` : '';
                const timing = tab.startTime !== undefined ? ` @ ${Math.floor(tab.startTime/60)}:${String(Math.round(tab.startTime%60)).padStart(2,'0')}` : '';
                titleEl.textContent = `🎸 ${lbl}${sec}${timing}`;
            }
            if (sectionTabs.length > 1) {
                if (navEl) navEl.style.display = 'flex';
                if (navLabel) navLabel.textContent = `${idx + 1} / ${sectionTabs.length}`;
            } else {
                if (navEl) navEl.style.display = 'none';
            }
        };

        showTab(0);

        // Navigation buttons
        const prevBtn = document.getElementById('tabViewerPrevBtn');
        const nextBtn = document.getElementById('tabViewerNextBtn');
        if (prevBtn) {
            prevBtn.onclick = () => { currentIdx = (currentIdx - 1 + sectionTabs.length) % sectionTabs.length; showTab(currentIdx); };
        }
        if (nextBtn) {
            nextBtn.onclick = () => { currentIdx = (currentIdx + 1) % sectionTabs.length; showTab(currentIdx); };
        }

        // Show popup
        popup.classList.remove('hidden');
        if (backdrop) backdrop.classList.remove('hidden');

        const closePopup = () => {
            popup.classList.add('hidden');
            if (backdrop) backdrop.classList.add('hidden');
        };

        const closeBtnTop = document.getElementById('closeTabViewerPopupBtn');
        const closeBtnFooter = document.getElementById('closeTabViewerFooterBtn');
        if (closeBtnTop) closeBtnTop.onclick = closePopup;
        if (closeBtnFooter) closeBtnFooter.onclick = closePopup;
        if (backdrop) backdrop.onclick = closePopup;
    }

    refreshNotation() {
        Object.keys(this.sections).forEach(key => {
            const section = this.sections[key];
            const isEditing = !section.editInput.classList.contains('hidden');
            
            // If we are currently editing, we may need to RE-TRANSPOSE the textarea content
            // However, since we don't store "lastCapo", this is tricky if we trigger refreshNotation 
            // after a Capo change.
            // For now, let's just re-render the view blocks.
            // (The Capo menu selection logic handles the current open block if needed? Actually it doesn't!)
            
            if (!isEditing) {
                this.renderChordBlock(key, section.editInput.value);
            }
        });
    }

    getUseTextNotation() {
        const user = (window.appInstance && window.appInstance.firebaseManager) ? window.appInstance.firebaseManager.getCurrentUser() : null;
        const uid = user ? user.uid : 'guest';
        return localStorage.getItem(`feature-text-notation-enabled-${uid}`) === 'true';
    }

    setupChordBlocks() {
        if (!this.modal) return;
        Object.keys(this.sections).forEach(key => {
            const section = this.sections[key];

            // Add toggle reveal for touch devices
            const header = section.section.querySelector('.chord-section-header');
            if (header) {
                header.addEventListener('click', (e) => {
                    this._lastActiveSection = key;
                    // Don't toggle if we clicked a button or the editable title
                    if (e.target.closest('.header-action-btn') || e.target.classList.contains('editable-title')) return;

                    // Toggle tools visibility for this block
                    section.section.classList.toggle('show-icons');
                });
            }

            // Click anywhere on the chords to instantly switch to Text Edit mode!
            if (section.content) {
                section.content.addEventListener('click', (e) => {
                    this._lastActiveSection = key;
                    // Don't trigger if they are intentionally clicking a chord button to play it
                    if (e.target.closest('.chord-suggestion-btn')) return;

                    const isEditing = !section.editInput.classList.contains('hidden');
                    if (!isEditing) {
                        this.toggleBlockEdit(key);
                    }
                });
            }

            if (section.editInput) {
                section.editInput.addEventListener('keydown', (e) => {
                    this._lastActiveSection = key;
                    if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        this.toggleBlockEdit(key);
                    }
                    if (e.key === 'Escape') {
                        // Revert and close
                        const song = this.songManager.getSongById(this.currentSongId);
                        if (song) {
                            section.editInput.value = song[key] || '';
                        }
                        this.toggleBlockEdit(key);
                    }
                });

                section.editInput.addEventListener('input', () => {
                    this.hasUnsavedChanges = true;
                    this.checkForChanges();
                });

                section.editInput.addEventListener('focus', () => {
                    if (this.cofViewMode !== 'text' && this.cofWidget && !this.cofWidget.classList.contains('hidden')) {
                        this.switchCofViewMode('text');
                    }
                });
            }

            if (section.applyBtn) {
                section.applyBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this._lastActiveSection = key;
                    this.toggleBlockEdit(key);
                });
            }
        });
    }

    toggleBlockEdit(key) {
        const section = this.sections[key];
        const isEditing = !section.editInput.classList.contains('hidden');

        if (isEditing) {
            // TRANSPOSE BACK: If we were editing transposed chords, convert back to original before saving/viewing
            if (this.instrumentMode === 'guitar' && this.capoValue !== 0) {
                section.editInput.value = this.transposeBlockText(section.editInput.value, this.capoValue);
            }

            // Save state and switch to view
            section.section.classList.remove('editing');
            section.editInput.classList.add('hidden');
            if (section.applyBtn) section.applyBtn.classList.add('hidden');
            section.content.classList.remove('hidden');
            this.renderChordBlock(key, section.editInput.value);

            // Hide Circle of Fifths widget if no blocks are in edit mode
            const anyEditing = Object.keys(this.sections).some(k => this.sections[k] && this.sections[k].editInput && !this.sections[k].editInput.classList.contains('hidden'));
            if (!anyEditing && this.cofWidget && !this._isSwitchingBlock) {
                this.cofWidget.classList.add('hidden');
            }
        } else {
            // Switch to edit
            // Close other editing blocks first
            this._isSwitchingBlock = true;
            Object.keys(this.sections).forEach(otherKey => {
                if (otherKey !== key) {
                    const otherSection = this.sections[otherKey];
                    if (otherSection && otherSection.editInput && !otherSection.editInput.classList.contains('hidden')) {
                        this.toggleBlockEdit(otherKey);
                    }
                }
            });
            this._isSwitchingBlock = false;

            // TRANSPOSE FOR DISPLAY: Show the chords relative to the Capo in the textarea
            if (this.instrumentMode === 'guitar' && this.capoValue !== 0) {
                section.editInput.value = this.transposeBlockText(section.editInput.value, -this.capoValue);
            }

            // Set the baseline value for this editing session
            section.initialEditValue = section.editInput.value;

            // Default to Circle of Fifths whenever the picker is freshly opened
            if (!this.cofWidget || this.cofWidget.classList.contains('hidden')) {
                this.cofViewMode = 'circle';
            }

            section.section.classList.add('editing');
            section.editInput.classList.remove('hidden');
            if (section.applyBtn) {
                section.applyBtn.classList.remove('hidden');
                section.applyBtn.textContent = 'Exit';
            }
            section.content.classList.add('hidden');
            if (this.cofViewMode === 'text') {
                section.editInput.focus();
            } else {
                section.editInput.blur();
            }
            this._lastActiveSection = key;
            this.cofSelectedBlock = key;

            // Automatically open/show Circle of Fifths widget in edit mode
            this.openCofWidget();
        }
    }

    renderChordBlock(key, text) {
        const section = this.sections[key];
        if (!section.content) return;

        this.setupChordBlockDropTarget(key);
        section.content.innerHTML = '';
        if (!text) return;

        // Match bracketed text, dividers, repeat markers, or anything else (chords)
        const items = text.match(/\[.*?\]|\||\d+x|[^\s|]+/g) || [];

        if (items.length === 0) {
            return;
        }

        if (this.getUseTextNotation()) {
            // Text mode
            const textSpan = document.createElement('span');
            textSpan.className = 'chord-text-notation';
            let displayText = items.map(item => {
                const trimmed = item.trim();
                if (trimmed === '|' || /^\d+x$/.test(trimmed) || /^\[.*\]$/.test(trimmed)) return trimmed;
                
                let c = trimmed;
                if (this.instrumentMode === 'guitar' && this.capoValue !== 0) {
                    c = this.chordParser.transpose(c, -this.capoValue);
                }
                if (this.simplifyChords) {
                    c = this.simplifyChord(c);
                }
                return c;
            }).join(' ');
            textSpan.textContent = displayText;
            section.content.appendChild(textSpan);
            return;
        }

        // Button mode
        items.forEach(item => {
            const trimmed = item.trim();
            if (!trimmed) return;

            // Check if it's a marker (| or 2x, etc.)
            if (trimmed === '|' || /^\d+x$/.test(trimmed)) {
                const marker = document.createElement('span');
                marker.className = 'chord-toolbar-inline-label';
                marker.textContent = trimmed;
                marker.dataset.rawToken = trimmed;
                // Add explicit style to ensure it's just grey text
                marker.style.setProperty('color', '#64748b', 'important');
                marker.style.setProperty('background', 'none', 'important');
                marker.style.setProperty('border', 'none', 'important');
                marker.style.setProperty('box-shadow', 'none', 'important');
                marker.style.display = 'inline-block';
                marker.style.margin = '0 4px';
                marker.style.fontSize = '1.4rem';
                marker.style.fontWeight = 'bold';
                section.content.appendChild(marker);
            } else if (/^\[.*\]$/.test(trimmed)) {
                const marker = document.createElement('span');
                marker.className = 'chord-toolbar-inline-text';
                marker.textContent = trimmed.substring(1, trimmed.length - 1); // Remove brackets
                marker.dataset.rawToken = trimmed;
                marker.style.setProperty('color', '#475569', 'important'); // Greyish text
                marker.style.setProperty('background', 'none', 'important');
                marker.style.setProperty('border', 'none', 'important');
                marker.style.setProperty('box-shadow', 'none', 'important');
                marker.style.display = 'inline-block';
                marker.style.margin = '0 6px';
                marker.style.fontSize = '0.9rem';
                marker.style.fontWeight = '600';
                marker.style.textTransform = 'uppercase';
                section.content.appendChild(marker);
            } else {
                // Defensive: what if item contains a divider? (Split it further)
                if (trimmed.includes('|')) {
                    const parts = trimmed.split(/(\|)/);
                    parts.forEach(part => {
                        const p = part.trim();
                        if (!p) return;
                        if (p === '|') {
                            const marker = document.createElement('span');
                            marker.className = 'chord-toolbar-inline-label';
                            marker.textContent = '|';
                            marker.dataset.rawToken = '|';
                            marker.style.setProperty('color', '#64748b', 'important');
                            marker.style.setProperty('background', 'none', 'important');
                            marker.style.display = 'inline-block';
                            marker.style.margin = '0 4px';
                            marker.style.fontSize = '1.4rem';
                            marker.style.fontWeight = 'bold';
                            section.content.appendChild(marker);
                        } else {
                            let cleanP = p;
                            if (this.instrumentMode === 'guitar' && this.capoValue !== 0) {
                                cleanP = this.chordParser.transpose(cleanP, -this.capoValue);
                            }
                            if (this.instrumentMode === 'guitar') {
                                cleanP = cleanP.split('/').map(part => {
                                    const lowPart = part.toLowerCase();
                                    if (lowPart.includes('sus') || lowPart.includes('add')) return part;
                                    return part.replace(/([23])$/, '');
                                }).join('/');
                            } else if (this.instrumentMode === 'ukulele') {
                                cleanP = cleanP.split('/').map(part => part.replace(/^([A-G][b#]?)[237]$/, '$1')).join('/');
                            }
                            if (this.simplifyChords) {
                                cleanP = this.simplifyChord(cleanP);
                            }
                            this.createChordButton(section, key, cleanP, p);
                        }
                    });
                } else {
                    let cleanChord = item.trim();

                    // Apply display-only Capo transposition if in Guitar mode
                    if (this.instrumentMode === 'guitar' && this.capoValue !== 0) {
                        cleanChord = this.chordParser.transpose(cleanChord, -this.capoValue);
                    }
                    if (this.instrumentMode === 'guitar') {
                        cleanChord = cleanChord.split('/').map(part => {
                            const lowPart = part.toLowerCase();
                            if (lowPart.includes('sus') || lowPart.includes('add')) return part;
                            return part.replace(/([23])$/, '');
                        }).join('/');
                    } else if (this.instrumentMode === 'ukulele') {
                        cleanChord = cleanChord.split('/').map(part => part.replace(/^([A-G][b#]?)[237]$/, '$1')).join('/');
                    }
                    if (this.simplifyChords) {
                        cleanChord = this.simplifyChord(cleanChord);
                    }
                    this.createChordButton(section, key, cleanChord, item.trim());
                }
            }
        });
    }

    /**
     * Toggles the visibility of the Timeline CTA Banner (Option D) dynamically
     * based on available screen space and empty song sections.
     */
    updateTimelineBannerVisibility(song) {
        if (!this.timelineBanner) return;

        // Viewport check: minimum width of 1025px and minimum height of 780px (desktop view)
        const isLargeViewport = window.innerWidth >= 1025 && window.innerHeight >= 780;
        
        // Content check: is there empty space (at least one of Block 3 or Block 4 is empty)
        const hasEmptyBlocks = !song.preChorus?.trim() || !song.bridge?.trim();

        // Notes check: if notes is also enabled, check if it's not too long
        const isNotesShort = !song.songNotes || song.songNotes.trim().length < 150;

        if (isLargeViewport && hasEmptyBlocks && isNotesShort) {
            this.timelineBanner.classList.remove('hidden');
        } else {
            this.timelineBanner.classList.add('hidden');
        }
    }

    /**
     * Transposes an entire block of text (chords and markers) by the given semitones.
     */
    transposeBlockText(text, semitones) {
        if (!text || semitones === 0) return text || '';
        
        // Match bracketed text, markers (| or 2x, etc.) or words (chords)
        const items = text.match(/\[.*?\]|\||\d+x|[^\s|]+/g) || [];
        return items.map(item => {
            const trimmed = item.trim();
            // Don't transpose musical markers or text blocks
            if (trimmed === '|' || /^\d+x$/.test(trimmed) || /^\[.*\]$/.test(trimmed)) return trimmed;
            
            return this.chordParser.transpose(trimmed, semitones);
        }).join(' ');
    }

    /**
     * Safety helper to get the original (non-transposed) chord text for a section,
     * regardless of whether the user is currently editing it in transposed mode.
     */
    getOriginalSectionValue(key) {
        const section = this.sections[key];
        if (!section || !section.editInput) return '';

        const isEditing = !section.editInput.classList.contains('hidden');
        let value = section.editInput.value || '';

        // If currently editing in Guitar mode with a Capo, the value in the textarea
        // is transposed for the user's convenience. We must transpose it BACK 
        // to original semitones for comparison/saving.
        if (isEditing && this.instrumentMode === 'guitar' && this.capoValue !== 0) {
            value = this.transposeBlockText(value, this.capoValue);
        }
        return value;
    }

    createChordButton(section, key, chordText, originalText = null) {
        const btn = document.createElement('button');
        btn.className = `chord-suggestion-btn chord-type-${key.toLowerCase()}`;
        btn.textContent = chordText;
        btn.dataset.rawToken = originalText || chordText;
        btn.dataset.sectionKey = key;
        btn.draggable = true;

        btn.addEventListener('dragstart', (e) => {
            this._draggedChord = { sourceKey: key, rawToken: btn.dataset.rawToken, element: btn };
            this._activeDropTarget = null;
            if (e.dataTransfer) {
                e.dataTransfer.effectAllowed = 'copyMove';
                e.dataTransfer.setData('text/plain', btn.dataset.rawToken);
            }
            // Defer dimming so the browser's drag ghost stays crisp
            requestAnimationFrame(() => {
                if (this._draggedChord && this._draggedChord.element === btn) {
                    btn.classList.add('dragging');
                }
            });
        });

        btn.addEventListener('dragend', () => {
            btn.classList.remove('dragging');
            this._draggedChord = null;
            this._activeDropTarget = null;
            this.clearChordDragIndicators();
        });

        btn.onclick = (e) => {
            e.stopPropagation();
            if (this.sharedAudioPlayer) {
                this.sharedAudioPlayer.initialize().then(() => {
                    const textToPlay = (originalText || chordText);
                    if (this.instrumentMode === 'ukulele') {
                        // Use dedicated ukulele sound profile
                        this.sharedAudioPlayer.setSound('ukulele');
                        const chord = this.chordParser.parseUkuleleChord(textToPlay, window.UkuleleChordDatabase);
                        if (chord && chord.notes) {
                            this.sharedAudioPlayer.playChord(chord.notes, 2.0, 0.4, 0.03, true);
                        }
                    } else {
                        // Use piano-style sound and triad for both piano and guitar modes
                        this.sharedAudioPlayer.setSound('piano');
                        const chord = this.chordParser.parse(textToPlay);
                        if (chord && chord.notes) {
                            this.sharedAudioPlayer.playChord(chord.notes, 2.0);
                        }
                    }
                });
            }
        };
        section.content.appendChild(btn);
    }

    clearChordDragIndicators() {
        document.querySelectorAll('.drag-over-before, .drag-over-after, .chord-block-drop-target').forEach(el => {
            el.classList.remove('drag-over-before', 'drag-over-after', 'chord-block-drop-target');
        });
    }

    /**
     * Computes the exact insertion slot inside a wrapped flex container of chord pills
     * based on pointer position — works over pills, gaps between pills, and multi-row blocks.
     */
    getChordInsertionTarget(container, clientX, clientY, sourceKey, targetKey, draggedEl) {
        const pills = Array.from(container.querySelectorAll('.chord-suggestion-btn'));
        if (pills.length === 0) {
            return { insertBeforeEl: null, indicatorEl: null, position: null, isNoOp: false };
        }

        // Group pills into visual rows by vertical overlap
        const rows = [];
        for (const el of pills) {
            const rect = el.getBoundingClientRect();
            const centerY = rect.top + rect.height / 2;
            let row = rows.find(r => Math.abs(r.centerY - centerY) < Math.max(rect.height, r.height) * 0.6);
            if (!row) {
                row = { items: [], centerY, top: rect.top, bottom: rect.bottom, height: rect.height };
                rows.push(row);
            }
            row.items.push({ el, rect });
            row.top = Math.min(row.top, rect.top);
            row.bottom = Math.max(row.bottom, rect.bottom);
            row.centerY = (row.top + row.bottom) / 2;
        }

        // Pick the row containing clientY, or the closest row vertically
        let activeRow = rows.find(r => clientY >= r.top - 6 && clientY <= r.bottom + 6);
        if (!activeRow) {
            activeRow = rows.reduce((best, r) =>
                Math.abs(r.centerY - clientY) < Math.abs(best.centerY - clientY) ? r : best
            , rows[0]);
        }

        activeRow.items.sort((a, b) => a.rect.left - b.rect.left);

        let insertBeforeEl = null;
        let indicatorEl = null;
        let position = 'after';

        const beforeItem = activeRow.items.find(item => clientX < item.rect.left + item.rect.width / 2);
        if (beforeItem) {
            insertBeforeEl = beforeItem.el;
            indicatorEl = beforeItem.el;
            position = 'before';
        } else {
            const lastItem = activeRow.items[activeRow.items.length - 1];
            insertBeforeEl = lastItem.el.nextElementSibling || null;
            indicatorEl = lastItem.el;
            position = 'after';
        }

        // Suppress indicator if dropping here wouldn't change order
        const isNoOp = sourceKey === targetKey && draggedEl && (
            insertBeforeEl === draggedEl ||
            insertBeforeEl === draggedEl.nextElementSibling
        );

        return { insertBeforeEl, indicatorEl, position, isNoOp };
    }

    setupChordBlockDropTarget(key) {
        const section = this.sections[key];
        if (!section || !section.content || section.content.dataset.dropInitialized === 'true') return;
        section.content.dataset.dropInitialized = 'true';

        const dropZone = section.section || section.content;
        dropZone.addEventListener('dragover', (e) => {
            if (!this._draggedChord) return;
            e.preventDefault();
            const { sourceKey, element } = this._draggedChord;
            if (e.dataTransfer) {
                e.dataTransfer.dropEffect = sourceKey === key ? 'move' : 'copy';
            }

            const target = this.getChordInsertionTarget(section.content, e.clientX, e.clientY, sourceKey, key, element);
            this._activeDropTarget = { targetKey: key, insertBeforeEl: target.insertBeforeEl, isNoOp: target.isNoOp };

            this.clearChordDragIndicators();
            if (sourceKey !== key || !target.indicatorEl) {
                section.content.classList.add('chord-block-drop-target');
            }
            if (target.indicatorEl && !target.isNoOp) {
                target.indicatorEl.classList.add(target.position === 'before' ? 'drag-over-before' : 'drag-over-after');
            }
        });

        dropZone.addEventListener('dragleave', (e) => {
            if (!dropZone.contains(e.relatedTarget)) {
                section.content.classList.remove('chord-block-drop-target');
                section.content.querySelectorAll('.drag-over-before, .drag-over-after').forEach(el => {
                    el.classList.remove('drag-over-before', 'drag-over-after');
                });
            }
        });

        dropZone.addEventListener('drop', (e) => {
            if (!this._draggedChord) return;
            e.preventDefault();
            e.stopPropagation();
            const { sourceKey, rawToken, element } = this._draggedChord;
            const target = this.getChordInsertionTarget(section.content, e.clientX, e.clientY, sourceKey, key, element);
            this.clearChordDragIndicators();
            this._activeDropTarget = null;
            if (target.isNoOp) return;
            this.handleChordDrop(sourceKey, rawToken, element, key, target.insertBeforeEl);
        });
    }

    handleChordDrop(sourceKey, rawToken, draggedEl, targetKey, insertBeforeEl) {
        const targetSection = this.sections[targetKey];
        if (!targetSection || !targetSection.content || !targetSection.editInput) return;

        if (sourceKey === targetKey) {
            // Reorder (move) within the same chord block
            if (!draggedEl || draggedEl === insertBeforeEl) return;
            if (insertBeforeEl) {
                targetSection.content.insertBefore(draggedEl, insertBeforeEl);
            } else {
                targetSection.content.appendChild(draggedEl);
            }
            const updatedText = Array.from(targetSection.content.children)
                .map(el => el.dataset.rawToken)
                .filter(Boolean)
                .join(' ');
            targetSection.editInput.value = updatedText;
            this.checkForChanges();
        } else {
            // Copy to another chord block (leave source block unchanged)
            const tokens = Array.from(targetSection.content.children)
                .map(el => el.dataset.rawToken)
                .filter(Boolean);
            if (insertBeforeEl) {
                const children = Array.from(targetSection.content.children);
                const insertIdx = children.indexOf(insertBeforeEl);
                if (insertIdx >= 0) {
                    tokens.splice(insertIdx, 0, rawToken);
                } else {
                    tokens.push(rawToken);
                }
            } else {
                tokens.push(rawToken);
            }
            const updatedText = tokens.join(' ');
            targetSection.editInput.value = updatedText;
            this.renderChordBlock(targetKey, updatedText);
            this.checkForChanges();
        }
    }

    formatBlockTextForOverlay(rawText) {
        if (!rawText || this.instrumentMode !== 'guitar' || this.capoValue === 0) return rawText || '';
        
        // Match bracketed text, dividers, repeat markers, or chords
        const items = rawText.match(/\[.*?\]|\||\d+x|[^\s|]+/g) || [];
        return items.map(item => {
            const trimmed = item.trim();
            if (trimmed === '|' || /^\d+x$/.test(trimmed) || /^\[.*\]$/.test(trimmed)) return trimmed;
            
            // Transpose for Capo: e.g. G with Capo 2 -> F
            return this.chordParser.transpose(trimmed, -this.capoValue);
        }).join(' ');
    }

    showUkuleleChords(sectionKey = 'verse') {
        if (!this.ukuleleChordOverlay) return;

        const blocks = [
            { name: (this.sections.verse.title.textContent || 'Block 1').replace(/\s*\([^)]*\)\s*$/, ''), text: this.formatBlockTextForOverlay(this.sections.verse.editInput.value || '') },
            { name: (this.sections.chorus.title.textContent || 'Block 2').replace(/\s*\([^)]*\)\s*$/, ''), text: this.formatBlockTextForOverlay(this.sections.chorus.editInput.value || '') },
            { name: (this.sections.preChorus.title.textContent || 'Block 3').replace(/\s*\([^)]*\)\s*$/, ''), text: this.formatBlockTextForOverlay(this.sections.preChorus.editInput.value || '') },
            { name: (this.sections.bridge.title.textContent || 'Block 4').replace(/\s*\([^)]*\)\s*$/, ''), text: this.formatBlockTextForOverlay(this.sections.bridge.editInput.value || '') }
        ];

        const sectionKeyToIdx = { 'verse': 0, 'chorus': 1, 'preChorus': 2, 'bridge': 3 };

        this.ukuleleChordOverlay.show(blocks, 0);
    }

    showGuitarChords(sectionKey = 'verse') {
        if (!this.guitarChordOverlay) return;

        const blocks = [
            { name: (this.sections.verse.title.textContent || 'Block 1').replace(/\s*\([^)]*\)\s*$/, ''), text: this.formatBlockTextForOverlay(this.sections.verse.editInput.value || '') },
            { name: (this.sections.chorus.title.textContent || 'Block 2').replace(/\s*\([^)]*\)\s*$/, ''), text: this.formatBlockTextForOverlay(this.sections.chorus.editInput.value || '') },
            { name: (this.sections.preChorus.title.textContent || 'Block 3').replace(/\s*\([^)]*\)\s*$/, ''), text: this.formatBlockTextForOverlay(this.sections.preChorus.editInput.value || '') },
            { name: (this.sections.bridge.title.textContent || 'Block 4').replace(/\s*\([^)]*\)\s*$/, ''), text: this.formatBlockTextForOverlay(this.sections.bridge.editInput.value || '') }
        ];

        const sectionKeyToIdx = { 'verse': 0, 'chorus': 1, 'preChorus': 2, 'bridge': 3 };

        this.guitarChordOverlay.show(blocks, 0);
    }

    setupDynamicButtons() {
        // Placeholder kept for compatibility
    }

    getSongKey() {
        if (!this.currentSongId) return '';

        // Prioritize currently edited UI value if available
        if (this.keyDisplay && this.keyDisplay.textContent.trim()) {
            return this.keyDisplay.textContent.trim();
        }

        const song = this.songManager.getSongById(this.currentSongId);
        if (!song) return '';
        let songKey = song.key || '';
        if (!songKey.trim() && this.keyDetector) {
            songKey = this.keyDetector.detectFromSong(song) || '';
        }
        return songKey;
    }

    setupEditableFields() {
        // Setup artist and title
        if (this.artistElement) {
            this.artistElement.addEventListener('click', (e) => {
                e.stopPropagation();
                this.enterEditMode(this.artistElement);
            });
            this.artistElement.addEventListener('blur', (e) => {
                // Don't blur if we're moving to next field with Tab
                if (e.relatedTarget && e.relatedTarget.hasAttribute('contenteditable') && e.relatedTarget.getAttribute('contenteditable') === 'true') {
                    return;
                }

                this.artistElement.setAttribute('contenteditable', 'false');
                this.artistElement.classList.remove('editing');

                // Update placeholder state
                const artistText = this.artistElement.textContent || '';
                if (!artistText.trim()) {
                    this.artistElement.classList.add('empty-field');
                    this.artistElement.dataset.placeholder = 'Artist';
                    this.artistElement.textContent = ''; // Clear any whitespace
                } else {
                    this.artistElement.classList.remove('empty-field');
                    this.artistElement.removeAttribute('data-placeholder');
                }

                this.checkForChanges();
            });
            this.artistElement.addEventListener('input', () => {
                // Remove placeholder when user starts typing
                if (this.artistElement.classList.contains('empty-field')) {
                    this.artistElement.classList.remove('empty-field');
                    this.artistElement.removeAttribute('data-placeholder');
                }
                this.checkForChanges();
            });
            this.artistElement.addEventListener('keydown', (e) => {
                if (e.key === 'Tab' && !e.shiftKey) {
                    e.preventDefault();
                    this.moveToNextField(this.artistElement);
                }
            });
        }
        if (this.titleElement) {
            this.titleElement.addEventListener('click', (e) => {
                e.stopPropagation();
                // When entering edit mode, show only title without key
                const originalTitle = this.titleElement.dataset.originalTitle || this.titleElement.textContent.replace(/\s*\([^)]*\)\s*$/, '');
                this.titleElement.textContent = originalTitle;
                this.titleElement.dataset.originalTitle = originalTitle;
                this.enterEditMode(this.titleElement);
            });
            this.titleElement.addEventListener('blur', (e) => {
                // Don't blur if we're moving to next field with Tab
                if (e.relatedTarget && e.relatedTarget.hasAttribute('contenteditable') && e.relatedTarget.getAttribute('contenteditable') === 'true') {
                    return;
                }

                this.titleElement.setAttribute('contenteditable', 'false');
                this.titleElement.classList.remove('editing');

                // Update placeholder state
                const titleText = this.titleElement.textContent || '';
                // Store the edited title
                this.titleElement.dataset.originalTitle = titleText;

                // Get key from current song to display with title
                if (this.currentSongId) {
                    const song = this.songManager.getSongById(this.currentSongId);
                    const keyText = song ? (song.key || '') : '';
                    let displayText = titleText;
                    if (keyText.trim()) {
                        displayText = `${titleText} (${keyText})`;
                    }
                    this.titleElement.textContent = displayText;
                } else {
                    this.titleElement.textContent = titleText;
                }

                if (!titleText.trim()) {
                    this.titleElement.classList.add('empty-field');
                    this.titleElement.dataset.placeholder = 'Song Title';
                    this.titleElement.textContent = ''; // Clear any whitespace
                } else {
                    this.titleElement.classList.remove('empty-field');
                    this.titleElement.removeAttribute('data-placeholder');
                }

                this.checkForChanges();
                // Remove chord button if exists (shouldn't be there for title, but just in case)
                const chordBtn = this.titleElement.parentElement?.querySelector('.chord-modal-btn-detail');
                if (chordBtn) {
                    chordBtn.remove();
                }
            });
            this.titleElement.addEventListener('input', () => {
                // Remove placeholder when user starts typing
                if (this.titleElement.classList.contains('empty-field')) {
                    this.titleElement.classList.remove('empty-field');
                    this.titleElement.removeAttribute('data-placeholder');
                }
                this.checkForChanges();
            });
            this.titleElement.addEventListener('keydown', (e) => {
                if (e.key === 'Tab' && !e.shiftKey) {
                    e.preventDefault();
                    this.moveToNextField(this.titleElement);
                }
            });
        }

        // Setup section fields - Chord sections now use the Edit button instead of direct click-to-edit
        Object.values(this.sections).forEach(section => {
            // Content editing is now handled via setupChordBlocks() and toggleBlockEdit()
            /*
            if (section.content) {
                section.content.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.enterEditMode(section.content);
                });
                // ... other listeners ...
            }
            */

            if (section.cue) {
                section.cue.addEventListener('input', () => this.checkForChanges());
                section.cue.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter') {
                        e.preventDefault();
                        section.cue.blur();
                        this.saveChanges();
                    }
                });
            }
        });

        // Setup key field
        if (this.keyDisplay) {
            const keyBadge = this.keyDisplay.closest('.song-detail-key-badge');
            const targetKeyEl = keyBadge || this.keyDisplay;

            targetKeyEl.addEventListener('click', (e) => {
                e.stopPropagation();
                this.enterEditMode(this.keyDisplay);
            });

            targetKeyEl.addEventListener('dblclick', (e) => {
                e.stopPropagation();
                e.preventDefault();
                if (document.activeElement === this.keyDisplay) {
                    this.keyDisplay.blur();
                }
                try {
                    window.getSelection()?.removeAllRanges();
                } catch (_) {}
                const currentKey = (this.keyDisplay ? this.keyDisplay.textContent.trim() : '') || (this.originalSongData ? this.originalSongData.key : '');
                this.openCofWidget(currentKey);
            });
            this.keyDisplay.addEventListener('blur', (e) => {
                // Don't blur if we're moving to next field with Tab
                if (e.relatedTarget && e.relatedTarget.hasAttribute('contenteditable') && e.relatedTarget.getAttribute('contenteditable') === 'true') {
                    return;
                }

                this.keyDisplay.setAttribute('contenteditable', 'false');
                this.keyDisplay.classList.remove('editing');
                this.checkForChanges();
            });
            this.keyDisplay.addEventListener('input', () => {
                // Limit to max 3 characters
                let cleanVal = this.keyDisplay.textContent.slice(0, 3);
                if (this.keyDisplay.textContent !== cleanVal) {
                    this.keyDisplay.textContent = cleanVal;
                    // Move cursor to end of text
                    try {
                        const range = document.createRange();
                        range.selectNodeContents(this.keyDisplay);
                        range.collapse(false);
                        const selection = window.getSelection();
                        selection.removeAllRanges();
                        selection.addRange(range);
                    } catch (err) {
                        console.warn('Failed to restore selection range:', err);
                    }
                }
                this.checkForChanges();
            });
            this.keyDisplay.addEventListener('keydown', (e) => {
                if (e.key === 'Tab' && !e.shiftKey) {
                    e.preventDefault();
                    this.moveToNextField(this.keyDisplay);
                    return;
                }
                if (e.key === 'Enter') {
                    e.preventDefault();
                    this.keyDisplay.blur();
                    return;
                }

                // Allow standard control keys and shortcuts
                const isControlKey = ['Backspace', 'Delete', 'Tab', 'Escape', 'Enter', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key);
                const isShortcut = (e.ctrlKey || e.metaKey) && ['a', 'c', 'v', 'x'].includes(e.key.toLowerCase());

                if (isControlKey || isShortcut) {
                    return;
                }

                // Check text length limit (max 3 characters)
                const selection = window.getSelection();
                const selectedText = selection ? selection.toString() : '';
                const currentText = this.keyDisplay.textContent || '';
                
                // If already at 3 characters and nothing is selected to be overwritten, block the keypress
                if (currentText.length >= 3 && !selectedText) {
                    e.preventDefault();
                }
            });
            // Handle paste events to immediately enforce 3-character limit
            this.keyDisplay.addEventListener('paste', (e) => {
                e.preventDefault();
                const pastedText = (e.clipboardData || window.clipboardData).getData('text');
                const cleanText = pastedText.slice(0, 3);
                
                const selection = window.getSelection();
                if (!selection.rangeCount) return;
                selection.deleteFromDocument();
                
                const textNode = document.createTextNode(cleanText);
                selection.getRangeAt(0).insertNode(textNode);
                selection.collapseToEnd();
                
                // Trigger input event manually to validate and update state
                const inputEvent = new Event('input', { bubbles: true, cancelable: true });
                this.keyDisplay.dispatchEvent(inputEvent);
            });
        }

        // Setup BPM field
        if (this.bpmDisplay) {
            const bpmBadge = this.bpmDisplay.closest('.song-detail-bpm-badge');
            (bpmBadge || this.bpmDisplay).addEventListener('click', (e) => {
                e.stopPropagation();
                this.enterEditMode(this.bpmDisplay);
            });
            this.bpmDisplay.addEventListener('blur', (e) => {
                // Don't blur if we're moving to next field with Tab
                if (e.relatedTarget && e.relatedTarget.hasAttribute('contenteditable') && e.relatedTarget.getAttribute('contenteditable') === 'true') {
                    return;
                }

                this.bpmDisplay.setAttribute('contenteditable', 'false');
                this.bpmDisplay.classList.remove('editing');
                this.checkForChanges();
            });
            this.bpmDisplay.addEventListener('input', () => {
                // Limit to max 3 digits, numeric only
                let cleanVal = this.bpmDisplay.textContent.replace(/\D/g, '').slice(0, 3);
                if (this.bpmDisplay.textContent !== cleanVal) {
                    this.bpmDisplay.textContent = cleanVal;
                    // Move cursor to end of text
                    try {
                        const range = document.createRange();
                        range.selectNodeContents(this.bpmDisplay);
                        range.collapse(false);
                        const selection = window.getSelection();
                        selection.removeAllRanges();
                        selection.addRange(range);
                    } catch (err) {
                        console.warn('Failed to restore selection range:', err);
                    }
                }
                this.checkForChanges();
            });
            this.bpmDisplay.addEventListener('keydown', (e) => {
                if (e.key === 'Tab' && !e.shiftKey) {
                    e.preventDefault();
                    this.moveToNextField(this.bpmDisplay);
                    return;
                }
                if (e.key === 'Enter') {
                    e.preventDefault();
                    this.bpmDisplay.blur();
                    return;
                }

                // Allow standard control keys and shortcuts
                const isControlKey = ['Backspace', 'Delete', 'Tab', 'Escape', 'Enter', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key);
                const isShortcut = (e.ctrlKey || e.metaKey) && ['a', 'c', 'v', 'x'].includes(e.key.toLowerCase());

                if (isControlKey || isShortcut) {
                    return;
                }

                // Block non-digit keys
                if (!/^\d$/.test(e.key)) {
                    e.preventDefault();
                    return;
                }

                // Check text length limit (max 3 digits)
                const selection = window.getSelection();
                const selectedText = selection ? selection.toString() : '';
                const currentText = this.bpmDisplay.textContent || '';
                
                // If already at 3 digits and nothing is selected to be overwritten, block the keypress
                if (currentText.length >= 3 && !selectedText) {
                    e.preventDefault();
                }
            });
            // Handle paste events to immediately strip non-digits and enforce 3-character limit
            this.bpmDisplay.addEventListener('paste', (e) => {
                e.preventDefault();
                const pastedText = (e.clipboardData || window.clipboardData).getData('text');
                const cleanText = pastedText.replace(/\D/g, '').slice(0, 3);
                
                const selection = window.getSelection();
                if (!selection.rangeCount) return;
                selection.deleteFromDocument();
                
                const textNode = document.createTextNode(cleanText);
                selection.getRangeAt(0).insertNode(textNode);
                selection.collapseToEnd();
                
                // Trigger input event manually to validate and update state
                const inputEvent = new Event('input', { bubbles: true, cancelable: true });
                this.bpmDisplay.dispatchEvent(inputEvent);
            });
        }
    }

    moveToNextField(currentElement) {
        // Define field order: artist -> title -> verse -> chorus -> preChorus -> bridge
        const fieldOrder = ['artist', 'title', 'verse', 'chorus', 'preChorus', 'bridge', 'key', 'tempo'];
        const currentField = currentElement.dataset.field;
        const currentIndex = fieldOrder.indexOf(currentField);

        if (currentIndex === -1 || currentIndex >= fieldOrder.length - 1) {
            // Last field or unknown field - just exit edit mode
            currentElement.setAttribute('contenteditable', 'false');
            currentElement.classList.remove('editing');
            return;
        }

        // Save current field content
        const currentValue = currentElement.textContent.trim();
        currentElement.setAttribute('contenteditable', 'false');
        currentElement.classList.remove('editing');

        // Update placeholder for current field if empty
        if (!currentValue && (currentField === 'artist' || currentField === 'title')) {
            if (currentField === 'artist') {
                currentElement.classList.add('empty-field');
                currentElement.dataset.placeholder = 'Artist';
                currentElement.textContent = '';
            } else if (currentField === 'title') {
                currentElement.classList.add('empty-field');
                currentElement.dataset.placeholder = 'Song Title';
                currentElement.textContent = '';
            }
        }

        // Check for changes on current field
        this.checkForChanges();

        // Find next field
        const nextField = fieldOrder[currentIndex + 1];
        let nextElement = null;

        if (nextField === 'artist') {
            nextElement = this.artistElement;
        } else if (nextField === 'title') {
            nextElement = this.titleElement;
        } else if (nextField === 'key') {
            nextElement = this.keyDisplay;
        } else if (nextField === 'tempo') {
            nextElement = this.bpmDisplay;
        } else {
            // Section field
            const section = this.sections[nextField];
            nextElement = section?.content;
        }

        if (nextElement) {
            // Small delay to ensure previous field is saved
            setTimeout(() => {
                this.enterEditMode(nextElement);
            }, 50);
        }
    }

    enterEditMode(element) {
        if (!element) {
            return;
        }

        // If already in edit mode, do nothing
        if (element.getAttribute('contenteditable') === 'true') {
            return;
        }

        // Exit other edit modes
        document.querySelectorAll('.editable-field[contenteditable="true"]').forEach(el => {
            el.setAttribute('contenteditable', 'false');
            el.classList.remove('editing');
            // Remove chord button if exists
            const chordBtn = el.parentElement?.querySelector('.chord-modal-btn-detail');
            if (chordBtn) {
                chordBtn.remove();
            }
        });

        if (!this.currentSongId) return;
        
        const song = this.songManager.getSongById(this.currentSongId);
        if (song && song.isPublic) {
            if (!this.songManager.canEditPublicSong(song)) {
                this.showInfoModal('Access Denied', 'Editing this public song is restricted to the original submitter or an admin.');
                return;
            }
        }

        // Remove placeholder when entering edit mode
        if (element.classList.contains('empty-field')) {
            element.classList.remove('empty-field');
            element.removeAttribute('data-placeholder');
            // Clear text content so placeholder doesn't interfere
            if (!element.textContent.trim()) {
                element.textContent = '';
            }
        }

        // Enable editing
        element.setAttribute('contenteditable', 'true');
        element.setAttribute('spellcheck', 'false');
        element.setAttribute('autocorrect', 'off');
        element.setAttribute('autocapitalize', 'none');
        element.classList.add('editing');

        // Add chord button for chord fields (verse, preChorus, chorus, bridge)
        try {
            const fieldName = element.dataset.field;
            const chordFields = ['verse', 'preChorus', 'chorus', 'bridge'];
            if (chordFields.includes(fieldName) && this.chordModal) {
                this.addChordButton(element, fieldName);
            }
        } catch (error) {
            console.warn('Error adding chord button, continuing with edit mode:', error);
            // Don't prevent editing if button addition fails
        }

        // Focus and select text
        // Use longer timeout for iPad/iOS to ensure keyboard appears
        const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
        const timeout = isIOS ? 300 : 50;

        setTimeout(() => {
            try {
                element.focus();

                // For iPad/iOS: trigger a click event to ensure keyboard appears
                // This is necessary because iOS requires user interaction to show keyboard
                if (isIOS) {
                    // Simulate a click event to trigger keyboard on iOS/iPad
                    const clickEvent = new MouseEvent('click', {
                        bubbles: true,
                        cancelable: true,
                        view: window
                    });
                    element.dispatchEvent(clickEvent);

                    // Try focus again after click event
                    setTimeout(() => {
                        element.focus();
                    }, 50);
                }

                // Select all text if it's a single line field (artist, title)
                // Also handle placeholder text
                if (element === this.artistElement || element === this.titleElement || element === this.keyDisplay || element === this.bpmDisplay) {
                    // If element is empty, don't select anything (just focus for editing)
                    if (element.textContent.trim() === '') {
                        // Just focus, cursor will be at start
                        // For iOS: place cursor at start explicitly
                        const range = document.createRange();
                        range.setStart(element, 0);
                        range.setEnd(element, 0);
                        const selection = window.getSelection();
                        selection.removeAllRanges();
                        selection.addRange(range);
                    } else {
                        const range = document.createRange();
                        range.selectNodeContents(element);
                        const selection = window.getSelection();
                        selection.removeAllRanges();
                        selection.addRange(range);
                    }
                } else {
                    // For multi-line fields, place cursor at end
                    const range = document.createRange();
                    range.selectNodeContents(element);
                    range.collapse(false);
                    const selection = window.getSelection();
                    selection.removeAllRanges();
                    selection.addRange(range);
                }
            } catch (error) {
                console.warn('Error focusing element:', error);
            }
        }, timeout);
    }

    addChordButton(element, fieldName) {
        // Remove existing dynamic tool buttons if any
        const section = element.closest('.song-chord-section');
        if (section) {
            const existingDynamic = section.querySelector('.bar-divider-btn-dynamic');
            if (existingDynamic) existingDynamic.remove();

            const existingBtn = section.querySelector('.chord-modal-btn-detail');
            if (existingBtn) existingBtn.remove();
        }

        // Create tool buttons container if not exists or use section header
        const sectionHeader = section?.querySelector('.chord-section-title');
        if (!sectionHeader) return;

        // Wrap title text in a span if not already wrapped
        if (!sectionHeader.querySelector('.chord-section-title-text')) {
            const titleText = sectionHeader.textContent || sectionHeader.innerText || '';
            const titleSpan = document.createElement('span');
            titleSpan.className = 'chord-section-title-text';
            titleSpan.textContent = titleText;
            sectionHeader.textContent = '';
            sectionHeader.appendChild(titleSpan);
        }

        // Create chord button (🎵)
        const chordBtn = document.createElement('button');
        chordBtn.type = 'button';
        chordBtn.className = 'chord-modal-btn-detail';
        chordBtn.innerHTML = '🎵';
        chordBtn.title = 'Add chords';
        chordBtn.style.marginLeft = '5px';
        chordBtn.style.cursor = 'pointer';
        chordBtn.style.border = 'none';
        chordBtn.style.background = 'none';
        chordBtn.style.fontSize = '1.2em';
        chordBtn.style.verticalAlign = 'middle';

        chordBtn.addEventListener('mousedown', (e) => {
            e.stopPropagation();
            e.preventDefault();
        });

        chordBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            e.preventDefault();
            if (element.getAttribute('contenteditable') !== 'true') {
                element.setAttribute('contenteditable', 'true');
                element.classList.add('editing');
            }
            setTimeout(() => {
                if (this.chordModal) {
                    this.chordModal.show(element, fieldName, () => {
                        this.checkForChanges();
                    });
                }
            }, 0);
        });

        sectionHeader.appendChild(chordBtn);
    }

    checkForChanges() {
        if (!this.currentSongId) return;

        const song = this.songManager.getSongById(this.currentSongId);
        if (!song) return;

        // Ensure originalSongData is set (should be set in show(), but fallback for safety)
        if (!this.originalSongData) {
            this.originalSongData = {
                artist: song.artist || '',
                title: song.title || '',
                verse: song.verse || '',
                verseTitle: song.verseTitle !== undefined ? song.verseTitle : 'Block 1',
                verseCue: song.verseCue || '',
                preChorus: song.preChorus || '',
                preChorusTitle: song.preChorusTitle !== undefined ? song.preChorusTitle : 'Block 3',
                preChorusCue: song.preChorusCue || '',
                chorus: song.chorus || '',
                chorusTitle: song.chorusTitle !== undefined ? song.chorusTitle : 'Block 2',
                chorusCue: song.chorusCue || '',
                bridge: song.bridge || '',
                bridgeTitle: song.bridgeTitle !== undefined ? song.bridgeTitle : 'Block 4',
                bridgeCue: song.bridgeCue || '',
                key: song.key || '',
                tempo: song.tempo || (song.chordData ? song.chordData.tempo : '') || '',
                fullLyrics: song.fullLyrics || song.lyrics || '',
                patchDetails: song.patchDetails || '',
                practiceCount: song.practiceCount || '',
                lyricOffset: song.lyricOffset || 0,
                performAbility: song.performAbility || 0,
                songNotes: song.songNotes || '',
                capo: song.capo || 0,
                isPublic: song.isPublic || false,
                year: song.year || ''
            };
        }

        // Check current values - use textContent directly (not trimmed) to detect all changes including spaces
        // For title, use originalTitle from dataset (without key) or extract from textContent
        const titleText = this.titleElement ? (this.titleElement.dataset.originalTitle || this.titleElement.textContent.replace(/\s*\([^)]*\)\s*$/, '')) : (this.originalSongData ? this.originalSongData.title : '');
        const currentData = {
            artist: this.artistElement ? this.artistElement.textContent : (this.originalSongData ? this.originalSongData.artist : ''),
            title: titleText,
            verse: this.sections.verse?.editInput ? this.getOriginalSectionValue('verse') : (this.originalSongData ? this.originalSongData.verse : ''),
            verseTitle: this.sections.verse?.title ? this.sections.verse.title.textContent : (this.originalSongData ? this.originalSongData.verseTitle : 'Block 1'),
            verseCue: this.sections.verse?.cue ? this.sections.verse.cue.value : (this.originalSongData ? this.originalSongData.verseCue : ''),
            preChorus: this.sections.preChorus?.editInput ? this.getOriginalSectionValue('preChorus') : (this.originalSongData ? this.originalSongData.preChorus : ''),
            preChorusTitle: this.sections.preChorus?.title ? this.sections.preChorus.title.textContent : (this.originalSongData ? this.originalSongData.preChorusTitle : 'Block 3'),
            preChorusCue: this.sections.preChorus?.cue ? this.sections.preChorus.cue.value : (this.originalSongData ? this.originalSongData.preChorusCue : ''),
            chorus: this.sections.chorus?.editInput ? this.getOriginalSectionValue('chorus') : (this.originalSongData ? this.originalSongData.chorus : ''),
            chorusTitle: this.sections.chorus?.title ? this.sections.chorus.title.textContent : (this.originalSongData ? this.originalSongData.chorusTitle : 'Block 2'),
            chorusCue: this.sections.chorus?.cue ? this.sections.chorus.cue.value : (this.originalSongData ? this.originalSongData.chorusCue : ''),
            bridge: this.sections.bridge?.editInput ? this.getOriginalSectionValue('bridge') : (this.originalSongData ? this.originalSongData.bridge : ''),
            bridgeTitle: this.sections.bridge?.title ? this.sections.bridge.title.textContent : (this.originalSongData ? this.originalSongData.bridgeTitle : 'Block 4'),
            bridgeCue: this.sections.bridge?.cue ? this.sections.bridge.cue.value : (this.originalSongData ? this.originalSongData.bridgeCue : ''),
            key: this.keyDisplay ? this.keyDisplay.textContent : (this.originalSongData ? this.originalSongData.key : ''),
            tempo: this.bpmDisplay ? this.bpmDisplay.textContent : (this.originalSongData ? this.originalSongData.tempo : ''),
            fullLyrics: this.fullLyricsInput ? this.fullLyricsInput.value : (this.originalSongData ? this.originalSongData.fullLyrics : ''),
            patchDetails: this.patchDetailsInput ? this.patchDetailsInput.value : (this.originalSongData ? this.originalSongData.patchDetails : ''),
            practiceCount: this.practiceCountInput ? this.practiceCountInput.value : (this.originalSongData ? this.originalSongData.practiceCount : ''),
            lyricOffset: this.lyricOffsetInput ? parseFloat(this.lyricOffsetInput.value) || 0 : (this.originalSongData ? this.originalSongData.lyricOffset : 0),
            performAbility: this.currentAbilityValue !== undefined ? this.currentAbilityValue : (this.originalSongData ? this.originalSongData.performAbility : 0),
            songNotes: this.notesInput ? this.notesInput.value : (this.originalSongData ? this.originalSongData.songNotes : ''),
            capo: this.capoValue !== undefined ? this.capoValue : (this.originalSongData ? this.originalSongData.capo : 0),
            isPublic: this.originalSongData ? this.originalSongData.isPublic : false,
            year: this.songYearInput ? this.songYearInput.value : (this.originalSongData ? this.originalSongData.year : '')
        };

        // Compare with original - normalize whitespace for comparison (trim each value)
        // This way we detect any change, including spaces, but ignore leading/trailing whitespace differences
        const normalizeData = (data) => ({
            artist: (data.artist || '').trim(),
            title: (data.title || '').trim(),
            verse: (data.verse || '').trim(),
            verseTitle: (data.verseTitle || '').trim(),
            verseCue: (data.verseCue || '').trim(),
            preChorus: (data.preChorus || '').trim(),
            preChorusTitle: (data.preChorusTitle || '').trim(),
            preChorusCue: (data.preChorusCue || '').trim(),
            chorus: (data.chorus || '').trim(),
            chorusTitle: (data.chorusTitle || '').trim(),
            chorusCue: (data.chorusCue || '').trim(),
            bridge: (data.bridge || '').trim(),
            bridgeTitle: (data.bridgeTitle || '').trim(),
            bridgeCue: (data.bridgeCue || '').trim(),
            key: (data.key || '').trim(),
            tempo: (data.tempo !== undefined && data.tempo !== null && String(data.tempo).trim() !== '' && !isNaN(Number(data.tempo))) ? String(Math.round(Number(data.tempo))) : '',
            fullLyrics: (data.fullLyrics || '').trim(),
            patchDetails: (data.patchDetails || '').trim(),
            practiceCount: (data.practiceCount || '').trim(),
            lyricOffset: parseFloat(data.lyricOffset) || 0,
            performAbility: parseInt(data.performAbility) || 0,
            songNotes: (data.songNotes || '').trim(),
            capo: parseInt(data.capo) || 0,
            isPublic: !!data.isPublic,
            year: (data.year || '').trim()
        });

        const normalizedCurrent = normalizeData(currentData);
        const normalizedOriginal = normalizeData(this.originalSongData);

        // Compare normalized data
        this.hasUnsavedChanges = JSON.stringify(normalizedCurrent) !== JSON.stringify(normalizedOriginal);

        // Show/hide save button
        if (this.saveBtn) {
            if (this.hasUnsavedChanges) {
                this.saveBtn.classList.remove('hidden');
            } else {
                this.saveBtn.classList.add('hidden');
            }
        }

        // Update Apply/Exit button labels on each chord block section
        Object.keys(this.sections).forEach(key => {
            const section = this.sections[key];
            if (section && section.applyBtn && section.editInput) {
                const initialVal = section.initialEditValue !== undefined ? section.initialEditValue : section.editInput.value;
                const hasChanged = section.editInput.value !== initialVal;
                section.applyBtn.textContent = hasChanged ? 'Apply' : 'Exit';
            }
        });
    }

    async handleDeleteSong() {
        if (!this.currentSongId) return;

        const song = this.songManager.getSongById(this.currentSongId);
        if (!song) return;

        const performDelete = async () => {
            try {
                const success = await this.songManager.deleteSong(this.currentSongId);
                if (success) {
                    // Allow hiding even if unsaved changes exist
                    this.hasUnsavedChanges = false;
                    await this.hide();

                    // Refresh the song list in the main UI if callback exists
                    if (this.onUpdate) {
                        this.onUpdate();
                    }
                } else {
                    if (song && song.isPublic) {
                        this.showInfoModal('Public Song', 'This is a Public Song and cannot be deleted.');
                    } else {
                        this.showInfoModal('Delete Failed', 'Failed to delete song. Please try again.');
                    }
                }
            } catch (error) {
                console.error('Error deleting song:', error);
                this.showInfoModal('Error', 'An error occurred while deleting the song.');
            }
        };

        if (window.appInstance && window.appInstance.confirmationModal) {
            window.appInstance.confirmationModal.show(
                'Confirm Deletion',
                `Are you sure you want to delete "<strong>${song.title}</strong>" by <strong>${song.artist}</strong>?`,
                performDelete,
                null,
                'Delete',
                'Cancel',
                'danger'
            );
        } else {
            // Fallback to confirm if modal instance is not available
            const confirmed = confirm(`Are you sure you want to delete "${song.title}" by ${song.artist}?`);
            if (confirmed) {
                performDelete();
            }
        }
    }

    async handlePublishSong() {
        if (!this.currentSongId) return;
        const song = this.songManager.getSongById(this.currentSongId);
        if (!song) return;

        if (song.isPublic) {
            this.showInfoModal('Already Public', 'This song is already published online.');
            return;
        }

        const performPublish = async () => {
            if (!this.firebaseManager || !this.firebaseManager.isAuthenticated()) {
                this.showInfoModal('Login Required', 'You must be logged in to publish a song.');
                return;
            }

            const user = this.firebaseManager.getCurrentUser();
            
            try {
                // Update song with public flag and submitter
                await this.songManager.updateSong(this.currentSongId, {
                    isPublic: true,
                    submittedBy: user.uid
                });
                
                // Show success feedback
                if (window.appInstance && window.appInstance.confirmationModal) {
                     this.showInfoModal('Succes!', `<b style="font-weight: 800;">"${song.title}"</b> is now published online and visible to everyone.`, 'success');
                } else {
                    alert(`"${song.title}" is now published online!`);
                }
                
                // Refresh full UI by re-showing the current song (this updates the badge and the hamburger menu)
                const updatedSong = this.songManager.getSongById(this.currentSongId);
                await this.show(updatedSong, false, this.isRandomMode, this.isPracticeRandomMode);
                
            } catch (error) {
                console.error('Publish error:', error);
                this.showInfoModal('Publish Failed', 'An error occurred while uploading. Please check your connection.');
            }
        };

        if (window.appInstance && window.appInstance.confirmationModal) {
            window.appInstance.confirmationModal.show(
                'Publish Song Online',
                `Do you want to publish "<strong>${song.title}</strong>" by <strong>${song.artist}</strong> online? It will be shared in the public library and visible to all users.`,
                performPublish,
                null,
                'Publish Online',
                'Cancel',
                'primary'
            );
        } else {
            if (confirm(`Do you want to publish "${song.title}" online?`)) {
                performPublish();
            }
        }
    }

    async handleShareSong() {
        if (!this.currentSongId) return;
        const song = this.songManager.getSongById(this.currentSongId);
        if (!song) return;

        const title = song.title || 'Untitled';
        const artist = song.artist || 'Unknown';
        const shareText = `Check out the chords for "${artist} - ${title}" on PopSongChordBook!`;
        
        let baseDomain = window.location.origin;
        if (baseDomain.includes('localhost') || baseDomain.includes('127.0.0.1')) {
            baseDomain = 'https://popsongchordbook.com';
        }
        
        let shareUrl = baseDomain;
        if (song.isPublic) {
            shareUrl = baseDomain + SEO.getSongUrl(artist, title) + '/';
        }

        // Try using native navigator.share first
        if (navigator.share) {
            try {
                await navigator.share({
                    title: `${title} - Chords`,
                    text: shareText,
                    url: shareUrl
                });
                return;
            } catch (err) {
                if (err.name !== 'AbortError') {
                    console.error('Error sharing:', err);
                } else {
                    return; // User cancelled
                }
            }
        }

        // Fallback for browsers without navigator.share
        const encodedText = encodeURIComponent(shareText + ' ' + shareUrl);
        const encodedSubject = encodeURIComponent(`${artist} - ${title} Chords`);
        const encodedBody = encodeURIComponent(shareText + '\n\n' + shareUrl);

        const whatsappUrl = `https://wa.me/?text=${encodedText}`;
        const emailUrl = `mailto:?subject=${encodedSubject}&body=${encodedBody}`;

        const privateNotice = !song.isPublic ? `
            <div style="background: #fffbeb; border: 1px solid #fef3c7; color: #b45309; padding: 12px; border-radius: 12px; font-size: 13px; text-align: left; margin-bottom: 16px; line-height: 1.5;">
                <span style="font-size: 16px; margin-right: 4px;">⚠️</span> <strong>Private Song</strong><br/>
                This song is private. To allow others to view it, publish it using the <strong>Publish This Song Online</strong> option in the menu.
            </div>
        ` : '';

        const shareHtml = `
            <div class="share-options-container" style="display: flex; flex-direction: column; gap: 12px; margin-top: 10px; font-family: inherit;">
                ${privateNotice}
                
                <div style="text-align: left; margin-bottom: 6px;">
                    <label style="font-size: 13px; font-weight: 600; color: #475569; display: block; margin-bottom: 6px;">Song Link</label>
                    <div style="display: flex; align-items: center; gap: 8px; background: #f8fafc; padding: 8px 12px; border-radius: 10px; border: 1px solid #cbd5e1;">
                        <input type="text" id="shareCopyUrlInput" value="${shareUrl}" readonly style="flex: 1; border: none; background: transparent; font-size: 13px; color: #334155; outline: none; text-overflow: ellipsis; white-space: nowrap; overflow: hidden; font-family: monospace;" />
                        <button id="shareCopyUrlBtn" style="background: #6366f1; color: white; border: none; padding: 6px 14px; border-radius: 8px; font-weight: 600; font-size: 13px; cursor: pointer; transition: all 0.2s;" onclick="navigator.clipboard.writeText(document.getElementById('shareCopyUrlInput').value).then(() => {
                            const btn = document.getElementById('shareCopyUrlBtn');
                            btn.textContent = 'Copied!';
                            btn.style.background = '#10b981';
                            setTimeout(() => {
                                btn.textContent = 'Copy';
                                btn.style.background = '#6366f1';
                            }, 2000);
                        })">Copy</button>
                    </div>
                </div>

                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 5px;">
                    <a href="${whatsappUrl}" target="_blank" style="display: flex; align-items: center; justify-content: center; gap: 8px; padding: 12px; background: #25D366; color: white; text-decoration: none; border-radius: 10px; font-weight: 600; font-size: 14px; transition: transform 0.1s;" onmouseover="this.style.transform='scale(1.02)'" onmouseout="this.style.transform='none'">
                        <span style="font-size: 18px;">📱</span> WhatsApp
                    </a>
                    <a href="${emailUrl}" style="display: flex; align-items: center; justify-content: center; gap: 8px; padding: 12px; background: #e2e8f0; color: #334155; text-decoration: none; border-radius: 10px; font-weight: 600; font-size: 14px; border: 1px solid #cbd5e1; transition: transform 0.1s;" onmouseover="this.style.transform='scale(1.02)'" onmouseout="this.style.transform='none'">
                        <span style="font-size: 18px;">📧</span> Email
                    </a>
                </div>
            </div>
        `;

        this.showInfoModal('Share This Song', shareHtml);
    }

    async forkCurrentSong(updates = {}) {
        const song = this.songManager.getSongById(this.currentSongId);
        if (!song) return null;

        const user = this.firebaseManager ? this.firebaseManager.getCurrentUser() : null;
        const uid = user ? user.uid : 'guest';

        // Prepare forked song data
        const forkData = {
            ...song,
            ...updates,
            id: null, // Let SongManager generate a new one
            isPublic: false,
            favorite: false,
            submittedBy: uid,
            dateAdded: new Date().toISOString()
        };

        // Add as new song
        const newSong = await this.songManager.addSong(forkData);
        if (newSong) {
            // Update modal state to point to the new song
            this.currentSongId = newSong.id;
            this.hasUnsavedChanges = false;
            
            // Refresh modal UI to show private status (e.g. badge update)
            // CRITICAL: Pass the full song object, not just the ID, because show() expects an object
            await this.show(newSong, false, this.isRandomMode, this.isPracticeRandomMode);
            
            this.showInfoModal('Private Copy Created', 'This is a public song. A private copy has been created in your library for your edits.');
            
            // Notify global app instance to refresh the main table
            if (this.onUpdate) {
                this.onUpdate();
            }
        }
        return newSong;
    }

    async saveChanges(shouldClose = false) {
        if (!this.currentSongId || (!this.hasUnsavedChanges && !shouldClose)) {
            if (shouldClose) await this.hide();
            return;
        }

        // Permission check: cannot save public songs if user is not owner or admin
        const song = this.songManager.getSongById(this.currentSongId);
        const canEdit = this.songManager.canEditPublicSong(song);

        const artist = this.artistElement ? this.artistElement.textContent.trim() : '';
        const originalTitle = this.titleElement ? (this.titleElement.dataset.originalTitle || this.titleElement.textContent.replace(/\s*\([^)]*\)\s*$/, '')).trim() : '';

        if (!artist || !originalTitle) {
            this.showInfoModal('Required Fields', 'Band/Artist Name and Song Title are required and cannot be empty.');
            return;
        }

        const updates = {};

        // Get current values from editable fields
        if (this.artistElement) {
            updates.artist = artist;
        }
        if (this.titleElement) {
            updates.title = originalTitle;
        }
        if (this.sections.verse?.editInput) {
            updates.verse = this.getOriginalSectionValue('verse');
        }
        if (this.sections.verse?.title) {
            updates.verseTitle = this.sections.verse.title.textContent.trim();
        }
        if (this.sections.verse?.cue) {
            updates.verseCue = this.sections.verse.cue.value.trim();
        }
        if (this.sections.preChorus?.editInput) {
            updates.preChorus = this.getOriginalSectionValue('preChorus');
        }
        if (this.sections.preChorus?.title) {
            updates.preChorusTitle = this.sections.preChorus.title.textContent.trim();
        }
        if (this.sections.preChorus?.cue) {
            updates.preChorusCue = this.sections.preChorus.cue.value.trim();
        }
        if (this.sections.chorus?.editInput) {
            updates.chorus = this.getOriginalSectionValue('chorus');
        }
        if (this.sections.chorus?.title) {
            updates.chorusTitle = this.sections.chorus.title.textContent.trim();
        }
        if (this.sections.chorus?.cue) {
            updates.chorusCue = this.sections.chorus.cue.value.trim();
        }
        if (this.sections.bridge?.editInput) {
            updates.bridge = this.getOriginalSectionValue('bridge');
        }
        if (this.sections.bridge?.title) {
            updates.bridgeTitle = this.sections.bridge.title.textContent.trim();
        }
        if (this.sections.bridge?.cue) {
            updates.bridgeCue = this.sections.bridge.cue.value.trim();
        }
        if (this.keyDisplay) {
            updates.key = this.keyDisplay.textContent.trim();
        }
        if (this.bpmDisplay) {
            const newTempoText = this.bpmDisplay.textContent.trim();
            const newTempo = newTempoText ? parseInt(newTempoText, 10) : '';
            const song = this.songManager.getSongById(this.currentSongId);
            const existingTempo = (song && song.tempo !== undefined && song.tempo !== null && song.tempo !== '') ? Number(song.tempo) : NaN;
            // Preserve exact stored decimal BPM (e.g. 104.04) if the rounded display wasn't manually changed
            const finalTempo = (newTempo !== '' && Number.isFinite(existingTempo) && Math.round(existingTempo) === newTempo)
                ? existingTempo
                : newTempo;
            updates.tempo = finalTempo;

            // Sync with chordData if it exists to ensure timeline matches
            if (song && song.chordData) {
                // We create a copy of chordData to avoid direct mutation before save
                updates.chordData = { ...song.chordData, tempo: finalTempo ? finalTempo : null };
            }
        }
        if (this.fullLyricsInput) {
            updates.fullLyrics = this.fullLyricsInput.value.trim();
        }
        if (this.patchDetailsInput) {
            updates.patchDetails = this.patchDetailsInput.value.trim();
        }
        if (this.practiceCountInput) {
            updates.practiceCount = this.practiceCountInput.value.trim();
        }
        if (this.lyricOffsetInput) {
            updates.lyricOffset = parseFloat(this.lyricOffsetInput.value) || 0;
        }
        if (this.currentAbilityValue !== undefined) {
            updates.performAbility = this.currentAbilityValue;
        }
        if (this.notesInput) {
            updates.songNotes = this.notesInput.value.trim();
        }
        if (this.songYearInput) {
            let yearVal = this.songYearInput.value.trim();
            if (yearVal !== '') {
                yearVal = yearVal.replace(/\D/g, '').substring(0, 4);
            }
            updates.year = yearVal;
        }
        if (this.capoValue !== undefined) {
            updates.capo = parseInt(this.capoValue) || 0;
        }

        // Update song or create fork
        if (song && song.isPublic && !canEdit) {
            console.log('SongDetailModal: Detected public song edit on save - creating private copy...');
            await this.forkCurrentSong(updates);
            if (shouldClose) await this.hide();
            return; // Exit as forkCurrentSong handles its own workflow
        } else {
            await this.songManager.updateSong(this.currentSongId, updates);
        }

        // Update originalSongData to current saved values so they become the new baseline
        const savedSong = this.songManager.getSongById(this.currentSongId);
        if (savedSong) {
            this.originalSongData = {
                artist: savedSong.artist || '',
                title: savedSong.title || '',
                verse: savedSong.verse || '',
                verseTitle: savedSong.verseTitle !== undefined ? savedSong.verseTitle : 'Block 1',
                verseCue: savedSong.verseCue || '',
                preChorus: savedSong.preChorus || '',
                preChorusTitle: savedSong.preChorusTitle !== undefined ? savedSong.preChorusTitle : 'Block 3',
                preChorusCue: savedSong.preChorusCue || '',
                chorus: savedSong.chorus || '',
                chorusTitle: savedSong.chorusTitle !== undefined ? savedSong.chorusTitle : 'Block 2',
                chorusCue: savedSong.chorusCue || '',
                bridge: savedSong.bridge || '',
                bridgeTitle: savedSong.bridgeTitle !== undefined ? savedSong.bridgeTitle : 'Block 4',
                bridgeCue: savedSong.bridgeCue || '',
                key: savedSong.key || '',
                tempo: savedSong.tempo || (savedSong.chordData ? savedSong.chordData.tempo : '') || '',
                fullLyrics: savedSong.fullLyrics || '',
                patchDetails: savedSong.patchDetails || '',
                practiceCount: savedSong.practiceCount || '',
                lyricOffset: savedSong.lyricOffset || 0,
                performAbility: savedSong.performAbility || 0,
                songNotes: savedSong.songNotes || '',
                capo: savedSong.capo || 0,
                isPublic: savedSong.isPublic || false,
                year: savedSong.year || ''
            };
        }

        // Reset change tracking BEFORE calling onUpdate or hide
        this.hasUnsavedChanges = false;

        // Hide save button
        if (this.saveBtn) {
            this.saveBtn.classList.add('hidden');
        }

        // Exit edit mode and remove chord buttons
        document.querySelectorAll('.editable-field[contenteditable="true"]').forEach(el => {
            el.setAttribute('contenteditable', 'false');
            el.classList.remove('editing');
            // Remove chord buttons
            const section = el.closest('.song-chord-section');
            if (section) {
                const chordBtn = section.querySelector('.chord-modal-btn-detail');
                if (chordBtn) {
                    chordBtn.remove();
                }
            }
        });

        this.updateAlertBadges();

        if (shouldClose) {
            await this.hide();
        }

        // Notify parent to refresh table
        if (this.onUpdate) {
            this.onUpdate();
        }

        // If the Chord Timeline is alive (open or minimized), sync its toolbar with new chord data
        this.sendSuggestedChordsToTimeline();

        // Update relevant UI parts
        this.updateYouTubeButton();
        this.updateKeyDisplay();
        this.updateBpmDisplay();
    }

    showUnsavedChangesDialog() {
        // Re-fetch elements if they were not found during initialization (e.g. timing issues)
        if (!this.confirmationModal) this.confirmationModal = document.getElementById('confirmationModal');
        if (!this.confirmSaveBtn) this.confirmSaveBtn = document.getElementById('confirmSaveBtn');
        if (!this.confirmDontSaveBtn) this.confirmDontSaveBtn = document.getElementById('confirmDontSaveBtn');

        return new Promise((resolve) => {
            if (!this.confirmationModal || !this.confirmSaveBtn || !this.confirmDontSaveBtn) {
                // Fallback to confirm if elements are still missing
                const result = confirm('You have unsaved changes. Do you want to save them first?');
                resolve(result);
                return;
            }

            const handleSave = () => {
                cleanup();
                resolve(true);
            };

            const handleDontSave = () => {
                cleanup();
                resolve(false);
            };

            const cleanup = () => {
                this.confirmSaveBtn.removeEventListener('click', handleSave);
                this.confirmDontSaveBtn.removeEventListener('click', handleDontSave);
                this.confirmationModal.classList.add('hidden');
            };

            this.confirmSaveBtn.addEventListener('click', handleSave);
            this.confirmDontSaveBtn.addEventListener('click', handleDontSave);
            this.confirmationModal.classList.remove('hidden');
        });
    }

    showInfoModal(title, message, type = '') {
        if (!this.infoModal) this.infoModal = document.getElementById('infoModal');
        if (!this.infoModalTitle) this.infoModalTitle = document.getElementById('infoModalTitle');
        if (!this.infoModalMessage) this.infoModalMessage = document.getElementById('infoModalMessage');
        const iconCircle = document.getElementById('infoModalIconCircle');
        if (!this.infoModalOkBtn) this.infoModalOkBtn = document.getElementById('infoModalOkBtn');
        if (!this.infoModalClose) this.infoModalClose = document.getElementById('infoModalClose');

        if (!this.infoModal || !this.infoModalOkBtn) {
            alert(message);
            return;
        }

        this.infoModalTitle.textContent = title;
        this.infoModalMessage.innerHTML = message;

        if (iconCircle) {
            if (type === 'success') {
                iconCircle.classList.remove('hidden');
            } else {
                iconCircle.classList.add('hidden');
            }
        }

        const cleanup = () => {
            this.infoModalOkBtn.removeEventListener('click', handleOk);
            if (this.infoModalClose) this.infoModalClose.removeEventListener('click', handleOk);
            this.infoModal.removeEventListener('click', handleBgClick);
            this.infoModal.classList.add('hidden');
        };

        const handleOk = () => {
            cleanup();
        };

        const handleBgClick = (e) => {
            if (e.target === this.infoModal) {
                cleanup();
            }
        };

        this.infoModalOkBtn.addEventListener('click', handleOk);
        if (this.infoModalClose) this.infoModalClose.addEventListener('click', handleOk);
        this.infoModal.addEventListener('click', handleBgClick);
        this.infoModal.classList.remove('hidden');
    }

    async handleTimelineClose() {
        if (this.isTimelineClosing) return;
        if (!this.scrollingChordsModal || this.scrollingChordsModal.classList.contains('timeline-hidden')) {
            console.log('Timeline already closed or closing.');
            return;
        }
        this.isTimelineClosing = true;
        console.log('Closing Scrolling Chords Modal - checking for unsaved changes');

        try {
            const hasChanges = await this.checkTimelineChanges();

            if (hasChanges) {
                const wantsToSave = await this.showUnsavedChangesDialog();
                if (wantsToSave === true) { // Save
                    if (this.scrollingChordsFrame && this.scrollingChordsFrame.contentWindow) {
                        this.scrollingChordsFrame.contentWindow.postMessage({ type: 'saveChanges' }, '*');
                    }
                    // Small delay to ensure save message is processed before closing iframe
                    await new Promise(r => setTimeout(r, 200));
                    this._finishClosingTimeline();
                } else if (wantsToSave === false) { // Don't Save
                    this._finishClosingTimeline();
                }
                // If null (e.g. if we add cancel later), do nothing
            } else {
                this._finishClosingTimeline();
            }
        } catch (e) {
            console.error('Error during timeline close check:', e);
            this._finishClosingTimeline(); // Fallback
        }
    }

    async checkTimelineChanges() {
        if (!this.scrollingChordsFrame || !this.scrollingChordsFrame.contentWindow) return false;

        return new Promise((resolve) => {
            this.timelineChangesResolve = resolve;
            this.scrollingChordsFrame.contentWindow.postMessage({ type: 'checkUnsavedChanges' }, '*');
            
            // Timeout safety
            setTimeout(() => {
                if (this.timelineChangesResolve) {
                    this.timelineChangesResolve(false);
                    this.timelineChangesResolve = null;
                }
            }, 1000);
        });
    }

    _updateTimelineMinimizedIndicator(minimized) {
        if (!this.scrollingChordsBtn) return;
        if (minimized) {
            this.scrollingChordsBtn.classList.add('timeline-minimized');
        } else {
            this.scrollingChordsBtn.classList.remove('timeline-minimized');
        }
    }

    _finishClosingTimeline() {
        console.log('Finishing timeline close...');
        this.isTimelineClosing = false;
        this._timelineMinimized = false;
        this._updateTimelineMinimizedIndicator(false);

        // 1. Stop Audio (Piano only if Keep Music Playing is active, else stop all)
        const user = this.firebaseManager ? this.firebaseManager.currentUser : null;
        const email = user ? (user.email || '').toLowerCase() : '';
        const isSuperAdmin = (email === 'jared@vanhensen.nl');
        
        let keepPlaying = false;
        if (isSuperAdmin) {
            const saved = localStorage.getItem('keepMusicPlayingAfterTimelineClose');
            keepPlaying = (saved !== 'false');
        }

        if (this.scrollingChordsFrame && this.scrollingChordsFrame.contentWindow) {
            if (keepPlaying) {
                this.scrollingChordsFrame.contentWindow.postMessage({ type: 'stopPianoAudio' }, '*');
            } else {
                this.scrollingChordsFrame.contentWindow.postMessage({ type: 'stopAudio' }, '*');
            }
        }

        // 2. Hide Modal
        if (this.scrollingChordsModal) {
            this.scrollingChordsModal.classList.add('timeline-hidden');
        }

        if (window.appInstance) {
            window.appInstance.popModalState('scrollingChords');
        }

        // 3. Restore focus (blur immediately so no outline appears on the timeline button)
        if (this.scrollingChordsBtn) {
            this.scrollingChordsBtn.focus({ preventScroll: true });
            this.scrollingChordsBtn.blur();
        } else {
            window.focus();
        }

        // Restore presence status back to viewing the song
        if (this.firebaseManager && this.firebaseManager.initialized && this.firebaseManager.currentUser) {
            const song = this.currentSongId ? this.songManager.getSongById(this.currentSongId) : null;
            if (song) {
                this.firebaseManager.updatePresenceStatus(`Viewing: ${song.title}`);
            }
        }
    }

    handleTrainerClose() {
        const trainerModal = document.getElementById('chordTrainerModal');
        const trainerFrame = document.getElementById('chordTrainerFrame');
        if (trainerModal) {
            trainerModal.classList.add('hidden');
        }
        if (trainerFrame) {
            trainerFrame.src = ''; // Clear source to stop audio/events
        }
        if (window.appInstance) {
            window.appInstance.popModalState('chordTrainer');
        }

        // Restore presence status back to viewing the song
        if (this.firebaseManager && this.firebaseManager.initialized && this.firebaseManager.currentUser) {
            const song = this.currentSongId ? this.songManager.getSongById(this.currentSongId) : null;
            if (song) {
                this.firebaseManager.updatePresenceStatus(`Viewing: ${song.title}`);
            }
        }
    }

    /**
     * Syncs only the top chord block toolbar in the open Chord Timeline without reloading chords, YouTube, or playback position.
     */
    sendSuggestedChordsToTimeline() {
        const frame = this.scrollingChordsFrame || document.getElementById('scrollingChordsFrame');
        if (!this.currentSongId || !frame || !frame.contentWindow || !frame.src || frame.src.endsWith('about:blank')) {
            return;
        }

        const savedSong = this.songManager.getSongById(this.currentSongId);
        if (!savedSong) return;

        const sections = [
            { name: savedSong.verseTitle || 'BLOCK 1', type: 'verse', text: savedSong.verse || '' },
            { name: savedSong.chorusTitle || 'BLOCK 2', type: 'chorus', text: savedSong.chorus || '' },
            { name: savedSong.preChorusTitle || 'BLOCK 3', type: 'pre-chorus', text: savedSong.preChorus || '' },
            { name: savedSong.bridgeTitle || 'BLOCK 4', type: 'bridge', text: savedSong.bridge || '' }
        ];

        const suggestedChordsGrouped = sections.map(section => {
            const trimmedText = (section.text || '').trim();
            const found = trimmedText ? trimmedText.match(/\[.*?\]|\||\d+x|[^\s|]+/g) || [] : [];
            return { section: section.name, type: section.type, chords: found };
        });

        frame.contentWindow.postMessage({
            type: 'updateSuggestedChords',
            suggestedChords: suggestedChordsGrouped,
            instrumentMode: this.instrumentMode,
            capo: this.capoValue || 0
        }, '*');
    }

    sendDataToTimeline() {
        const scrollingChordsFrame = document.getElementById('scrollingChordsFrame');
        if (!this.currentSongId || !scrollingChordsFrame || !scrollingChordsFrame.contentWindow) return;

        const song = this.songManager.getSongById(this.currentSongId);
        if (!song) return;

        // Dynamic migration: if song has teacherNotes but no timelineNotes, convert on-the-fly
        if (!song.timelineNotes && song.teacherNotes) {
            song.timelineNotes = [{
                id: 'note_default',
                time: 0.1,
                text: song.teacherNotes
            }];
        }

        console.log('Sending chord data to Timeline view', song);

        // Extract chords from song blocks for the toolbar
        const getSectionText = (key, defaultText) => {
            return (this.sections && this.sections[key]?.editInput)
                ? this.sections[key].editInput.value
                : (defaultText || '');
        };

        const sections = [
            { name: song.verseTitle || 'BLOCK 1', type: 'verse', text: getSectionText('verse', song.verse) },
            { name: song.chorusTitle || 'BLOCK 2', type: 'chorus', text: getSectionText('chorus', song.chorus) },
            { name: song.preChorusTitle || 'BLOCK 3', type: 'pre-chorus', text: getSectionText('preChorus', song.preChorus) },
            { name: song.bridgeTitle || 'BLOCK 4', type: 'bridge', text: getSectionText('bridge', song.bridge) }
        ];

        // Grouped blocks follow the order of fields: Verse, Chorus, Pre-Chorus, Bridge
        const suggestedChordsGrouped = sections.map(section => {
            const trimmedText = (section.text || '').trim();
            const found = trimmedText ? trimmedText.match(/\[.*?\]|\||\d+x|[^\s|]+/g) || [] : [];
            return {
                section: section.name,
                type: section.type,
                chords: found
            };
        });

        // Prepare data for timeline
        let timelineData = song.chordData ? JSON.parse(JSON.stringify(song.chordData)) : { chords: [] };
        if (song.tempo) timelineData.tempo = song.tempo;

        // If song is transposed (via White Keys Only or transpose buttons), transpose timeline chords accordingly!
        const offset = this.transposeOffset || 0;
        if (offset !== 0 && Array.isArray(timelineData.chords) && this.chordParser) {
            timelineData.chords.forEach(c => {
                if (c && c.name) {
                    c.name = this.chordParser.transpose(c.name, offset);
                }
            });
        }

        // If simplify chords is active, simplify chord extensions on the timeline chords as well
        if (this.simplifyChords && Array.isArray(timelineData.chords)) {
            timelineData.chords.forEach(c => {
                if (c && c.name) {
                    c.name = this.simplifyChord(c.name);
                }
            });
        }

        // Send data
        const lastPosition = (this._timelinePositions && this._timelinePositions[this.currentSongId]) || 0;
        scrollingChordsFrame.contentWindow.postMessage({
            type: 'loadChordData',
            songId: this.currentSongId,
            data: timelineData,
            youtubeUrl: song.youtubeUrl || '',
            artist: song.artist,
            songTitle: song.title,
            title: (song.artist || '') + ' - ' + (song.title || ''),
            suggestedChords: suggestedChordsGrouped,
            fullLyrics: (this.fullLyricsInput && this.fullLyricsInput.value.trim()) ? this.fullLyricsInput.value : (song.fullLyrics || ''), // Pass lyrics for HUD
            lyrics: song.lyrics || '', // Fallback
            lyricOffset: song.lyricOffset || 0, // New Offset
            lastPosition: lastPosition, // Restore last playback position
            instrumentMode: this.instrumentMode,
            key: this.getSongKey() || 'C',
            capo: this.capoValue || 0,
            isPublic: !!song.isPublic,
            simplifyChords: !!this.simplifyChords,
            canEdit: this.songManager.canEditPublicSong(song),
            uid: this.songManager.firebaseManager ? this.songManager.firebaseManager.getCurrentUser()?.uid : 'guest',
            teacherNotes: song.teacherNotes || '',
            timelineNotes: song.timelineNotes || [],
            timelineTabs: song.timelineTabs || [],
            drumBeats: song.drumBeats || [],
            userRole: localStorage.getItem('userRole') || 'student'
        }, '*');
    }

    navigatePrevious() {
        if (!this.currentSongId || this.allSongs.length === 0) return;

        if (this.isPracticeRandomMode) {
            if (this.onPracticeRandomPrev) {
                this.onPracticeRandomPrev();
            }
            return;
        }

        if (this.isRandomMode) return;

        const currentIndex = this.allSongs.findIndex(song => song.id === this.currentSongId);
        if (currentIndex > 0) {
            const previousSong = this.allSongs[currentIndex - 1];
            if (this.onNavigate) {
                this.onNavigate(previousSong.id);
            }
        }
    }

    navigateNext() {
        if (!this.currentSongId || this.allSongs.length === 0) return;

        if (this.isPracticeRandomMode) {
            if (this.onPracticeRandomNext) {
                this.onPracticeRandomNext();
            }
            return;
        }

        if (this.isRandomMode) {
            // Pick a random song that is not the current one
            let randomIndex;
            if (this.allSongs.length > 1) {
                do {
                    randomIndex = Math.floor(Math.random() * this.allSongs.length);
                } while (this.allSongs[randomIndex].id === this.currentSongId);
            } else {
                randomIndex = 0;
            }

            const randomSong = this.allSongs[randomIndex];
            if (this.onNavigate) {
                this.onNavigate(randomSong.id, true);
            }
            return;
        }

        const currentIndex = this.allSongs.findIndex(song => song.id === this.currentSongId);
        if (currentIndex < this.allSongs.length - 1) {
            const nextSong = this.allSongs[currentIndex + 1];
            if (this.onNavigate) {
                this.onNavigate(nextSong.id);
            }
        }
    }

    async show(song, autoEditArtist = false, isRandomMode = false, isPracticeRandomMode = false) {
        if (!song) {
            await this.hide();
            return;
        }

        // Save any unsaved changes before switching songs
        if (this.hasUnsavedChanges && this.currentSongId) {
            const shouldSave = await this.showUnsavedChangesDialog();
            if (shouldSave) {
                await this.saveChanges();
            } else {
                // Discard changes and reload original data
                this.discardChanges();
            }
        }

        // Reset lyrics ticker scroll position for the new song
        this.lyricsScrollPos = 0;

        // Reset timeline position when switching to a different song
        if (this.currentSongId && this.currentSongId !== song.id) {
            this._timelinePositions = {};
        }

        // Notes / Tips section visibility (respect user setting)
        if (this.songNotesSection) {
            const user = this.songManager.firebaseManager ? this.songManager.firebaseManager.getCurrentUser() : null;
            const uid = user ? user.uid : 'guest';
            const isNotesEnabled = localStorage.getItem(`feature-notes-enabled-${uid}`) === 'true';
            this.songNotesSection.classList.toggle('hidden', !isNotesEnabled);
            if (this.songKeyboardSection) {
                this.songKeyboardSection.classList.toggle('hidden', !isNotesEnabled);
            }
        }

        // Hide Circle of Fifths widget when switching to a new song
        if (this.cofWidget && !this.cofWidget.classList.contains('hidden')) {
            this.cofWidget.classList.add('hidden');
        }

        // Initialize MIDI input if enabled globally
        if (window.midiInputHandler && localStorage.getItem('feature-midi-enabled-global') === 'true') {
            window.midiInputHandler.requestAccess();
        }

        this.currentSongId = song.id;
        if (typeof window.trackPscbSongOpen === 'function') {
            window.trackPscbSongOpen(song.id);
        }

        // Update presence to viewing this song
        if (this.firebaseManager && this.firebaseManager.initialized && this.firebaseManager.currentUser) {
            this.firebaseManager.updatePresenceStatus(`Viewing: ${song.title}`);
        }

        this.capoValue = parseInt(song.capo) || 0; // Load Capo from song
        this.updateCapoUI();
        this.simplifyChords = this.getSimplifyChords(song.id);
        this.updateSimplifyUI();
        this.hideTipBanner();
        if (this.simplifyMenu) this.simplifyMenu.classList.add('hidden');
        this.hasUnsavedChanges = false;
        this.isRandomMode = isRandomMode;
        this.isPracticeRandomMode = isPracticeRandomMode;
        this.transposeOffset = 0;

        // Set originalSongData immediately when showing a song, before any user interaction
        this.originalSongData = {
            artist: song.artist || '',
            title: song.title || '',
            verse: song.verse || '',
            verseTitle: song.verseTitle || 'Block 1',
            verseCue: song.verseCue || '',
            preChorus: song.preChorus || '',
            preChorusTitle: song.preChorusTitle || 'Block 3',
            preChorusCue: song.preChorusCue || '',
            chorus: song.chorus || '',
            chorusTitle: song.chorusTitle || 'Block 2',
            chorusCue: song.chorusCue || '',
            bridge: song.bridge || '',
            bridgeTitle: song.bridgeTitle || 'Block 4',
            bridgeCue: song.bridgeCue || '',
            key: song.key || '',
            tempo: song.tempo || (song.chordData ? song.chordData.tempo : '') || '',
            youtubeUrl: song.youtubeUrl || '',
            fullLyrics: song.fullLyrics || song.lyrics || '',
            patchDetails: song.patchDetails || '',
            practiceCount: song.practiceCount !== undefined ? song.practiceCount.toString() : '0',
            lyricOffset: song.lyricOffset || 0,
            performAbility: song.performAbility || 0,
            songNotes: song.songNotes || '',
            capo: song.capo || 0,
            isPublic: song.isPublic || false,
            submittedBy: song.submittedBy || '',
            year: song.year || ''
        };

        // Enforce read-only mode for non-owners
        const canEdit = this.songManager.canEditPublicSong(song);
        if (this.titleElement) {
            const existingBadge = this.titleElement.querySelector('.public-badge-detail');
            if (existingBadge) existingBadge.remove();
        }

        // Update Status Icon (🔒 for Public, Hidden for Private)
        if (this.statusIcon) {
            if (song.isPublic) {
                this.statusIcon.classList.remove('hidden');
            } else {
                this.statusIcon.classList.add('hidden');
            }
        }

        // Apply read-only mode for public songs the user cannot edit
        if (this.modal) {
            if (song.isPublic && !canEdit) {
                this.modal.classList.add('public-read-only');
            } else {
                this.modal.classList.remove('public-read-only');
            }
        }

        // Manage visibility of Publish and Delete options in the hamburger menu
        if (this.publishSongBtn) {
            if (song.isPublic || !canEdit) {
                this.publishSongBtn.style.display = 'none';
            } else {
                this.publishSongBtn.style.display = '';
            }
        }

        const isReadOnly = !!(this.songManager.firebaseManager && this.songManager.firebaseManager.isReadOnlyAccount());

        if (this.addToSetlistBtn) {
            this.addToSetlistBtn.style.display = isReadOnly ? 'none' : '';
        }

        if (this.deleteBtn) {
            if (isReadOnly || (song.isPublic && !canEdit)) {
                this.deleteBtn.style.display = 'none';
            } else {
                this.deleteBtn.style.display = '';
            }
        }

        if (this.removeFromSetlistBtn) {
            if (this.canRemoveFromAnySetlist && this.canRemoveFromAnySetlist(song.id)) {
                this.removeFromSetlistBtn.style.display = '';
            } else {
                this.removeFromSetlistBtn.style.display = 'none';
            }
        }

        this.updateConvertNotationLabel();

        // Update artist and title
        if (this.artistElement) {
            const artistText = song.artist || '';
            this.artistElement.textContent = artistText;
            this.artistElement.setAttribute('contenteditable', 'false');
            this.artistElement.classList.remove('editing');

            // Add placeholder styling if empty
            if (!artistText.trim()) {
                this.artistElement.classList.add('empty-field');
                this.artistElement.dataset.placeholder = 'Artist';
            } else {
                this.artistElement.classList.remove('empty-field');
                this.artistElement.removeAttribute('data-placeholder');
            }
        }
        if (this.titleElement) {
            const titleText = song.title || '';

            // Display title
            this.titleElement.textContent = titleText;

            // Update Key Display in Footer
            this.updateKeyDisplay();

            // Update BPM Display in Footer
            this.updateBpmDisplay();

            // Store original title without key for editing
            this.titleElement.dataset.originalTitle = titleText;
            this.titleElement.setAttribute('contenteditable', 'false');
            this.titleElement.classList.remove('editing');

            // Add placeholder styling if empty
            if (!titleText.trim()) {
                this.titleElement.classList.add('empty-field');
                this.titleElement.dataset.placeholder = 'Song Title';
                // Clear display text if title is empty
                this.titleElement.innerHTML = '';
            } else {
                this.titleElement.classList.remove('empty-field');
                this.titleElement.removeAttribute('data-placeholder');
            }
        }

        // Update favorite button
        if (this.favoriteBtn) {
            this.updateFavoriteButton(song.favorite || false);
        }

        // Update Practice button state
        if (this.practiceBtn) {
            const isPractice = this.isPracticeChecker ? this.isPracticeChecker(song.id) : false;
            this.setPracticeState(isPractice);
        }

        // Update YouTube button
        if (this.youtubeBtn) {
            this.updateYouTubeButton(song.youtubeUrl || '', song.externalUrl || '');
        }

        // Update YouTube Play button visibility
        if (this.youtubePlayBtn) {
            this.updateYouTubePlayButton(song.youtubeUrl || '');
        }

        // Update External URL button visibility
        if (this.externalUrlBtn) {
            this.updateExternalUrlButton(song.externalUrl || '');
        }

        // Hide save button
        if (this.saveBtn) {
            this.saveBtn.classList.add('hidden');
        }

        // Update navigation buttons
        this.updateNavigationButtons();

        // Render sections
        const defaultBlockTitles = { verse: 'Block 1', chorus: 'Block 2', preChorus: 'Block 3', bridge: 'Block 4' };
        Object.keys(this.sections).forEach(key => {
            const section = this.sections[key];
            if (!section) return;

            const text = song[key] || '';
            const title = song[key + 'Title'] !== undefined ? song[key + 'Title'] : (defaultBlockTitles[key] || `Block ${Object.keys(this.sections).indexOf(key) + 1}`);
            const cue = song[key + 'Cue'] || '';

            if (section.title) section.title.textContent = title;
            if (section.cue) section.cue.value = cue;
            if (section.editInput) {
                section.editInput.value = text;
                section.editInput.classList.add('hidden');
            }
            if (section.content) {
                section.content.classList.remove('hidden');
                this.renderChordBlock(key, text);
            }
            if (section.section) {
                section.section.classList.remove('hidden');
                section.section.classList.remove('editing');
                section.section.classList.remove('show-icons');
            }
        });

        // Update technical notes
        if (this.notesInput) {
            this.notesInput.value = song.songNotes || '';
        }

        // Initialize other setting inputs
        if (this.songYearInput) {
            this.songYearInput.value = song.year || '';
        }
        if (this.patchDetailsInput) {
            this.patchDetailsInput.value = song.patchDetails || '';
        }
        if (this.practiceCountInput) {
            this.practiceCountInput.value = (song.practiceCount !== undefined && song.practiceCount !== null) ? song.practiceCount.toString() : '0';
        }
        if (this.lyricOffsetInput) {
            this.lyricOffsetInput.value = song.lyricOffset || '';
        }

        // Show modal
        if (this.modal) {
            const user = this.songManager.firebaseManager.getCurrentUser();
            const uid = user ? user.uid : 'guest';

            const lyricsEnabled = localStorage.getItem(`feature-lyrics-enabled-${uid}`) !== 'false';
            const timelineEnabled = localStorage.getItem(`feature-timeline-enabled-${uid}`) !== 'false';

            const hasAnyLyrics = (song.fullLyrics && song.fullLyrics.trim() !== '') ||
                (song.lyrics && song.lyrics.trim() !== '') ||
                (song.verseCue || song.chorusCue || song.preChorusCue || song.bridgeCue) ||
                (song.verse || song.chorus || song.preChorus || song.bridge);

            if (this.lyricsBtn) {
                // Always show the lyrics button so users can click it to see instructions if empty
                this.lyricsBtn.style.display = 'flex';
            }
            if (this.scrollingChordsBtn) {
                this.scrollingChordsBtn.classList.toggle('hidden', !timelineEnabled);
            }
            if (this.songMapBtn) {
                const songMapEnabled = localStorage.getItem(`feature-songmap-enabled-${uid}`) !== 'false';
                this.songMapBtn.classList.toggle('hidden', !songMapEnabled);
            }

            // Always show toggle center actions container for the instrument switch visibility
            const centerActions = document.querySelector('.song-detail-center-actions');
            if (centerActions) {
                centerActions.style.display = 'flex';
            }

            this.modal.classList.remove('hidden');
        }

        // Update Instrument UI
        this.updateInstrumentToggleUI();

        // Update practice counter display
        if (this.practiceCountDisplay) {
            this.practiceCountDisplay.textContent = song.practiceCount || '0';
        }

        // Update ability stars display
        this.currentAbilityValue = song.performAbility || 0;
        this.updateAbilityStars(this.currentAbilityValue);

        // Auto-focus and enter edit mode for artist field if requested (for new songs)
        if (autoEditArtist && this.artistElement) {
            setTimeout(() => {
                this.enterEditMode(this.artistElement);
            }, 100);
        }

        // When adding a new song (empty chords / autoEditArtist), automatically enter block edit mode & show Circle of Fifths
        const isNewSong = autoEditArtist || (!song.verse && !song.chorus && !song.preChorus && !song.bridge && (!song.songNotes || !song.songNotes.trim()));
        if (isNewSong) {
            setTimeout(() => {
                if (this.sections.verse && this.sections.verse.editInput && this.sections.verse.editInput.classList.contains('hidden')) {
                    this.toggleBlockEdit('verse');
                }
            }, 150);
        }

        // Populate Full Lyrics Input
        if (this.fullLyricsInput) {
            this.fullLyricsInput.value = song.fullLyrics || song.lyrics || '';
            if (this.lyricsStatusText) {
                const hasLyrics = (song.fullLyrics && song.fullLyrics.trim() !== '') || (song.lyrics && song.lyrics.trim() !== '');
                this.lyricsStatusText.style.display = hasLyrics ? 'block' : 'none';
            }
        }

        // Update lyrics ticker content if it is visible
        if (this.lyricsOverlay && !this.lyricsOverlay.classList.contains('hidden')) {
            this.updateLyricsTickerContent();
        }

        this.updateTimelineBannerVisibility(song);
        this.updateAlertBadges();
        this.fetchThumbnail(song.artist, song.title);
    }

    async fetchThumbnail(artist, title) {
        const thumbElement = document.getElementById('songDetailThumbnail');
        if (!thumbElement) return;

        // Reset state without hiding immediately (to maintain height)
        // We use visibility: hidden or just clear src to avoid display:none collapse
        thumbElement.style.visibility = 'hidden';
        thumbElement.src = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'; // Transparent placeholder
        thumbElement.classList.remove('hidden'); // Ensure it's not display:none

        if (!artist || !title) return;

        const safeArtist = artist.replace(/[<>:"/\\|?*]/g, '');
        const safeTitle = title.replace(/[<>:"/\\|?*]/g, '');
        const localPath = `assets/thumbnails/${safeArtist}-${safeTitle}.jpg`;

        const tryFallbackLocal = async () => {
            try {
                const localExists = await new Promise((resolve) => {
                    const img = new Image();
                    img.onload = () => resolve(true);
                    img.onerror = () => resolve(false);
                    img.src = localPath;
                });

                if (localExists) {
                    thumbElement.src = localPath;
                    thumbElement.style.visibility = 'visible';
                    thumbElement.classList.remove('hidden');
                    return true;
                }
            } catch (e) {}
            thumbElement.classList.add('hidden');
            return false;
        };

        // 1. Try Online Deezer CDN First (Preserves hosting bandwidth, zero traffic on your server)
        try {
            const query = encodeURIComponent(`${artist} ${title}`);
            const callbackName = 'deezerCallback_' + Math.round(1000000 * Math.random());

            // Create a promise to handle the JSONP response
            const responsePromise = new Promise((resolve, reject) => {
                const timeoutId = setTimeout(() => {
                    cleanup();
                    reject(new Error('JSONP timeout'));
                }, 4000);

                const cleanup = () => {
                    clearTimeout(timeoutId);
                    delete window[callbackName];
                    if (script && script.parentNode) {
                        script.parentNode.removeChild(script);
                    }
                };

                window[callbackName] = (data) => {
                    cleanup();
                    resolve(data);
                };

                const script = document.createElement('script');
                script.src = `https://api.deezer.com/search?q=${query}&output=jsonp&callback=${callbackName}`;
                script.onerror = () => {
                    cleanup();
                    reject(new Error('JSONP load error'));
                };
                document.body.appendChild(script);
            });

            const data = await responsePromise;

            if (data && data.data && data.data.length > 0) {
                let artworkUrl = data.data[0].album.cover_medium || data.data[0].album.cover_small;
                if (artworkUrl) {
                    thumbElement.src = artworkUrl;
                    thumbElement.onload = () => {
                        thumbElement.style.visibility = 'visible';
                        thumbElement.classList.remove('hidden');
                    };
                    thumbElement.onerror = () => {
                        tryFallbackLocal();
                    };
                    return;
                }
            }
            // If Deezer returned no artwork, fallback to local archive
            await tryFallbackLocal();
        } catch (e) {
            // If Deezer API fails, times out, or is offline, fallback to local backup
            await tryFallbackLocal();
        }
    }

    updateNavigationButtons() {
        if (this.isPracticeRandomMode) {
            // Practice Random mode: Show Previous, change Next to Practice Random
            if (this.prevBtn) {
                this.prevBtn.classList.remove('hidden');
                this.prevBtn.style.opacity = '1';
                this.prevBtn.style.cursor = 'pointer';
                this.prevBtn.disabled = false;

                const prevIconSpan = this.prevBtn.querySelector('.icon');
                const prevLabelSpan = this.prevBtn.querySelector('.label');
                if (prevIconSpan) prevIconSpan.textContent = '‹';
                if (prevLabelSpan) prevLabelSpan.textContent = 'Previous';
            }
            if (this.nextBtn) {
                this.nextBtn.classList.remove('hidden');
                this.nextBtn.style.opacity = '1';
                this.nextBtn.style.cursor = 'pointer';
                this.nextBtn.disabled = false;
                this.nextBtn.title = 'Open another random practice song';

                const iconSpan = this.nextBtn.querySelector('.icon');
                const labelSpan = this.nextBtn.querySelector('.label');
                if (iconSpan) iconSpan.innerHTML = '&#127919;'; // Dartboard
                if (labelSpan) labelSpan.textContent = 'Practice';
            }
            return;
        }

        if (this.isRandomMode) {
            // Random mode: Hide Previous, change Next to Random
            if (this.prevBtn) {
                this.prevBtn.classList.add('hidden');
            }
            if (this.nextBtn) {
                this.nextBtn.classList.remove('hidden');
                this.nextBtn.style.opacity = '1';
                this.nextBtn.style.cursor = 'pointer';
                this.nextBtn.disabled = false;
                this.nextBtn.title = 'Open another random song';

                const iconSpan = this.nextBtn.querySelector('.icon');
                const labelSpan = this.nextBtn.querySelector('.label');
                if (iconSpan) iconSpan.textContent = '🎲';
                if (labelSpan) labelSpan.textContent = 'Random';
            }
            return;
        }

        // Normal mode: Show Previous and Next with standard labels
        if (this.prevBtn) {
            this.prevBtn.classList.remove('hidden');
            const prevIconSpan = this.prevBtn.querySelector('.icon');
            const prevLabelSpan = this.prevBtn.querySelector('.label');
            if (prevIconSpan) prevIconSpan.textContent = '‹';
            if (prevLabelSpan) prevLabelSpan.textContent = 'Previous';
        }
        if (this.nextBtn) {
            this.nextBtn.classList.remove('hidden');
            const nextIconSpan = this.nextBtn.querySelector('.icon');
            const nextLabelSpan = this.nextBtn.querySelector('.label');
            if (nextIconSpan) nextIconSpan.textContent = '›';
            if (nextLabelSpan) nextLabelSpan.textContent = 'Next';
            this.nextBtn.title = 'Next song';
        }

        if (!this.currentSongId || this.allSongs.length === 0) {
            this.prevBtn.style.opacity = '0.5';
            this.prevBtn.style.cursor = 'not-allowed';
            this.nextBtn.style.opacity = '0.5';
            this.nextBtn.style.cursor = 'not-allowed';
            return;
        }

        const currentIndex = this.allSongs.findIndex(song => song.id === this.currentSongId);

        // Previous button
        if (currentIndex > 0) {
            this.prevBtn.style.opacity = '1';
            this.prevBtn.style.cursor = 'pointer';
            this.prevBtn.disabled = false;
        } else {
            this.prevBtn.style.opacity = '0.5';
            this.prevBtn.style.cursor = 'not-allowed';
            this.prevBtn.disabled = true;
        }

        // Next button
        if (currentIndex < this.allSongs.length - 1) {
            this.nextBtn.style.opacity = '1';
            this.nextBtn.style.cursor = 'pointer';
            this.nextBtn.disabled = false;
        } else {
            this.nextBtn.style.opacity = '0.5';
            this.nextBtn.style.cursor = 'not-allowed';
            this.nextBtn.disabled = true;
        }
    }

    async toggleFavorite() {
        if (!this.currentSongId || !this.onToggleFavorite) return;
        const newState = await this.onToggleFavorite(this.currentSongId);
        this.updateFavoriteButton(newState);
    }

    updateFavoriteButton(isFavorite) {
        if (!this.favoriteBtn) return;
        const iconSpan = this.favoriteBtn.querySelector('.icon');
        if (iconSpan) {
            iconSpan.textContent = isFavorite ? '⭐' : '☆';
        } else {
            // Fallback for if structure is not yet set up
            this.favoriteBtn.innerHTML = isFavorite ? '⭐' : '☆';
        }
        this.favoriteBtn.title = isFavorite ? 'Remove from favorites' : 'Add to favorites';
        if (isFavorite) {
            this.favoriteBtn.classList.add('favorite-active');
        } else {
            this.favoriteBtn.classList.remove('favorite-active');
        }
    }

    getSimplifyChords(songId) {
        if (!songId) return false;
        return localStorage.getItem(`simplify-chords-${songId}`) === 'true';
    }

    toggleSimplifyChords(songId) {
        if (!songId) return;
        const current = this.getSimplifyChords(songId);
        this.simplifyChords = !current;
        localStorage.setItem(`simplify-chords-${songId}`, this.simplifyChords ? 'true' : 'false');
        
        this.updateSimplifyUI();
        
        // Re-render blocks
        Object.keys(this.sections).forEach(key => {
            const section = this.sections[key];
            this.renderChordBlock(key, section.editInput.value);
        });

        // Update Timeline if active
        this.sendDataToTimeline();
    }

    updateSimplifyUI() {
        if (!this.simplifyBtn) return;
        this.simplifyBtn.classList.toggle('active', !!this.simplifyChords);
        if (this.simplifyChords) {
            this.simplifyBtn.title = 'Chords simplified (click to restore extensions)';
        } else {
            this.simplifyBtn.title = 'Simplify chords (remove extensions)';
        }
        if (this.simplifyToggleBtn) {
            this.simplifyToggleBtn.classList.toggle('active', !!this.simplifyChords);
            const subtitle = this.simplifyToggleBtn.querySelector('.menu-subtitle');
            if (subtitle) {
                subtitle.textContent = this.simplifyChords ? 'Active (extensions removed)' : 'Remove chord extensions';
            }
        }
    }

    /**
     * Transposes all chords of the current song to the key of C Major or A Minor (all white keys).
     * ONLY intended for Keyboard (piano) mode.
     * Displays a 5-second Tip Banner with the recommended physical keyboard transpose value.
     */
    applyWhiteKeysOnly() {
        if (!this.currentSongId) return;
        const song = this.songManager.getSongById(this.currentSongId);
        if (!song) return;

        // 1. Gather all actual chord text currently displayed in the sections
        const sectionKeys = ['verse', 'chorus', 'preChorus', 'bridge'];
        const allText = sectionKeys
            .map(k => (this.sections[k]?.editInput?.value || song[k] || ''))
            .join(' ');

        // Extract individual chords
        const chordMatches = allText.match(/(?:^|[\s,.;:(\[|])([A-G][#b]?(?:m|min|maj|M|dim|aug|sus|add)?[0-9]?(?:sus[24]?|add[29]|maj[79]?|min[79]?|dim[79]?|aug)?[0-9]?(?:\/[A-G][#b]?)?)(?=[\s,.;:)\]|]|$)/g) || [];
        const cleanChords = chordMatches.map(c => c.trim().replace(/^[\s,.;:(\[|]+/, '').replace(/[\s,.;:)\]|]+$/, '')).filter(Boolean);

        // Check if any chord currently has flats or sharps in the name
        const hasAccidentals = cleanChords.some(c => /^[A-G][#b]/.test(c) || /\/[A-G][#b]/.test(c));

        const noteToSemitone = {
            'C': 0, 'C#': 1, 'Db': 1,
            'D': 2, 'D#': 3, 'Eb': 3,
            'E': 4, 'Fb': 4,
            'F': 5, 'F#': 6, 'Gb': 6,
            'G': 7, 'G#': 8, 'Ab': 8,
            'A': 9, 'A#': 10, 'Bb': 10,
            'B': 11, 'Cb': 11
        };

        // 2. Detect musical key directly from the chord progression
        // We evaluate both the opening section (Intro/Verse) and the whole song
        const firstSectionKey = sectionKeys.find(k => (this.sections[k]?.editInput?.value || song[k] || '').trim().length > 0);
        const firstSectionText = firstSectionKey ? (this.sections[firstSectionKey]?.editInput?.value || song[firstSectionKey] || '') : allText;

        let activeKey = null;
        if (typeof KeyDetector !== 'undefined') {
            const detector = new KeyDetector();
            const verseKey = (detector.detectKey(firstSectionText) || '').trim();
            const overallKey = (detector.detectKey(allText) || '').trim();

            if (verseKey && overallKey && verseKey !== overallKey) {
                // The song modulates between sections (e.g. verse in G, ending in A).
                // Prioritize whichever key produces fewer black-key roots in the opening section!
                const calcShift = (k) => {
                    const minor = /m(?!aj)/i.test(k) || /min|-/i.test(k);
                    const rm = k.match(/^([A-Ga-g])([#b]?)/);
                    if (!rm) return 0;
                    const rn = rm[1].toUpperCase() + (rm[2] || '');
                    const rs = noteToSemitone[rn];
                    if (rs === undefined) return 0;
                    const ts = minor ? 9 : 0;
                    let d = (ts - rs + 12) % 12;
                    if (d > 6) d -= 12;
                    return d;
                };

                const countBlackRoots = (text, shift) => {
                    const matches = text.match(/(?:^|[\s,.;:(\[|])([A-G][#b]?)/g) || [];
                    const blackRoots = new Set([1, 3, 6, 8, 10]); // C#, D#, F#, G#, A#
                    let count = 0;
                    matches.forEach(m => {
                        const root = m.trim().replace(/^[\s,.;:(\[|]+/, '');
                        const semi = noteToSemitone[root];
                        if (semi !== undefined) {
                            const newSemi = (semi + shift + 12) % 12;
                            if (blackRoots.has(newSemi)) count++;
                        }
                    });
                    return count;
                };

                const shiftV = calcShift(verseKey);
                const shiftO = calcShift(overallKey);
                const blackV = countBlackRoots(firstSectionText, shiftV);
                const blackO = countBlackRoots(firstSectionText, shiftO);

                activeKey = (blackV <= blackO) ? verseKey : overallKey;
            } else {
                activeKey = verseKey || overallKey;
            }
        }

        // Fallback if KeyDetector returned no key:
        // Prioritize actual chords over the song.key field (which is often inaccurate)
        if (!activeKey) {
            if (cleanChords.length > 0) {
                activeKey = cleanChords[0];
            } else if (song.key && song.key.trim()) {
                activeKey = song.key.trim();
            } else {
                activeKey = 'C';
            }
        }

        const isMinor = /m(?!aj)/i.test(activeKey) || /min|-/i.test(activeKey);
        const rootMatch = activeKey.match(/^([A-Ga-g])([#b]?)/);
        if (!rootMatch) return;
        const rootNote = rootMatch[1].toUpperCase() + (rootMatch[2] || '');

        const rootSemitone = noteToSemitone[rootNote];
        if (rootSemitone === undefined) return;

        // 3. Target white-key root: C (0) for Major, A (9) for Minor
        const targetSemitone = isMinor ? 9 : 0;

        // Calculate semitone shift for the chord chart
        let diff = (targetSemitone - rootSemitone + 12) % 12;
        if (diff > 6) {
            diff -= 12;
        }

        // Safety check: If chords have accidentals but diff turned out to be 0:
        // scan candidate offsets to find one that eliminates accidentals
        if (hasAccidentals && diff === 0) {
            const candidateOffsets = [-1, 1, -2, 2, -3, 3, -4, 4, -5, 5, 6];
            for (const t of candidateOffsets) {
                const stillHasAcc = cleanChords.some(chord => {
                    const match = chord.match(/^([A-G][#b]?)/);
                    if (!match) return false;
                    const semi = noteToSemitone[match[1]];
                    if (semi === undefined) return false;
                    const newSemi = (semi + t + 12) % 12;
                    return [1, 3, 6, 8, 10].includes(newSemi);
                });
                if (!stillHasAcc) {
                    diff = t;
                    break;
                }
            }
        }

        // 4. Apply transposition if needed
        if (diff !== 0) {
            this.transposeChords(diff);
        }

        // Also activate simplifyChords so extensions are simplified to clean triads
        this.simplifyChords = true;
        localStorage.setItem(`simplify-chords-${this.currentSongId}`, 'true');
        this.updateSimplifyUI();

        // Re-render blocks with simplified chord names
        Object.keys(this.sections).forEach(key => {
            const section = this.sections[key];
            if (section && section.editInput) {
                this.renderChordBlock(key, section.editInput.value);
            }
        });

        this.sendDataToTimeline();

        // 5. Calculate hardware keyboard transpose value
        const keyboardTranspose = -diff;
        let transposeDisplay;
        if (keyboardTranspose > 0) {
            transposeDisplay = `+${keyboardTranspose}`;
        } else if (keyboardTranspose < 0) {
            transposeDisplay = `${keyboardTranspose}`;
        } else {
            transposeDisplay = '0';
        }

        // 6. Check if any chords in the song still contain black keys
        // (due to modal chords, borrowed chords, or key modulations)
        const hasBlackKeys = (chord) => {
            if (!chord) return false;
            const parts = chord.split('/');
            for (const part of parts) {
                const clean = part.trim();
                // 1. Any sharp or flat in the root note
                if (/^[A-G][#b]/.test(clean)) return true;
                // 2. Chords on natural roots that contain black keys:
                // Major triads with sharps: D, E, A, B
                if (/^(D|E|A|B)(?:[0-9]|maj|M|add|\(|$)/i.test(clean) && !/^(D|E|A|B)m(?!aj)/i.test(clean)) return true;
                // Minor triads with flats: Cm, Fm, Gm, Bm (Bm has F#)
                if (/^(C|F|G|B)m/i.test(clean)) return true;
                // Dim/aug chords that introduce accidentals
                if (/^(C|D|E|F|G|A)dim/i.test(clean)) return true;
                if (/^[A-G]aug/i.test(clean)) return true;
                if (/^F7/i.test(clean)) return true;
                if (/^Gmaj7/i.test(clean)) return true;
            }
            return false;
        };

        const stillHasBlackKeys = cleanChords.some(c => {
            const transposed = this.chordParser ? this.chordParser.transpose(c, diff) : c;
            return hasBlackKeys(transposed);
        });

        // 7. Show the Tip Banner
        const modalWarningHtml = `<div class="tip-banner-modal-note" style="margin-top:8px;background:linear-gradient(135deg,#7e22ce 0%,#9333ea 50%,#a855f7 100%);border:1px solid rgba(255,255,255,0.45);border-radius:8px;padding:7px 12px;display:flex;align-items:center;gap:8px;color:#ffffff;font-size:0.88rem;font-weight:500;box-shadow:0 4px 14px rgba(126,34,206,0.4);"><span style="font-size:1.1rem;line-height:1;flex-shrink:0;">⚠️</span><span>This song has a modal chord structure or key modulation, so it cannot be completely transposed to only white keys.</span></div>`;

        let tipHtml;
        if (keyboardTranspose === 0) {
            tipHtml = stillHasBlackKeys
                ? `Playing along? Most chords are on white keys.${modalWarningHtml}`
                : `Playing along? All chords are already on white keys!`;
        } else {
            tipHtml = `Playing along? Use Transpose <span class="tip-badge">${transposeDisplay}</span> on your keyboard to match the song.`;
            if (stillHasBlackKeys) {
                tipHtml += modalWarningHtml;
            }
        }

        this.showTipBanner(tipHtml, 10000);
    }

    /**
     * Shows a reusable floating tip banner at the top of the Song Detail body.
     * @param {string} htmlContent - Banner message HTML
     * @param {number} duration - Auto-dismiss timeout in ms (default 5000)
     */
    showTipBanner(htmlContent, duration = 5000) {
        if (!this.tipBanner || !this.tipBannerText) return;

        if (this.tipBannerTimer) {
            clearTimeout(this.tipBannerTimer);
            this.tipBannerTimer = null;
        }

        this.tipBannerText.innerHTML = htmlContent;
        this.tipBanner.classList.remove('hiding');
        this.tipBanner.classList.remove('hidden');

        if (duration > 0) {
            this.tipBannerTimer = setTimeout(() => {
                this.hideTipBanner();
            }, duration);
        }
    }

    /**
     * Hides the tip banner with a smooth exit animation.
     */
    hideTipBanner() {
        if (!this.tipBanner) return;

        if (this.tipBannerTimer) {
            clearTimeout(this.tipBannerTimer);
            this.tipBannerTimer = null;
        }

        if (!this.tipBanner.classList.contains('hidden')) {
            this.tipBanner.classList.add('hiding');
            setTimeout(() => {
                if (this.tipBanner) {
                    this.tipBanner.classList.add('hidden');
                    this.tipBanner.classList.remove('hiding');
                }
            }, 300);
        }
    }

    /**
     * Resets chords and key back to their original unmodified state,
     * disables simplify chords, and dismisses any active tip banner.
     */
    resetToNormal() {
        if (!this.currentSongId) return;

        // 1. Turn off simplify chords if active
        if (this.simplifyChords) {
            this.simplifyChords = false;
            localStorage.setItem(`simplify-chords-${this.currentSongId}`, 'false');
            this.updateSimplifyUI();
        }

        // 2. Restore original section chords and key from originalSongData if available
        if (this.originalSongData) {
            const sectionKeys = ['verse', 'chorus', 'preChorus', 'bridge'];
            sectionKeys.forEach(key => {
                const section = this.sections[key];
                if (section && section.editInput) {
                    const originalText = this.originalSongData[key] || '';
                    section.editInput.value = originalText;
                    this.renderChordBlock(key, originalText);
                }
            });

            if (this.originalSongData.key) {
                this.songManager.updateSong(this.currentSongId, { key: this.originalSongData.key });
                this.updateKeyDisplay();
            }
        } else if (this.transposeOffset !== 0) {
            // Fallback: reverse transpose offset
            this.transposeChords(-this.transposeOffset);
        }

        this.transposeOffset = 0;

        // 3. Dismiss any active tip banner
        this.hideTipBanner();

        // 4. Sync with timeline and check for changes
        this.sendDataToTimeline();
        this.checkForChanges();
    }

    simplifyChord(name) {
        if (!name) return "";
        let baseChord = name.split('/')[0].trim();
        const match = baseChord.match(/^([A-G][b#]?(?:m(?!a))?)/);
        if (match) return match[1];
        return baseChord.replace(/\d+$/, '').replace(/maj$/i, '').replace(/add$/i, '');
    }


    async cycleAbility() {
        if (!this.currentSongId) return;
        const song = this.songManager.getSongById(this.currentSongId);
        if (!song) return;

        const currentValue = this.currentAbilityValue || 0;
        const newValue = (currentValue + 1) % 4; // Cycle 0, 1, 2, 3
        
        this.updateAbilityStars(newValue);

        if (this.originalSongData) {
            this.originalSongData.performAbility = newValue;
        }

        try {
            const canEdit = this.songManager.canEditPublicSong(song);
            if (song.isPublic && !canEdit) {
                console.log('SongDetailModal: Detected public song ability rating - creating private copy...');
                await this.forkCurrentSong({ performAbility: newValue });
            } else {
                await this.songManager.updateSong(this.currentSongId, { performAbility: newValue });
                if (this.onUpdate) {
                    this.onUpdate();
                }
            }
        } catch (error) {
            console.error('Error saving performAbility:', error);
        }
    }

    updateAbilityStars(value) {
        this.currentAbilityValue = parseInt(value) || 0;
        this.abilityStars.forEach((star, index) => {
            if (index < this.currentAbilityValue) {
                star.classList.add('active');
            } else {
                star.classList.remove('active');
            }
        });
    }

    setPracticeState(isActive) {
        if (!this.practiceBtn) return;
        if (isActive) {
            this.practiceBtn.classList.add('practice-active');
        } else {
            this.practiceBtn.classList.remove('practice-active');
        }
    }

    openYouTubeUrlModal() {
        if (!this.youtubeUrlModal || !this.currentSongId) return;

        const song = this.songManager.getSongById(this.currentSongId);
        if (!song) return;

        this.updateAlertBadges();

        // Set current values in inputs
        if (this.youtubeUrlInput) {
            this.youtubeUrlInput.value = song.youtubeUrl || '';
            this.updateYouTubeSearchBtnVisibility();
        }

        if (this.patchDetailsInput) {
            this.patchDetailsInput.value = song.patchDetails || '';
        }

        if (this.practiceCountInput) {
            this.practiceCountInput.value = (song.practiceCount !== undefined && song.practiceCount !== null) ? song.practiceCount.toString() : '0';
        }
        if (this.lyricOffsetInput) {
            this.lyricOffsetInput.value = song.lyricOffset || '';
        }
        if (this.songYearInput) {
            this.songYearInput.value = song.year || '';
        }

        if (this.songCreatorInput) {
            let creatorText = 'Unknown';
            if (song.submittedBy) {
                if (song.submittedBy === '9oAEJa3dqsPKSAGrQdgOMxwZiNk2') {
                    creatorText = 'Jared';
                } else {
                    const currentUser = this.songManager.firebaseManager ? this.songManager.firebaseManager.getCurrentUser() : null;
                    if (currentUser && song.submittedBy === currentUser.uid) {
                        creatorText = currentUser.displayName || 'You';
                    } else {
                        let foundUser = null;
                        if (window.appInstance && window.appInstance.profileModal && window.appInstance.profileModal.cachedUsers) {
                            foundUser = window.appInstance.profileModal.cachedUsers.find(u => u.uid === song.submittedBy);
                        }
                        if (foundUser) {
                            creatorText = foundUser.displayName || foundUser.name || 'Member';
                        } else {
                            creatorText = 'Member';
                        }
                    }
                }
            } else {
                creatorText = 'System Default';
            }
            this.songCreatorInput.value = creatorText;
        }

        const abilityValue = song.performAbility || 0;
        this.updateAbilityStars(abilityValue);

        if (this.fullLyricsInput) {
            this.fullLyricsInput.value = song.fullLyrics || '';
        }

        if (this.lyricsStatusText) {
            const hasLyrics = song.fullLyrics && song.fullLyrics.trim() !== '';
            this.lyricsStatusText.style.display = hasLyrics ? 'block' : 'none';
        }

        // Populate genre selection
        this.selectedGenres = Array.isArray(song.genre) 
            ? [...song.genre] 
            : (song.genre ? [song.genre] : []);
        this.updateGenreChipsUI();

        // Show modal
        this.youtubeUrlModal.classList.remove('hidden');
        if (window.appInstance) {
            window.appInstance.pushModalState('youtubeUrl', () => {
                this._reallyCloseYouTubeUrlModal();
            });
        }


    }

    closeYouTubeUrlModal() {
        if (window.appInstance) {
            window.appInstance.popModalState('youtubeUrl');
        } else {
            if (this.youtubeUrlModal) {
                this.youtubeUrlModal.classList.add('hidden');
            }
        }
    }

    _reallyCloseYouTubeUrlModal() {
        if (this.youtubeUrlModal) {
            this.youtubeUrlModal.classList.add('hidden');
        }
        // ONLY clear fields that are truly temporary and unique to this modal's entry state
        if (this.chordJsonInput) {
            this.chordJsonInput.value = '';
        }
        // NOTE: We do NOT clear youtubeUrlInput, patchDetailsInput, etc.
        // as they should reflect the current song's state in the UI.
    }

    updateYouTubeSearchBtnVisibility() {
        if (!this.youtubeSearchBtn || !this.youtubeUrlInput) return;
        const hasContent = this.youtubeUrlInput.value.trim() !== '';
        if (hasContent) {
            this.youtubeSearchBtn.classList.add('hidden');
        } else {
            this.youtubeSearchBtn.classList.remove('hidden');
        }
    }

    updateGenreChipsUI() {
        const chips = this.youtubeUrlModal ? this.youtubeUrlModal.querySelectorAll('.genre-chip') : [];
        const limitReached = this.selectedGenres && this.selectedGenres.length >= 2;
        chips.forEach(chip => {
            const genre = chip.getAttribute('data-genre');
            const isActive = this.selectedGenres && this.selectedGenres.includes(genre);
            if (isActive) {
                chip.classList.add('active');
                chip.classList.remove('disabled');
            } else {
                chip.classList.remove('active');
                if (limitReached) {
                    chip.classList.add('disabled');
                } else {
                    chip.classList.remove('disabled');
                }
            }
        });
    }

    searchYouTubeForCurrentSong() {
        if (!this.currentSongId) return;
        const song = this.songManager.getSongById(this.currentSongId);
        if (!song) return;

        const artist = song.artist || '';
        const title = song.title || '';
        // Create optimized search query: Artist - Title
        const query = encodeURIComponent(`${artist} - ${title}`).replace(/%20/g, '+');
        const searchUrl = `https://www.youtube.com/results?search_query=${query}`;

        window.open(searchUrl, '_blank');
    }

    async saveYouTubeUrl() {
        if (!this.currentSongId) {
            return;
        }

        const song = this.songManager.getSongById(this.currentSongId);
        const externalUrl = song ? (song.externalUrl || '') : '';
        const youtubeUrl = this.youtubeUrlInput ? this.youtubeUrlInput.value.trim() : '';
        const originalYoutubeUrl = this.originalSongData ? (this.originalSongData.youtubeUrl || '') : '';

        const performSave = async () => {
            const updates = {
                youtubeUrl: youtubeUrl
            };

            if (this.patchDetailsInput) {
                updates.patchDetails = this.patchDetailsInput.value.trim();
            }
            if (this.practiceCountInput) {
                let practiceCount = this.practiceCountInput.value.trim();
                if (practiceCount === '') practiceCount = '0';
                updates.practiceCount = practiceCount;
            }
            if (this.lyricOffsetInput) {
                updates.lyricOffset = parseFloat(this.lyricOffsetInput.value) || 0;
            }
            if (this.currentAbilityValue !== undefined) {
                updates.performAbility = this.currentAbilityValue;
            }
            if (this.fullLyricsInput) {
                updates.fullLyrics = this.fullLyricsInput.value.trim();
            }
            if (this.selectedGenres) {
                updates.genre = this.selectedGenres;
            }
            if (this.songYearInput) {
                let yearVal = this.songYearInput.value.trim();
                if (yearVal !== '') {
                    yearVal = yearVal.replace(/\D/g, '').substring(0, 4);
                }
                updates.year = yearVal;
            }

            await this.songManager.updateSong(this.currentSongId, updates);
            this.finalizeSave(youtubeUrl, externalUrl);
        };

        // Check if YouTube URL has changed and show warning, but only when there are actual chords on the timeline
        const hasChords = song && song.chordData && Array.isArray(song.chordData.chords) && song.chordData.chords.length > 0;
        if (youtubeUrl !== originalYoutubeUrl && originalYoutubeUrl !== '' && hasChords) {
            if (window.appInstance && window.appInstance.confirmationModal) {
                window.appInstance.confirmationModal.show(
                    'YouTube URL Changed',
                    'Changing this will affect the timing of the lyrics and chords on the Chord Timeline. These might not be in Sync anymore, please check',
                    () => performSave(),
                    null,
                    'Update Anyway',
                    'Cancel',
                    'warning'
                );
            } else {
                if (confirm('Changing this will affect the timing of the lyrics and chords on the Chord Timeline. These might not be in Sync anymore, please check')) {
                    performSave();
                }
            }
        } else {
            performSave();
        }
    }

    finalizeSave(youtubeUrl, externalUrl) {
        // Update originalSongData to current saved values so they become the new baseline
        const savedSong = this.songManager.getSongById(this.currentSongId);
        if (savedSong) {
            this.originalSongData = {
                artist: savedSong.artist || '',
                title: savedSong.title || '',
                verse: savedSong.verse || '',
                verseTitle: savedSong.verseTitle !== undefined ? savedSong.verseTitle : 'Block 1',
                verseCue: savedSong.verseCue || '',
                preChorus: savedSong.preChorus || '',
                preChorusTitle: savedSong.preChorusTitle !== undefined ? savedSong.preChorusTitle : 'Block 3',
                preChorusCue: savedSong.preChorusCue || '',
                chorus: savedSong.chorus || '',
                chorusTitle: savedSong.chorusTitle !== undefined ? savedSong.chorusTitle : 'Block 2',
                chorusCue: savedSong.chorusCue || '',
                bridge: savedSong.bridge || '',
                bridgeTitle: savedSong.bridgeTitle !== undefined ? savedSong.bridgeTitle : 'Block 4',
                bridgeCue: savedSong.bridgeCue || '',
                key: savedSong.key || '',
                tempo: savedSong.tempo || (savedSong.chordData ? savedSong.chordData.tempo : '') || '',
                youtubeUrl: savedSong.youtubeUrl || '',
                fullLyrics: savedSong.fullLyrics || '',
                patchDetails: savedSong.patchDetails || '',
                practiceCount: savedSong.practiceCount !== undefined ? savedSong.practiceCount.toString() : '0',
                lyricOffset: savedSong.lyricOffset || 0,
                performAbility: savedSong.performAbility || 0,
                songNotes: savedSong.songNotes || '',
                year: savedSong.year || ''
            };
        }

        // Reset change tracking
        this.hasUnsavedChanges = false;
        if (this.saveBtn) {
            this.saveBtn.classList.add('hidden');
        }

        // Update Key Display in Footer
        this.updateKeyDisplay();

        // Update buttons state
        this.updateYouTubeButton(youtubeUrl, externalUrl);
        this.updateYouTubePlayButton(youtubeUrl);
        this.updateExternalUrlButton(externalUrl);
        this.updateAlertBadges();

        this.closeYouTubeUrlModal();

        // Notify parent to refresh table
        if (this.onUpdate && typeof this.onUpdate === 'function') {
            this.onUpdate();
        }
    }

    updateAlertBadges() {
        if (!this.currentSongId) return;
        const song = this.songManager.getSongById(this.currentSongId);
        if (!song) return;

        const hasYoutube = song.youtubeUrl && song.youtubeUrl.trim() !== '';
        const hasLyrics = (song.fullLyrics && song.fullLyrics.trim() !== '') || (song.lyrics && song.lyrics.trim() !== '');

        // 1. Settings icon (Edit Song Details button) badge: visible if NO YouTube OR NO Lyrics
        const detailsBadge = document.getElementById('songDetailDetailsAlertBadge');
        if (detailsBadge) {
            if (!hasYoutube || !hasLyrics) {
                detailsBadge.classList.remove('hidden');
            } else {
                detailsBadge.classList.add('hidden');
            }
        }

        // 2. YouTube URL input badge: visible if NO YouTube URL
        const youtubeBadge = document.getElementById('youtubeUrlAlertBadge');
        if (youtubeBadge) {
            if (!hasYoutube) {
                youtubeBadge.classList.remove('hidden');
            } else {
                youtubeBadge.classList.add('hidden');
            }
        }

        // 3. Edit Lyrics button badge: visible if NO Lyrics
        const lyricsBadge = document.getElementById('lyricsAlertBadge');
        if (lyricsBadge) {
            if (!hasLyrics) {
                lyricsBadge.classList.remove('hidden');
            } else {
                lyricsBadge.classList.add('hidden');
            }
        }
    }

    /**
     * Updates the key display in the footer
     */
    updateKeyDisplay() {
        if (!this.keyDisplay || !this.currentSongId) return;

        const song = this.songManager.getSongById(this.currentSongId);
        if (!song) {
            this.keyDisplay.textContent = '';
            return;
        }

        let keyText = song.key || '';

        const formattedKey = this.formatKeyText(keyText);
        this.keyDisplay.textContent = formattedKey;

        const container = this.keyDisplay.closest('.song-detail-key-badge');
        if (container) {
            container.style.display = 'inline-flex';
            container.classList.remove('hidden');
        }

        // Update overall container visibility
        this.updateLeftBadgesVisibility();
    }

    /**
     * Updates the BPM display in the footer
     */
    updateBpmDisplay() {
        if (!this.bpmDisplay || !this.currentSongId) return;

        const song = this.songManager.getSongById(this.currentSongId);
        if (!song) {
            this.bpmDisplay.textContent = '';
            return;
        }

        const bpmText = song.tempo || (song.chordData && song.chordData.tempo ? song.chordData.tempo : '') || '';
        this.bpmDisplay.textContent = bpmText ? Math.round(bpmText) : '';

        // Update badge visibility
        const container = this.bpmDisplay.closest('.song-detail-bpm-badge');
        if (container) {
            container.style.display = 'inline-flex';
            container.classList.remove('hidden');
        }

        // Update overall container visibility
        this.updateLeftBadgesVisibility();
    }

    /**
     * Helper to hide the badges container if neither key nor bpm is present
     */
    updateLeftBadgesVisibility() {
        const leftBadges = document.querySelector('.song-detail-left-badges');
        if (!leftBadges) return;

        // Always show the badges container in the detail modal so user can add missing key/bpm
        leftBadges.style.display = 'flex';
        leftBadges.classList.remove('hidden');
    }

    updateYouTubeButton(youtubeUrl, externalUrl) {
        if (!this.youtubeBtn) return;

        const labelSpan = this.youtubeBtn.querySelector('.label');
        const hasAnyUrl = (youtubeUrl && youtubeUrl.trim()) || (externalUrl && externalUrl.trim());

        if (hasAnyUrl) {
            this.youtubeBtn.classList.add('youtube-active');
            this.youtubeBtn.title = 'Edit song details';
            if (labelSpan) {
                labelSpan.textContent = 'Details';
            }
        } else {
            this.youtubeBtn.classList.remove('youtube-active');
            this.youtubeBtn.title = 'Edit song details';
            if (labelSpan) {
                labelSpan.textContent = 'Details';
            }
        }
    }

    updateYouTubePlayButton(youtubeUrl) {
        if (!this.youtubePlayBtn) return;

        if (youtubeUrl && youtubeUrl.trim()) {
            this.youtubePlayBtn.classList.remove('hidden');
        } else {
            this.youtubePlayBtn.classList.add('hidden');
        }
    }

    updateExternalUrlButton(externalUrl) {
        if (!this.externalUrlBtn) return;

        if (externalUrl && externalUrl.trim()) {
            this.externalUrlBtn.classList.remove('hidden');
        } else {
            this.externalUrlBtn.classList.add('hidden');
        }
    }

    openExternalUrl() {
        if (!this.currentSongId) return;

        const song = this.songManager.getSongById(this.currentSongId);
        if (song && song.externalUrl) {
            let url = song.externalUrl;
            if (!url.startsWith('http://') && !url.startsWith('https://')) {
                url = 'https://' + url;
            }
            window.open(url, '_blank');
        }
    }

    get transposeOffset() {
        return this._transposeOffset || 0;
    }

    set transposeOffset(value) {
        this._transposeOffset = value;
        this.updateTransposeBadge();
    }

    /**
     * Shows a red badge on the Transpose toolbar button with the current
     * number of semitones transposed (e.g. +1, -2). Hidden when 0.
     */
    updateTransposeBadge() {
        const btn = this.transposeBtn;
        if (!btn) return;
        let badge = btn.querySelector('.transpose-offset-badge');
        const offset = this._transposeOffset || 0;
        if (offset === 0) {
            if (badge) badge.style.display = 'none';
            return;
        }
        if (!badge) {
            btn.style.position = 'relative';
            badge = document.createElement('span');
            badge.className = 'transpose-offset-badge';
            badge.style.cssText = 'position:absolute;top:-6px;right:-6px;min-width:18px;height:18px;padding:0 4px;box-sizing:border-box;border-radius:9px;background:#ef4444;color:#fff;font-size:11px;font-weight:700;line-height:18px;text-align:center;pointer-events:none;box-shadow:0 1px 3px rgba(0,0,0,0.4);z-index:2;';
            btn.appendChild(badge);
        }
        badge.textContent = offset > 0 ? `+${offset}` : `${offset}`;
        badge.style.display = '';
    }

    transposeChords(semitones) {
        if (!this.currentSongId) return;

        // Mapping van noten naar semitones en terug
        const noteToSemitone = {
            'C': 0, 'C#': 1, 'Db': 1,
            'D': 2, 'D#': 3, 'Eb': 3,
            'E': 4, 'Fb': 4,
            'F': 5, 'F#': 6, 'Gb': 6,
            'G': 7, 'G#': 8, 'Ab': 8,
            'A': 9, 'A#': 10, 'Bb': 10,
            'B': 11, 'Cb': 11
        };

        const semitoneToNote = {
            0: ['C'],
            1: ['C#', 'Db'],
            2: ['D'],
            3: ['D#', 'Eb'],
            4: ['E'],
            5: ['F'],
            6: ['F#', 'Gb'],
            7: ['G'],
            8: ['G#', 'Ab'],
            9: ['A'],
            10: ['A#', 'Bb'],
            11: ['B']
        };

        // Functie om een enkel akkoord te transponeeren
        const transposeSingleChord = (chord) => {
            if (!chord || typeof chord !== 'string') return chord;

            // Match root note (met optionele sharp/flat)
            const rootMatch = chord.match(/^([A-Ga-g])([#b]?)/);
            if (!rootMatch) return chord;

            const rootNote = rootMatch[1].toUpperCase();
            const accidental = rootMatch[2];
            const rootKey = rootNote + accidental;

            const rootSemitone = noteToSemitone[rootKey];
            if (rootSemitone === undefined) return chord;

            // Bereken nieuwe semitone
            let newSemitone = (rootSemitone + semitones + 12) % 12;

            // Kies de notenaam (voorkeur voor dezelfde accidental als origineel, anders de eerste optie)
            const newNoteOptions = semitoneToNote[newSemitone];
            let newNote;
            if (accidental === '#') {
                newNote = newNoteOptions.find(n => n.includes('#')) || newNoteOptions[0];
            } else if (accidental === 'b') {
                newNote = newNoteOptions.find(n => n.includes('b')) || newNoteOptions[0];
            } else {
                // Gebruik de eerste optie, maar probeer consistent te blijven
                newNote = newNoteOptions[0];
            }

            // Vervang de root note in het akkoord
            const suffix = chord.slice(rootMatch[0].length);
            return newNote + suffix;
        };

        // Functie om een hele chord string te transponeeren
        const transposeChordString = (chordString) => {
            if (!chordString || typeof chordString !== 'string') return chordString;

            // Pattern om akkoorden te vinden (inclusief accidentals en suffixes)
            // Strict pattern: Capitalized root, delimiters boundaries (including '|'), strictly valid suffixes
            const chordPattern = /(^|[\s,.;:(\[|])([A-G][#b]?(?:m|min|maj|M|dim|aug|sus|add)?(?:[0-9]|sus[24]?|add[29]|maj[79]?|min[79]?|dim[79]?|aug|°|ø)*(?:\/[A-G][#b]?)?)(?=$|[\s,.;:)\]|])/g;

            return chordString.replace(chordPattern, (match, prefix, chord) => {
                let newChord;
                // Voor slash chords (bijv. C/G), transponeer beide delen
                if (chord.includes('/')) {
                    const parts = chord.split('/');
                    const root = transposeSingleChord(parts[0]);
                    const bass = transposeSingleChord(parts[1]);
                    newChord = root + '/' + bass;
                } else {
                    newChord = transposeSingleChord(chord);
                }
                return prefix + newChord;
            });
        };

        // Transpose all sections
        const sectionsToTranspose = ['verse', 'chorus', 'preChorus', 'bridge'];
        let hasChanges = false;

        sectionsToTranspose.forEach(sectionKey => {
            const section = this.sections[sectionKey];
            if (section && section.editInput) {
                const currentText = section.editInput.value || '';
                if (currentText.trim()) {
                    const transposedText = transposeChordString(currentText);
                    if (transposedText !== currentText) {
                        section.editInput.value = transposedText;
                        this.renderChordBlock(sectionKey, transposedText);
                        hasChanges = true;
                    }
                }
            }
        });

        // Transponeer ook de toonsoort (key) als die bestaat
        const song = this.songManager.getSongById(this.currentSongId);
        if (song && song.key && song.key.trim()) {
            const transposedKey = transposeSingleChord(song.key.trim());
            if (transposedKey !== song.key.trim()) {
                // Update de key in de song (direct opslaan omdat key een metadata veld is)
                this.songManager.updateSong(this.currentSongId, { key: transposedKey });
                // Update de key display
                this.updateKeyDisplay();
                // Update originalSongData zodat change tracking correct blijft
                if (this.originalSongData) {
                    this.originalSongData.key = transposedKey;
                }
                hasChanges = true;
            }
        }

        if (hasChanges) {
            // Markeer als gewijzigd
            this.checkForChanges();
            this.transposeOffset += semitones;
            this.sendDataToTimeline();
        }
    }

    discardChanges() {
        if (!this.currentSongId || !this.originalSongData) return;

        // Reload original song data
        const song = this.songManager.getSongById(this.currentSongId);
        if (!song) return;

        // Restore original values
        if (this.artistElement) {
            const artistText = this.originalSongData.artist || '';
            this.artistElement.textContent = artistText;
            if (!artistText.trim()) {
                this.artistElement.classList.add('empty-field');
                this.artistElement.dataset.placeholder = 'Artist';
            } else {
                this.artistElement.classList.remove('empty-field');
                this.artistElement.removeAttribute('data-placeholder');
            }
        }
        if (this.titleElement) {
            const titleText = this.originalSongData.title || '';
            this.titleElement.textContent = titleText;
            if (!titleText.trim()) {
                this.titleElement.classList.add('empty-field');
                this.titleElement.dataset.placeholder = 'Song Title';
            } else {
                this.titleElement.classList.remove('empty-field');
                this.titleElement.removeAttribute('data-placeholder');
            }
        }
        if (this.sections.verse?.editInput) {
            const val = this.originalSongData.verse || '';
            this.sections.verse.editInput.value = val;
            this.renderChordBlock('verse', val);
            if (this.sections.verse.title) {
                this.sections.verse.title.textContent = this.originalSongData.verseTitle !== undefined ? this.originalSongData.verseTitle : 'Block 1';
            }
            if (this.sections.verse.cue) {
                this.sections.verse.cue.value = this.originalSongData.verseCue || '';
            }
        }
        if (this.sections.preChorus?.editInput) {
            const val = this.originalSongData.preChorus || '';
            this.sections.preChorus.editInput.value = val;
            this.renderChordBlock('preChorus', val);
            if (this.sections.preChorus.title) {
                this.sections.preChorus.title.textContent = this.originalSongData.preChorusTitle !== undefined ? this.originalSongData.preChorusTitle : 'Block 3';
            }
            if (this.sections.preChorus.cue) {
                this.sections.preChorus.cue.value = this.originalSongData.preChorusCue || '';
            }
        }
        if (this.sections.chorus?.editInput) {
            const val = this.originalSongData.chorus || '';
            this.sections.chorus.editInput.value = val;
            this.renderChordBlock('chorus', val);
            if (this.sections.chorus.title) {
                this.sections.chorus.title.textContent = this.originalSongData.chorusTitle !== undefined ? this.originalSongData.chorusTitle : 'Block 2';
            }
            if (this.sections.chorus.cue) {
                this.sections.chorus.cue.value = this.originalSongData.chorusCue || '';
            }
        }
        if (this.sections.bridge?.editInput) {
            const val = this.originalSongData.bridge || '';
            this.sections.bridge.editInput.value = val;
            this.renderChordBlock('bridge', val);
            if (this.sections.bridge.title) {
                this.sections.bridge.title.textContent = this.originalSongData.bridgeTitle !== undefined ? this.originalSongData.bridgeTitle : 'Block 4';
            }
            if (this.sections.bridge.cue) {
                this.sections.bridge.cue.value = this.originalSongData.bridgeCue || '';
            }
        }
        if (this.keyDisplay) {
            this.keyDisplay.textContent = this.originalSongData.key || '';
            this.updateKeyDisplay(); // To handle badge visibility
        }
        if (this.bpmDisplay) {
            const origTempo = this.originalSongData.tempo || '';
            this.bpmDisplay.textContent = origTempo ? Math.round(Number(origTempo)) : '';
            this.updateBpmDisplay();
        }

        // Restore Full Lyrics in UI
        if (this.fullLyricsInput) {
            this.fullLyricsInput.value = this.originalSongData.fullLyrics || '';
            if (this.lyricsStatusText) {
                const hasLyrics = this.fullLyricsInput.value.trim() !== '';
                this.lyricsStatusText.style.display = hasLyrics ? 'block' : 'none';
            }
        }

        // Restore perform ability stars
        if (this.originalSongData) {
            this.currentAbilityValue = this.originalSongData.performAbility || 0;
            this.updateAbilityStars(this.currentAbilityValue);
        }

        // Restore other setting inputs
        if (this.songYearInput) {
            this.songYearInput.value = song.year || '';
        }
        if (this.patchDetailsInput) {
            this.patchDetailsInput.value = song.patchDetails || '';
        }
        if (this.practiceCountInput) {
            this.practiceCountInput.value = (song.practiceCount !== undefined && song.practiceCount !== null) ? song.practiceCount.toString() : '0';
        }
        if (this.lyricOffsetInput) {
            this.lyricOffsetInput.value = song.lyricOffset || '';
        }

        // Reset change tracking
        this.hasUnsavedChanges = false;
        this.originalSongData = null;

        // Hide save button
        if (this.saveBtn) {
            this.saveBtn.classList.add('hidden');
        }

        // Exit edit mode and remove chord buttons
        document.querySelectorAll('.editable-field[contenteditable="true"]').forEach(el => {
            el.setAttribute('contenteditable', 'false');
            el.classList.remove('editing');
            // Remove chord buttons
            const section = el.closest('.song-chord-section');
            if (section) {
                const chordBtn = section.querySelector('.chord-modal-btn-detail');
                if (chordBtn) {
                    chordBtn.remove();
                }
            }
        });
    }

    async hide(fromPopState = false) {
        if (!fromPopState && this._isHidingLocked) return;

        // If we are hiding NOT from a popstate event, we need to clean up the history stack
        if (!fromPopState && window.appInstance) {
            this._isHidingLocked = true;
            window.appInstance.popModalState('songDetail');
            setTimeout(() => { this._isHidingLocked = false; }, 300);
            return; // popModalState will trigger history.back() which triggers this hide(true)
        }

        this._isHidingLocked = false;
        this._timelinePositions = {};

        const songIdToCheck = this.currentSongId;
        const originalDataSnapshot = this.originalSongData ? { ...this.originalSongData } : null;

        // Check for unsaved changes before closing
        if (this.hasUnsavedChanges) {
            const shouldSave = await this.showUnsavedChangesDialog();
            if (shouldSave) {
                await this.saveChanges();
            } else {
                this.discardChanges();

                // If this was a new empty song and user cancelled, delete it
                if (songIdToCheck && originalDataSnapshot) {
                    const isSongEmpty = !originalDataSnapshot.artist?.trim() &&
                        !originalDataSnapshot.title?.trim() &&
                        !originalDataSnapshot.verse?.trim() &&
                        !originalDataSnapshot.verseCue?.trim() &&
                        !originalDataSnapshot.chorus?.trim() &&
                        !originalDataSnapshot.chorusCue?.trim() &&
                        !originalDataSnapshot.preChorus?.trim() &&
                        !originalDataSnapshot.preChorusCue?.trim() &&
                        !originalDataSnapshot.bridge?.trim() &&
                        !originalDataSnapshot.bridgeCue?.trim();

                    if (isSongEmpty) {
                        // Delete the empty song
                        await this.songManager.deleteSong(songIdToCheck);
                        // Notify parent to refresh table
                        if (this.onUpdate) {
                            this.onUpdate();
                        }
                    }
                }
            }
        } else {
            // Even if no changes were made, check if it's an empty new song
            if (songIdToCheck && originalDataSnapshot) {
                const isSongEmpty = !originalDataSnapshot.artist?.trim() &&
                    !originalDataSnapshot.title?.trim() &&
                    !originalDataSnapshot.verse?.trim() &&
                    !originalDataSnapshot.verseCue?.trim() &&
                    !originalDataSnapshot.chorus?.trim() &&
                    !originalDataSnapshot.chorusCue?.trim() &&
                    !originalDataSnapshot.preChorus?.trim() &&
                    !originalDataSnapshot.preChorusCue?.trim() &&
                    !originalDataSnapshot.bridge?.trim() &&
                    !originalDataSnapshot.bridgeCue?.trim();

                if (isSongEmpty) {
                    // Delete the empty song
                    await this.songManager.deleteSong(songIdToCheck);
                    // Notify parent to refresh table
                    if (this.onUpdate) {
                        this.onUpdate();
                    }
                }
            }
        }

        this.modal.classList.add('hidden');
        
        // Ensure all floating menus (now in portals/body root) are also hidden
        if (this.capoMenu) this.capoMenu.classList.add('hidden');
        if (this.transposeMenu) this.transposeMenu.classList.add('hidden');
        if (this.simplifyMenu) this.simplifyMenu.classList.add('hidden');
        if (this.hamburgerMenu) this.hamburgerMenu.classList.add('hidden');
        this.hideTipBanner();

        this.currentSongId = null;
        this.hasUnsavedChanges = false;
        this.originalSongData = null;

        // Exit edit mode and remove chord buttons when hiding
        document.querySelectorAll('.editable-field[contenteditable="true"]').forEach(el => {
            el.setAttribute('contenteditable', 'false');
            el.classList.remove('editing');
            const section = el.closest('.song-chord-section');
            if (section) {
                const chordBtn = section.querySelector('.chord-modal-btn-detail');
                if (chordBtn) {
                    chordBtn.remove();
                }
            }
        });

        // Fully stop all audio/YouTube in the iframe when the entire detail modal closes
        if (this.scrollingChordsFrame && this.scrollingChordsFrame.contentWindow) {
            try {
                this.scrollingChordsFrame.contentWindow.postMessage({ type: 'stopAudio' }, '*');
                this.scrollingChordsFrame.contentWindow.location.replace('about:blank');
            } catch (e) {
                this.scrollingChordsFrame.src = 'about:blank';
            }
        }

        // Reset status to browsing songlist
        if (this.firebaseManager && this.firebaseManager.initialized && this.firebaseManager.currentUser) {
            this.firebaseManager.updatePresenceStatus('Browsing Songlist');
        }

        // Return to lessons page if opened from there
        if (window.appInstance && window.appInstance.openedSongFromLessons) {
            const lessonInfo = window.appInstance.openedSongFromLessons;
            window.appInstance.openedSongFromLessons = false;
            if (typeof window.openDashboardPanel === 'function') {
                if (typeof lessonInfo === 'object' && lessonInfo.url) {
                    window.openDashboardPanel(lessonInfo.url);
                } else if (typeof lessonInfo === 'string') {
                    window.openDashboardPanel(lessonInfo);
                } else if (lessonInfo && lessonInfo !== true) {
                    window.openDashboardPanel(`keyboard&piano-lessons.html#lesson-${lessonInfo}`);
                } else {
                    window.openDashboardPanel('keyboard&piano-lessons.html');
                }
            }
        } else if (typeof window.checkPscbReviewPromptOnSongClose === 'function') {
            window.checkPscbReviewPromptOnSongClose();
        }
    }

    async openPureTimelineForSong(songId) {
        const song = this.songManager.getSongById(songId);
        if (song) {
            this._shouldOpenPureTimeline = true;
            if (window.appInstance && typeof window.appInstance.navigateToSong === 'function') {
                window.appInstance.navigateToSong(songId);
            } else {
                await this.show(song);
            }
            if (this.scrollingChordsBtn) {
                this.scrollingChordsBtn.click();
            }
        }
    }

    async incrementPracticeCount() {
        if (!this.currentSongId) return;

        // Prevent double-triggering (common on touch devices)
        const now = Date.now();
        const threshold = 1000; // Increased to 1 second for higher safety
        if (this._isIncrementingPractice || (this._lastPracticeIncrement && (now - this._lastPracticeIncrement < threshold))) {
            console.log('Practice increment: skipping duplicate call');
            return;
        }

        this._isIncrementingPractice = true;
        this._lastPracticeIncrement = now;

        const song = this.songManager.getSongById(this.currentSongId);
        if (!song) return;

        // Ensure practiceCount is a number
        let count = parseInt(song.practiceCount) || 0;
        count++;

        // Update UI optimistically for instant feedback
        if (this.practiceCountDisplay) {
            this.practiceCountDisplay.textContent = count.toString();
        }

        // Optional: Update the details input if it's open
        if (this.practiceCountInput) {
            this.practiceCountInput.value = count.toString();
        }

        // Notify parent to refresh table (in case counter is visible there)
        if (this.onUpdate) {
            this.onUpdate();
        }

        try {
            // Update in DB
            if (song.isPublic) {
                // For public songs, uses the special increment method that doesn't 
                // require edit permissions on the public song itself.
                await this.songManager.updatePublicPracticeCount(this.currentSongId);
            } else {
                // For private songs, update the song record normally
                await this.songManager.updateSong(this.currentSongId, { practiceCount: count.toString() });
            }

            // Update Practice Streak & trigger confetti animation
            const fbManager = this.firebaseManager || (window.appInstance ? window.appInstance.firebaseManager : null);
            if (fbManager) {
                const user = fbManager.getCurrentUser();
                const userId = user ? user.uid : null;
                const streakResult = await fbManager.updatePracticeStreak(userId);
                if (streakResult && window.appInstance && window.appInstance.updateStreakWidget) {
                    window.appInstance.updateStreakWidget(streakResult, streakResult.isNewStreakDay);
                }
            }
        } catch (error) {
            console.error('Failed to increment practice count in backend', error);
        } finally {
            // Wait a bit before releasing the lock to ensure all ghost events have passed
            setTimeout(() => {
                this._isIncrementingPractice = false;
            }, 200);
        }
    }

    showTitleSuggestions(titleElement) {
        if (this.activeSuggestions && this.activeSuggestions._forElement === titleElement) {
            return;
        }

        this.hideTitleSuggestions();

        const container = document.createElement('div');
        container.className = 'title-suggestions-portal';
        container._forElement = titleElement;

        const suggestions = [
            'INTRO', 'VERSE', 'PRE CHORUS', 'CHORUS',
            'BRIDGE', 'SOLO', 'INTRO & VERSE'
        ];

        suggestions.forEach(text => {
            const chip = document.createElement('div');
            chip.className = 'suggestion-chip';
            chip.textContent = text;

            const handleSelection = (e) => {
                e.preventDefault(); // Prevent blur
                e.stopPropagation();
                titleElement.textContent = text;
                this.checkForChanges();
                // Character limit check
                if (titleElement.textContent.length > 38) {
                    titleElement.textContent = titleElement.textContent.substring(0, 38);
                }
                this.hideTitleSuggestions();
                // Blur to finish
                titleElement.blur();
            };

            // Touchend/Click for selection
            chip.addEventListener('click', handleSelection);

            // Add touchstart for faster/more reliable mobile interaction
            chip.addEventListener('touchstart', (e) => {
                // Prevent ghost clicks and focus loss
                e.preventDefault();
                handleSelection(e);
            });

            // Critical: Prevent focus loss on mousedown to keep title active
            chip.addEventListener('mousedown', (e) => e.preventDefault());

            container.appendChild(chip);
        });

        document.body.appendChild(container);

        // Enforce critical styles for visibility and positioning
        container.style.position = 'absolute';
        container.style.zIndex = '10000';

        // Positioning
        const updatePosition = () => {
            // Check if element is still in DOM
            if (!document.body.contains(titleElement)) {
                this.hideTitleSuggestions();
                return;
            }

            const rect = titleElement.getBoundingClientRect();
            // Position just below the element
            container.style.top = (rect.bottom + window.scrollY + 5) + 'px';
            container.style.left = (rect.left + window.scrollX) + 'px';
        };
        updatePosition();

        // Listen for scroll/resize to update position instead of closing
        // This keeps the menu attached to the input field
        const scrollHandler = () => {
            if (this.activeSuggestions) {
                updatePosition();
            }
        };

        // Attach listeners immediately to track layout changes
        window.addEventListener('scroll', scrollHandler, true);
        window.addEventListener('resize', scrollHandler);

        this._suggestionCleanup = () => {
            window.removeEventListener('scroll', scrollHandler, true);
            window.removeEventListener('resize', scrollHandler);
        };

        // Animate in
        requestAnimationFrame(() => {
            container.classList.add('visible');
        });

        this.activeSuggestions = container;
    }

    hideTitleSuggestions() {
        // Safety check: Don't hide if the associated input is still focused
        // This prevents accidental dismissal when clicking roughly or due to resize events
        if (this.activeSuggestions &&
            this.activeSuggestions._forElement &&
            document.activeElement === this.activeSuggestions._forElement) {
            return;
        }

        if (this.activeSuggestions) {
            if (this.activeSuggestions.parentNode) {
                this.activeSuggestions.parentNode.removeChild(this.activeSuggestions);
            }
            this.activeSuggestions = null;
        }
        if (this._suggestionCleanup) {
            this._suggestionCleanup();
            this._suggestionCleanup = null;
        }
    }

    insertTextToContent(element, text) {
        if (!element) return;

        const isAlreadyFocused = document.activeElement === element;

        // If not already focused/editable, enter edit mode (which moves cursor to end)
        if (element.getAttribute('contenteditable') !== 'true') {
            this.enterEditMode(element);
            // After enterEditMode, the cursor is at the end. 
            // We use a small delay to let the browser catch up.
            setTimeout(() => {
                this._doInsertText(element, text);
            }, 50);
        } else {
            // If already focused, just insert at current cursor
            this._doInsertText(element, text);
        }
    }

    _doInsertText(element, text) {
        try {
            // Ensure element is focused
            if (document.activeElement !== element) {
                element.focus();
            }

            // Verify the current selection is ACTUALLY inside the expected element!
            // If the user clicked/tapped the button rapidly, the selection might have moved to the button text.
            const selection = window.getSelection();
            let isSelectionInside = false;

            if (selection && selection.rangeCount > 0) {
                const range = selection.getRangeAt(0);
                if (element.contains(range.commonAncestorContainer) || element === range.commonAncestorContainer) {
                    isSelectionInside = true;
                }
            }

            // If selection is outside the element (like on the button itself), force caret to the end of the element.
            if (!isSelectionInside && selection) {
                const newRange = document.createRange();
                newRange.selectNodeContents(element);
                newRange.collapse(false); // collapse to end
                selection.removeAllRanges();
                selection.addRange(newRange);
            }

            // Try to use insertText for better undo support
            if (!document.execCommand('insertText', false, text)) {
                // Fallback for browsers that don't support insertText command
                if (selection && selection.rangeCount > 0) {
                    const fallbackRange = selection.getRangeAt(0);
                    fallbackRange.deleteContents();
                    fallbackRange.insertNode(document.createTextNode(text));
                    // Move cursor to after the inserted text
                    fallbackRange.collapse(false);
                    selection.removeAllRanges();
                    selection.addRange(fallbackRange);
                } else {
                    element.textContent += text;
                }
            }
        } catch (e) {
            console.warn('Error inserting text:', e);
            // Absolute fallback
            element.textContent += text;
        }
        this.checkForChanges();
    }

    // ─── Circle of Fifths / Linear Chords Edit Widget ──────────────────────────

    /**
     * Opens the Circle of Fifths / Linear Chords widget, renders the active view,
     * and wires up the block-selector pills so chords can be inserted.
     * @param {string} songKey - The current song's key (e.g. "C", "Am", "F#")
     */
    openCofWidget(songKey) {
        if (!this.cofWidget || !this.cofContainer) return;

        // Update pill labels to reflect actual block titles
        const pillMap = {
            verse: 'verseTitle',
            chorus: 'chorusTitle',
            preChorus: 'preChorusTitle',
            bridge: 'bridgeTitle'
        };
        const pills = this.cofWidget.querySelectorAll('.cof-block-pill');
        pills.forEach(pill => {
            const block = pill.dataset.block;
            const titleEl = document.getElementById(pillMap[block]);
            if (titleEl) {
                const label = titleEl.textContent.trim();
                if (label) pill.textContent = label;
            }
            if (!pill._pillWired) {
                pill.addEventListener('click', (e) => {
                    if (e) {
                        e.stopPropagation();
                        e.preventDefault();
                    }
                    pills.forEach(p => p.classList.remove('active'));
                    pill.classList.add('active');
                    const targetBlock = pill.dataset.block;
                    this.cofSelectedBlock = targetBlock;

                    // Automatically enter edit mode on target block if it's not currently editing
                    if (this.sections[targetBlock] && this.sections[targetBlock].editInput && this.sections[targetBlock].editInput.classList.contains('hidden')) {
                        this.toggleBlockEdit(targetBlock);
                    }

                    if (this.cofViewMode === 'text') {
                        if (this.sections[targetBlock] && this.sections[targetBlock].editInput) {
                            this.sections[targetBlock].editInput.focus();
                        }
                    } else {
                        if (this.sections[targetBlock] && this.sections[targetBlock].editInput) {
                            this.sections[targetBlock].editInput.blur();
                        }
                        if (document.activeElement && (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA')) {
                            document.activeElement.blur();
                        }
                    }
                });
                pill._pillWired = true;
            }
        });

        // Determine currently active editing block or use current selected block
        let activeEditingBlock = Object.keys(this.sections).find(k => this.sections[k] && this.sections[k].editInput && !this.sections[k].editInput.classList.contains('hidden'));
        if (!activeEditingBlock) {
            activeEditingBlock = this.cofSelectedBlock || 'verse';
        }
        this.cofSelectedBlock = activeEditingBlock;

        pills.forEach(p => {
            p.classList.toggle('active', p.dataset.block === activeEditingBlock);
        });

        // If songKey wasn't passed, look up current song key
        if (!songKey && this.currentSongId && this.songManager) {
            const song = this.songManager.getSongById(this.currentSongId);
            if (song) songKey = song.key || '';
        }
        if (!songKey && this.keyDisplay) {
            const displayVal = this.keyDisplay.textContent.trim();
            if (displayVal && displayVal !== 'KEY' && displayVal !== '--') {
                songKey = displayVal;
            }
        }
        this._currentCofKey = songKey || '';

        // Wire view toggle buttons (once)
        if (this.cofViewToggle && !this.cofViewToggle._cofToggleWired) {
            const toggleBtns = this.cofViewToggle.querySelectorAll('.cof-toggle-btn');
            toggleBtns.forEach(btn => {
                btn.addEventListener('click', (e) => {
                    if (e) {
                        e.stopPropagation();
                        e.preventDefault();
                    }
                    const view = btn.dataset.view;
                    this.switchCofViewMode(view, this._currentCofKey);
                });
            });
            this.cofViewToggle._cofToggleWired = true;
        }

        // Render the currently selected view mode (Circle, Linear, or Text)
        this.switchCofViewMode(this.cofViewMode || 'circle', this._currentCofKey);

        // Show the widget
        this.cofWidget.classList.remove('hidden');

        // Wire close button (once)
        if (this.cofClose && !this.cofClose._cofCloseWired) {
            this.cofClose.addEventListener('click', (e) => {
                e.stopPropagation();
                if (this.cofWidget) this.cofWidget.classList.add('hidden');
            });
            this.cofClose._cofCloseWired = true;
        }

        // Set up dragging (once)
        if (!this._cofDragSetup) {
            this.setupCofDraggable();
            this._cofDragSetup = true;
        }
    }

    /**
     * Switches between Circle of Fifths view, Horizontal Linear Chords view, and Text Input mode.
     * @param {'circle'|'linear'|'text'} mode
     * @param {string} [key]
     */
    switchCofViewMode(mode, key) {
        this.cofViewMode = mode || 'circle';
        try {
            localStorage.setItem('popSongChordBook_cofViewMode', this.cofViewMode);
        } catch (e) { /* ignore */ }

        if (key === undefined) {
            key = this._currentCofKey || (this.keyDisplay ? this.keyDisplay.textContent.trim() : '');
        }
        if (key === 'KEY' || key === '--') key = '';
        this._currentCofKey = key || '';

        // Update toggle buttons: hide current mode button so only the 2 alternative switch options are shown
        if (this.cofViewToggle) {
            const toggleBtns = this.cofViewToggle.querySelectorAll('.cof-toggle-btn');
            toggleBtns.forEach(btn => {
                const isCurrent = btn.dataset.view === this.cofViewMode;
                btn.classList.toggle('active', isCurrent);
                btn.style.display = isCurrent ? 'none' : 'inline-block';
            });
        }

        if (this.cofWidget) {
            this.cofWidget.classList.remove('view-linear', 'view-text');
        }

        if (this.cofViewMode === 'text') {
            if (this.cofWidget) this.cofWidget.classList.add('view-text');
            if (this.cofContainer) this.cofContainer.classList.add('hidden');
            if (this.linearContainer) this.linearContainer.classList.add('hidden');
            if (this.cofTitle) this.cofTitle.textContent = '✏️ Text Input';
            if (this.cofHint) this.cofHint.innerHTML = 'Type chords into the active block &middot; Keyboard enabled';

            // Focus the currently selected block's input to show keyboard
            const targetBlock = this.cofSelectedBlock || 'verse';
            const targetSection = this.sections[targetBlock];
            if (targetSection && targetSection.editInput) {
                if (targetSection.editInput.classList.contains('hidden')) {
                    this.toggleBlockEdit(targetBlock);
                }
                setTimeout(() => {
                    if (targetSection.editInput) {
                        targetSection.editInput.focus();
                        targetSection.editInput.selectionStart = targetSection.editInput.selectionEnd = targetSection.editInput.value.length;
                    }
                }, 50);
            }
        } else if (this.cofViewMode === 'linear') {
            if (this.cofWidget) this.cofWidget.classList.add('view-linear');
            if (this.cofContainer) this.cofContainer.classList.add('hidden');
            if (this.linearContainer) this.linearContainer.classList.remove('hidden');
            if (this.cofTitle) this.cofTitle.textContent = '🎹 Linear Diatonic Chords';
            if (this.cofHint) this.cofHint.innerHTML = 'Click = preview &middot; Double-click = insert &middot; Select Key to change';
            this.renderLinearChords(this._currentCofKey);

            // Dismiss soft keyboard so widget is unobstructed
            if (document.activeElement && (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA')) {
                document.activeElement.blur();
            }
        } else {
            if (this.cofContainer) this.cofContainer.classList.remove('hidden');
            if (this.linearContainer) this.linearContainer.classList.add('hidden');
            if (this.cofTitle) this.cofTitle.textContent = '🎡 Circle of Fifths';
            if (this.cofHint) this.cofHint.innerHTML = 'Click = preview &middot; Double-click = insert &middot; Hold 2s = set KEY';
            this.renderCofSvg(this._currentCofKey);

            // Dismiss soft keyboard so widget is unobstructed
            if (document.activeElement && (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA')) {
                document.activeElement.blur();
            }
        }
    }

    /**
     * Renders Circle of Fifths SVG inside this.cofContainer.
     * @param {string} key
     */
    renderCofSvg(key) {
        if (!this.cofContainer || typeof initCircleOfFifths !== 'function') return;
        initCircleOfFifths(
            this.cofContainer,
            key || null,
            (chordName) => this.insertChordFromCof(chordName),
            (newKey) => {
                this.updateWidgetKey(newKey);
            }
        );
    }

    /**
     * Returns the diatonic chords, common borrowed chords, and scale degrees for a given musical key.
     * @param {string} rawKey
     * @returns {{ key: string, isMinor: boolean, chords: string[], degrees: string[], borrowed: Array<{name: string, degree: string}> }}
     */
    getDiatonicScale(rawKey) {
        const majorScales = {
            'C':  { 
                chords: ['C', 'Dm', 'Em', 'F', 'G', 'Am', 'Bdim'], 
                degrees: ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°'],
                borrowed: [
                    { name: 'Bb', degree: '♭VII' },
                    { name: 'Ab', degree: '♭VI' },
                    { name: 'Eb', degree: '♭III' },
                    { name: 'Fm', degree: 'iv' },
                    { name: 'D',  degree: 'II' }
                ]
            },
            'G':  { 
                chords: ['G', 'Am', 'Bm', 'C', 'D', 'Em', 'F#dim'], 
                degrees: ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°'],
                borrowed: [
                    { name: 'F',  degree: '♭VII' },
                    { name: 'Eb', degree: '♭VI' },
                    { name: 'Bb', degree: '♭III' },
                    { name: 'Cm', degree: 'iv' },
                    { name: 'A',  degree: 'II' }
                ]
            },
            'D':  { 
                chords: ['D', 'Em', 'F#m', 'G', 'A', 'Bm', 'C#dim'], 
                degrees: ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°'],
                borrowed: [
                    { name: 'C',  degree: '♭VII' },
                    { name: 'Bb', degree: '♭VI' },
                    { name: 'F',  degree: '♭III' },
                    { name: 'Gm', degree: 'iv' },
                    { name: 'E',  degree: 'II' }
                ]
            },
            'A':  { 
                chords: ['A', 'Bm', 'C#m', 'D', 'E', 'F#m', 'G#dim'], 
                degrees: ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°'],
                borrowed: [
                    { name: 'G',  degree: '♭VII' },
                    { name: 'F',  degree: '♭VI' },
                    { name: 'C',  degree: '♭III' },
                    { name: 'Dm', degree: 'iv' },
                    { name: 'B',  degree: 'II' }
                ]
            },
            'E':  { 
                chords: ['E', 'F#m', 'G#m', 'A', 'B', 'C#m', 'D#dim'], 
                degrees: ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°'],
                borrowed: [
                    { name: 'D',  degree: '♭VII' },
                    { name: 'C',  degree: '♭VI' },
                    { name: 'G',  degree: '♭III' },
                    { name: 'Am', degree: 'iv' },
                    { name: 'F#', degree: 'II' }
                ]
            },
            'B':  { 
                chords: ['B', 'C#m', 'D#m', 'E', 'F#', 'G#m', 'A#dim'], 
                degrees: ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°'],
                borrowed: [
                    { name: 'A',  degree: '♭VII' },
                    { name: 'G',  degree: '♭VI' },
                    { name: 'D',  degree: '♭III' },
                    { name: 'Em', degree: 'iv' },
                    { name: 'C#', degree: 'II' }
                ]
            },
            'F#': { 
                chords: ['F#', 'G#m', 'A#m', 'B', 'C#', 'D#m', 'E#dim'], 
                degrees: ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°'],
                borrowed: [
                    { name: 'E',  degree: '♭VII' },
                    { name: 'D',  degree: '♭VI' },
                    { name: 'A',  degree: '♭III' },
                    { name: 'Bm', degree: 'iv' },
                    { name: 'G#', degree: 'II' }
                ]
            },
            'Gb': { 
                chords: ['Gb', 'Abm', 'Bbm', 'Cb', 'Db', 'Ebm', 'Fdim'], 
                degrees: ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°'],
                borrowed: [
                    { name: 'E',   degree: '♭VII' },
                    { name: 'D',   degree: '♭VI' },
                    { name: 'A',   degree: '♭III' },
                    { name: 'Bbm', degree: 'iv' },
                    { name: 'Ab',  degree: 'II' }
                ]
            },
            'Db': { 
                chords: ['Db', 'Ebm', 'Fm', 'Gb', 'Ab', 'Bbm', 'Cdim'], 
                degrees: ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°'],
                borrowed: [
                    { name: 'B',   degree: '♭VII' },
                    { name: 'A',   degree: '♭VI' },
                    { name: 'E',   degree: '♭III' },
                    { name: 'Gbm', degree: 'iv' },
                    { name: 'Eb',  degree: 'II' }
                ]
            },
            'Ab': { 
                chords: ['Ab', 'Bbm', 'Cm', 'Db', 'Eb', 'Fm', 'Gdim'], 
                degrees: ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°'],
                borrowed: [
                    { name: 'Gb',  degree: '♭VII' },
                    { name: 'E',   degree: '♭VI' },
                    { name: 'B',   degree: '♭III' },
                    { name: 'Dbm', degree: 'iv' },
                    { name: 'Bb',  degree: 'II' }
                ]
            },
            'Eb': { 
                chords: ['Eb', 'Fm', 'Gm', 'Ab', 'Bb', 'Cm', 'Ddim'], 
                degrees: ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°'],
                borrowed: [
                    { name: 'Db',  degree: '♭VII' },
                    { name: 'B',   degree: '♭VI' },
                    { name: 'Gb',  degree: '♭III' },
                    { name: 'Abm', degree: 'iv' },
                    { name: 'F',   degree: 'II' }
                ]
            },
            'Bb': { 
                chords: ['Bb', 'Cm', 'Dm', 'Eb', 'F', 'Gm', 'Adim'], 
                degrees: ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°'],
                borrowed: [
                    { name: 'Ab',  degree: '♭VII' },
                    { name: 'Gb',  degree: '♭VI' },
                    { name: 'Db',  degree: '♭III' },
                    { name: 'Ebm', degree: 'iv' },
                    { name: 'C',   degree: 'II' }
                ]
            },
            'F':  { 
                chords: ['F', 'Gm', 'Am', 'Bb', 'C', 'Dm', 'Edim'], 
                degrees: ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°'],
                borrowed: [
                    { name: 'Eb',  degree: '♭VII' },
                    { name: 'Db',  degree: '♭VI' },
                    { name: 'Ab',  degree: '♭III' },
                    { name: 'Bbm', degree: 'iv' },
                    { name: 'G',   degree: 'II' }
                ]
            }
        };

        const minorScales = {
            'Am':  { 
                chords: ['Am', 'Bdim', 'C', 'Dm', 'Em', 'F', 'G'], 
                degrees: ['i', 'ii°', 'III', 'iv', 'v', 'VI', 'VII'],
                borrowed: [
                    { name: 'E',   degree: 'V' },
                    { name: 'E7',  degree: 'V7' },
                    { name: 'D',   degree: 'IV' },
                    { name: 'A',   degree: 'I' },
                    { name: 'F#m', degree: 'vi' }
                ]
            },
            'Em':  { 
                chords: ['Em', 'F#dim', 'G', 'Am', 'Bm', 'C', 'D'], 
                degrees: ['i', 'ii°', 'III', 'iv', 'v', 'VI', 'VII'],
                borrowed: [
                    { name: 'B',   degree: 'V' },
                    { name: 'B7',  degree: 'V7' },
                    { name: 'A',   degree: 'IV' },
                    { name: 'E',   degree: 'I' },
                    { name: 'C#m', degree: 'vi' }
                ]
            },
            'Bm':  { 
                chords: ['Bm', 'C#dim', 'D', 'Em', 'F#m', 'G', 'A'], 
                degrees: ['i', 'ii°', 'III', 'iv', 'v', 'VI', 'VII'],
                borrowed: [
                    { name: 'F#',  degree: 'V' },
                    { name: 'F#7', degree: 'V7' },
                    { name: 'E',   degree: 'IV' },
                    { name: 'B',   degree: 'I' },
                    { name: 'G#m', degree: 'vi' }
                ]
            },
            'F#m': { 
                chords: ['F#m', 'G#dim', 'A', 'Bm', 'C#m', 'D', 'E'], 
                degrees: ['i', 'ii°', 'III', 'iv', 'v', 'VI', 'VII'],
                borrowed: [
                    { name: 'C#',  degree: 'V' },
                    { name: 'C#7', degree: 'V7' },
                    { name: 'B',   degree: 'IV' },
                    { name: 'F#',  degree: 'I' },
                    { name: 'D#m', degree: 'vi' }
                ]
            },
            'C#m': { 
                chords: ['C#m', 'D#dim', 'E', 'F#m', 'G#m', 'A', 'B'], 
                degrees: ['i', 'ii°', 'III', 'iv', 'v', 'VI', 'VII'],
                borrowed: [
                    { name: 'G#',  degree: 'V' },
                    { name: 'G#7', degree: 'V7' },
                    { name: 'F#',  degree: 'IV' },
                    { name: 'C#',  degree: 'I' },
                    { name: 'A#m', degree: 'vi' }
                ]
            },
            'G#m': { 
                chords: ['G#m', 'A#dim', 'B', 'C#m', 'D#m', 'E', 'F#'], 
                degrees: ['i', 'ii°', 'III', 'iv', 'v', 'VI', 'VII'],
                borrowed: [
                    { name: 'D#',  degree: 'V' },
                    { name: 'D#7', degree: 'V7' },
                    { name: 'C#',  degree: 'IV' },
                    { name: 'G#',  degree: 'I' }
                ]
            },
            'Ebm': { 
                chords: ['Ebm', 'Fdim', 'Gb', 'Abm', 'Bbm', 'Cb', 'Db'], 
                degrees: ['i', 'ii°', 'III', 'iv', 'v', 'VI', 'VII'],
                borrowed: [
                    { name: 'Bb',  degree: 'V' },
                    { name: 'Bb7', degree: 'V7' },
                    { name: 'Ab',  degree: 'IV' },
                    { name: 'Eb',  degree: 'I' }
                ]
            },
            'Bbm': { 
                chords: ['Bbm', 'Cdim', 'Db', 'Ebm', 'Fm', 'Gb', 'Ab'], 
                degrees: ['i', 'ii°', 'III', 'iv', 'v', 'VI', 'VII'],
                borrowed: [
                    { name: 'F',   degree: 'V' },
                    { name: 'F7',  degree: 'V7' },
                    { name: 'Eb',  degree: 'IV' },
                    { name: 'Bb',  degree: 'I' }
                ]
            },
            'Fm':  { 
                chords: ['Fm', 'Gdim', 'Ab', 'Bbm', 'Cm', 'Db', 'Eb'], 
                degrees: ['i', 'ii°', 'III', 'iv', 'v', 'VI', 'VII'],
                borrowed: [
                    { name: 'C',   degree: 'V' },
                    { name: 'C7',  degree: 'V7' },
                    { name: 'Bb',  degree: 'IV' },
                    { name: 'F',   degree: 'I' },
                    { name: 'Dm',  degree: 'vi' }
                ]
            },
            'Cm':  { 
                chords: ['Cm', 'Ddim', 'Eb', 'Fm', 'Gm', 'Ab', 'Bb'], 
                degrees: ['i', 'ii°', 'III', 'iv', 'v', 'VI', 'VII'],
                borrowed: [
                    { name: 'G',   degree: 'V' },
                    { name: 'G7',  degree: 'V7' },
                    { name: 'F',   degree: 'IV' },
                    { name: 'C',   degree: 'I' },
                    { name: 'Am',  degree: 'vi' }
                ]
            },
            'Gm':  { 
                chords: ['Gm', 'Adim', 'Bb', 'Cm', 'Dm', 'Eb', 'F'], 
                degrees: ['i', 'ii°', 'III', 'iv', 'v', 'VI', 'VII'],
                borrowed: [
                    { name: 'D',   degree: 'V' },
                    { name: 'D7',  degree: 'V7' },
                    { name: 'C',   degree: 'IV' },
                    { name: 'G',   degree: 'I' },
                    { name: 'Em',  degree: 'vi' }
                ]
            },
            'Dm':  { 
                chords: ['Dm', 'Edim', 'F', 'Gm', 'Am', 'Bb', 'C'], 
                degrees: ['i', 'ii°', 'III', 'iv', 'v', 'VI', 'VII'],
                borrowed: [
                    { name: 'A',   degree: 'V' },
                    { name: 'A7',  degree: 'V7' },
                    { name: 'G',   degree: 'IV' },
                    { name: 'D',   degree: 'I' },
                    { name: 'Bm',  degree: 'vi' }
                ]
            }
        };

        let key = String(rawKey || 'C').trim();
        key = key.replace(/major/i, '').replace(/minor/i, 'm').trim();
        if (key.includes('/')) key = key.split('/')[0].trim();
        if (key.includes(' ')) key = key.split(' ')[0].trim();

        // Enharmonic normalization
        const aliasMap = {
            'A#': 'Bb', 'A#m': 'Bbm',
            'D#': 'Eb', 'D#m': 'Ebm',
            'G#': 'Ab', 'Abm': 'G#m',
            'C#': 'Db'
        };
        if (aliasMap[key]) key = aliasMap[key];

        if (minorScales[key]) {
            return { key, isMinor: true, chords: minorScales[key].chords, degrees: minorScales[key].degrees, borrowed: minorScales[key].borrowed || [] };
        }
        if (majorScales[key]) {
            return { key, isMinor: false, chords: majorScales[key].chords, degrees: majorScales[key].degrees, borrowed: majorScales[key].borrowed || [] };
        }
        // Fallback to C major
        return { key: 'C', isMinor: false, chords: majorScales['C'].chords, degrees: majorScales['C'].degrees, borrowed: majorScales['C'].borrowed || [] };
    }

    /**
     * Renders the Horizontal Linear Diatonic & Borrowed Chords bar inside this.linearContainer.
     * @param {string} songKey
     */
    renderLinearChords(songKey) {
        if (!this.linearContainer) return;
        this.linearContainer.innerHTML = '';

        const scaleData = this.getDiatonicScale(songKey || this._currentCofKey);
        const activeKey = scaleData.key;

        // 1. Key Bar (Label + Key Dropdown Selector)
        const keyBar = document.createElement('div');
        keyBar.className = 'linear-key-bar';

        const keyLabel = document.createElement('span');
        keyLabel.className = 'linear-key-label';
        keyLabel.textContent = 'Key:';

        const keySelect = document.createElement('select');
        keySelect.className = 'linear-key-select';
        keySelect.title = 'Select Key for Diatonic & Borrowed Chords';

        const allKeyOptions = [
            'C', 'G', 'D', 'A', 'E', 'B', 'F#', 'Db', 'Ab', 'Eb', 'Bb', 'F',
            'Am', 'Em', 'Bm', 'F#m', 'C#m', 'G#m', 'Ebm', 'Bbm', 'Fm', 'Cm', 'Gm', 'Dm'
        ];

        allKeyOptions.forEach(k => {
            const opt = document.createElement('option');
            opt.value = k;
            opt.textContent = k.endsWith('m') ? `${k} (minor)` : `${k} (major)`;
            if (k === activeKey) opt.selected = true;
            keySelect.appendChild(opt);
        });

        keySelect.addEventListener('change', (e) => {
            e.stopPropagation();
            const chosenKey = keySelect.value;
            this.updateWidgetKey(chosenKey);
        });

        keyBar.appendChild(keyLabel);
        keyBar.appendChild(keySelect);
        this.linearContainer.appendChild(keyBar);

        // Reusable card creator
        const createChordCard = (chordName, degree, roleClass) => {
            const card = document.createElement('button');
            card.type = 'button';
            card.className = `linear-chord-card ${roleClass}`;
            card.title = `${chordName} (${degree}) — Click: preview | Double-click: insert | Hold 2s: set key`;

            const nameEl = document.createElement('span');
            nameEl.className = 'linear-chord-name';
            nameEl.textContent = chordName;

            const degEl = document.createElement('span');
            degEl.className = 'linear-chord-degree';
            degEl.textContent = degree;

            card.appendChild(nameEl);
            card.appendChild(degEl);

            let longPressTimer = null;
            let lastTapTime = 0;
            let pressStartTime = 0;
            let startX = 0, startY = 0, hasMoved = false;

            const cancelLongPress = () => {
                if (longPressTimer) {
                    clearTimeout(longPressTimer);
                    longPressTimer = null;
                }
            };

            const triggerCardInsert = () => {
                const now = Date.now();
                if (now - (this._lastLinearDblClickTime || 0) < 500) return;
                this._lastLinearDblClickTime = now;
                cancelLongPress();
                this.insertChordFromCof(chordName);
            };

            // Pointer down: audio preview, double-tap detection, and 2s long press
            card.addEventListener('pointerdown', (e) => {
                if (e.isPrimary === false) return;
                if (e) e.preventDefault();

                const now = Date.now();
                pressStartTime = now;
                startX = e.clientX || 0;
                startY = e.clientY || 0;
                hasMoved = false;

                const timeSinceLastTap = now - lastTapTime;

                // Double tap detected (mobile touch & PC)
                if (timeSinceLastTap > 40 && timeSinceLastTap < 450) {
                    lastTapTime = 0;
                    cancelLongPress();
                    card.classList.add('active');
                    setTimeout(() => card.classList.remove('active'), 200);
                    triggerCardInsert();
                } else {
                    lastTapTime = now;
                    // Long press 2s to set key
                    cancelLongPress();
                    longPressTimer = setTimeout(() => {
                        longPressTimer = null;
                        lastTapTime = 0;
                        this.updateWidgetKey(chordName);
                    }, 2000);
                }

                this.playChordAudioPreview(chordName);
            });

            card.addEventListener('pointermove', (e) => {
                if (!pressStartTime) return;
                const dx = (e.clientX || 0) - startX;
                const dy = (e.clientY || 0) - startY;
                if (Math.hypot(dx, dy) > 12) {
                    hasMoved = true;
                    cancelLongPress();
                    lastTapTime = 0;
                }
            });

            card.addEventListener('pointerup', (e) => {
                const now = Date.now();
                if (hasMoved || (now - pressStartTime > 350)) {
                    lastTapTime = 0;
                }
                pressStartTime = 0;
                cancelLongPress();
            });

            card.addEventListener('pointercancel', () => {
                pressStartTime = 0;
                lastTapTime = 0;
                cancelLongPress();
            });
            card.addEventListener('pointerleave', () => {
                pressStartTime = 0;
                cancelLongPress();
            });

            // Double click: insert chord into selected block (desktop fallback)
            card.addEventListener('dblclick', (e) => {
                if (e) {
                    e.preventDefault();
                    e.stopPropagation();
                }
                triggerCardInsert();
            });

            return card;
        };

        // 2. Diatonic Heading & Chords Row (7 horizontal chord cards)
        const diatonicHeading = document.createElement('div');
        diatonicHeading.className = 'linear-section-title';
        diatonicHeading.textContent = 'Diatonic Chords';
        this.linearContainer.appendChild(diatonicHeading);

        const chordsRow = document.createElement('div');
        chordsRow.className = 'linear-chords-row';

        scaleData.chords.forEach((chordName, idx) => {
            const degree = scaleData.degrees[idx];
            let roleClass = '';
            if (!scaleData.isMinor) {
                if (idx === 0) roleClass = 'role-tonic';
                else if (idx === 1 || idx === 2 || idx === 5) roleClass = 'role-minor-chord';
                else if (idx === 3 || idx === 4) roleClass = 'role-dominant';
                else if (idx === 6) roleClass = 'role-diminished';
            } else {
                if (idx === 0) roleClass = 'role-tonic';
                else if (idx === 1) roleClass = 'role-diminished';
                else if (idx === 2 || idx === 5 || idx === 6) roleClass = 'role-minor-chord';
                else if (idx === 3 || idx === 4) roleClass = 'role-dominant';
            }

            const card = createChordCard(chordName, degree, roleClass);
            chordsRow.appendChild(card);
        });

        this.linearContainer.appendChild(chordsRow);

        // 3. Borrowed / Modal Chords Section
        if (scaleData.borrowed && scaleData.borrowed.length > 0) {
            const borrowedHeading = document.createElement('div');
            borrowedHeading.className = 'linear-section-title';
            borrowedHeading.style.marginTop = '6px';
            borrowedHeading.textContent = 'Common Borrowed / Modal Chords';
            this.linearContainer.appendChild(borrowedHeading);

            const borrowedRow = document.createElement('div');
            borrowedRow.className = 'linear-borrowed-row';

            scaleData.borrowed.forEach(item => {
                const card = createChordCard(item.name, item.degree, 'role-borrowed');
                borrowedRow.appendChild(card);
            });

            this.linearContainer.appendChild(borrowedRow);
        }
    }

    /**
     * Plays chord audio preview using available audio engines.
     * @param {string} chordName
     */
    playChordAudioPreview(chordName) {
        if (typeof initAudio === 'function') initAudio();
        if (typeof triggerChordAudio === 'function') {
            triggerChordAudio(chordName, 2.0, true);
        } else if (this.sharedAudioPlayer) {
            const parsed = this.chordParser ? this.chordParser.parse(chordName) : null;
            if (parsed && parsed.notes) {
                this.sharedAudioPlayer.initialize().then(() => {
                    this.sharedAudioPlayer.playChord(parsed.notes, 2.0);
                });
            }
        }
    }

    /**
     * Updates key across the song modal, KEY field, and edit widget.
     * @param {string} newKey
     */
    updateWidgetKey(newKey) {
        if (this.keyDisplay) {
            this.keyDisplay.textContent = newKey;
            const container = this.keyDisplay.closest('.song-detail-key-badge');
            if (container) {
                container.style.display = 'inline-flex';
                container.classList.remove('hidden');
            }
            this.updateLeftBadgesVisibility();
            this.checkForChanges();
        }
        this._currentCofKey = newKey;
        if (this.cofViewMode === 'linear') {
            this.renderLinearChords(newKey);
        } else {
            this.renderCofSvg(newKey);
        }
    }

    /**
     * Inserts a chord name into the currently selected block textarea.
     * If the block is not in edit mode, switches it to edit mode first.
     * Inserts at the cursor if focused, otherwise appends at the end.
     * @param {string} chordName - Chord to insert (e.g. "C", "Am", "F#m")
     */
    insertChordFromCof(chordName) {
        const key = this.cofSelectedBlock;
        const section = this.sections[key];
        if (!section || !section.editInput) return;

        const input = section.editInput;
        const isEditing = !input.classList.contains('hidden');
        let newValue;

        if (!isEditing) {
            // Open the block for editing first
            this.toggleBlockEdit(key);
            const value = input.value;
            const needsSpace = value.length > 0 && !value.match(/\s$/);
            newValue = value + (needsSpace ? ' ' : '') + chordName;
            input.value = newValue;
            if (this.cofViewMode === 'text') {
                input.focus();
                input.selectionStart = input.selectionEnd = newValue.length;
            } else {
                input.blur();
            }
        } else {
            // Insert at cursor position
            const startPos = (input.selectionStart !== undefined) ? input.selectionStart : input.value.length;
            const endPos   = (input.selectionEnd !== undefined)   ? input.selectionEnd   : input.value.length;
            const value    = input.value;
            const prefix   = value.substring(0, startPos);
            const suffix   = value.substring(endPos);
            const needsSpaceBefore = prefix.length > 0 && !prefix.match(/\s$/);
            const needsSpaceAfter  = suffix.length > 0 && !suffix.match(/^\s/);
            const insertion = (needsSpaceBefore ? ' ' : '') + chordName + (needsSpaceAfter ? ' ' : '');
            newValue = prefix + insertion + suffix;
            input.value = newValue;
            const newPos = startPos + insertion.length;
            if (this.cofViewMode === 'text') {
                input.focus();
                input.setSelectionRange(newPos, newPos);
            } else {
                input.blur();
            }
        }

        this.renderChordBlock(key, newValue);
        this.hasUnsavedChanges = true;
        this.checkForChanges();
    }

    /**
     * Makes the Circle of Fifths / Linear widget draggable by its header or bottom handle.
     * Uses pointer capture so drag works smoothly across mouse, touch, and pen.
     */
    setupCofDraggable() {
        const dragTarget = this.cofWidget;
        if (!dragTarget) return;

        const bottomHandle = document.getElementById('songDetailCofBottom') || this.cofHint;
        const dragHandles = [this.cofHeader, bottomHandle].filter(Boolean);

        dragHandles.forEach(handle => {
            let isDragging = false;
            let startX = 0, startY = 0, startLeft = 0, startTop = 0;

            handle.addEventListener('pointerdown', (e) => {
                if (e.button !== 0 && e.pointerType === 'mouse') return;
                if (e.target.closest('button') || e.target.closest('select')) return;

                isDragging = true;
                handle.style.cursor = 'grabbing';

                startX = e.clientX;
                startY = e.clientY;

                // Lock in current position as fixed coords
                const rect = dragTarget.getBoundingClientRect();
                startLeft = rect.left;
                startTop  = rect.top;

                // Switch to explicit fixed positioning so we can move it freely
                dragTarget.style.position = 'fixed';
                dragTarget.style.left  = startLeft + 'px';
                dragTarget.style.top   = startTop  + 'px';
                dragTarget.style.right  = 'auto';
                dragTarget.style.bottom = 'auto';
                dragTarget.style.transform = 'none';

                handle.setPointerCapture(e.pointerId);

                const onMove = (ev) => {
                    if (!isDragging) return;
                    const dx = ev.clientX - startX;
                    const dy = ev.clientY - startY;
                    dragTarget.style.left = (startLeft + dx) + 'px';
                    dragTarget.style.top  = (startTop  + dy) + 'px';
                };

                const onUp = (ev) => {
                    if (!isDragging) return;
                    isDragging = false;
                    handle.style.cursor = 'grab';
                    try { handle.releasePointerCapture(ev.pointerId); } catch (err) {}
                    handle.removeEventListener('pointermove', onMove);
                    handle.removeEventListener('pointerup',   onUp);
                    handle.removeEventListener('pointercancel', onUp);
                };

                handle.addEventListener('pointermove', onMove);
                handle.addEventListener('pointerup',   onUp);
                handle.addEventListener('pointercancel', onUp);
                e.preventDefault();
            });
        });
    }
}

