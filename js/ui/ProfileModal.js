// ProfileModal - Profile modal for viewing profile and changing password
class ProfileModal {
    constructor(firebaseManager, songManager, confirmationModal, onSignOut = null, onShareSongs = null, onAcceptSongs = null) {
        this.firebaseManager = firebaseManager;
        this.songManager = songManager;
        this.confirmationModal = confirmationModal;
        this.onSignOut = onSignOut;
        this.onShareSongs = onShareSongs;
        this.onAcceptSongs = onAcceptSongs;
        this.modal = document.getElementById('profileModal');
        this.selectedLvl = 1; // Default to Level 1
        this.membersSortField = 'createdAt';
        this.membersSortAsc = false;

        // Profile elements
        this.usernameInput = document.getElementById('profileUsername');
        this.updateUsernameBtn = document.getElementById('profileUpdateUsernameBtn');
        this.avatarDisplay = document.getElementById('profileAvatarDisplay');
        this.avatarPlaceholder = document.getElementById('profileAvatarPlaceholder');
        this.avatarInput = document.getElementById('profileAvatarInput');
        this.changeAvatarBtn = document.getElementById('profileChangeAvatarBtn');
        this.themeSelect = document.getElementById('profileThemeSelect');
        this.instrumentBtns = document.querySelectorAll('.profile-instrument-btn');

        // Avatar elements (Created dynamically if not present in HTML yet, or assumes HTML update)
        this.emailDisplay = document.getElementById('profileEmail');
        this.currentPasswordInput = document.getElementById('profileCurrentPassword');
        this.newPasswordInput = document.getElementById('profileNewPassword');
        this.confirmPasswordInput = document.getElementById('profileConfirmPassword');
        this.changePasswordBtn = document.getElementById('profileChangePasswordBtn');
        this.changePasswordError = document.getElementById('profileChangePasswordError');
        this.changePasswordSuccess = document.getElementById('profileChangePasswordSuccess');
        this.logoutBtn = document.getElementById('profileLogoutBtn');
        this.shareSongsBtn = document.getElementById('profileShareSongsBtn');
        this.acceptSongsBtn = document.getElementById('profileAcceptSongsBtn');
        this.requestFixBtn = document.getElementById('profileRequestFixBtn');
        this.fixRequestModal = document.getElementById('fixRequestModal');
        this.fixRequestForm = document.getElementById('fixRequestForm');
        this.fixRequestTitle = document.getElementById('fixRequestTitle');
        this.fixRequestDetails = document.getElementById('fixRequestDetails');
        this.fixRequestError = document.getElementById('fixRequestError');
        this.fixRequestSuccess = document.getElementById('fixRequestSuccess');
        this.fixRequestCloseBtn = document.getElementById('fixRequestModalClose');

        this.closeBtn = document.getElementById('profileModalClose');

        // Teacher-Student elements
        this.profileStudentView = document.getElementById('profileStudentView');
        this.profileTeacherView = document.getElementById('profileTeacherView');
        this.startTeacherPageBtn = document.getElementById('startTeacherPageBtn');
        this.connectTeacherBtn = document.getElementById('connectTeacherBtn');
        this.teacherCodeInput = document.getElementById('teacherCodeInput');
        this.profileTeacherCodeDisplay = document.getElementById('profileTeacherCodeDisplay');
        this.connectedTeacherDisplay = document.getElementById('connectedTeacherDisplay');
        this.connectedTeacherName = document.getElementById('connectedTeacherName');
        this.connectTeacherMsg = document.getElementById('connectTeacherMsg');

        // Band elements
        this.profileBandCodeInput = document.getElementById('profileBandCodeInput');
        this.profileJoinBandBtn = document.getElementById('profileJoinBandBtn');
        this.profileJoinBandMsg = document.getElementById('profileJoinBandMsg');
        this.profileManageBandsBtn = document.getElementById('profileManageBandsBtn');

        // Admin elements
        // Admin elements
        this.adminSection = document.getElementById('profileAdminSection');
        this.viewRequestsBtn = document.getElementById('profileViewRequestsBtn');
        this.requestsModal = document.getElementById('adminRequestsModal');
        this.requestsTableBody = document.getElementById('adminRequestsTableBody');
        this.requestsEmptyMsg = document.getElementById('adminRequestsEmpty');
        this.requestsCloseBtn = document.getElementById('adminRequestsModalClose');
        this.adminPaywallToggle = document.getElementById('adminPaywallToggle');
        this.adminKeepPlayingToggle = document.getElementById('adminKeepPlayingToggle');
        this.adminKeepPlayingContainer = document.getElementById('adminKeepPlayingContainer');
        this.viewMembersBtn = document.getElementById('profileViewMembersBtn');
        this.viewFacebookGroupsBtn = document.getElementById('profileViewFacebookGroupsBtn');
        this.viewFixRequestsBtn = document.getElementById('profileViewFixRequestsBtn');
        this.membersModal = document.getElementById('adminMembersModal');
        this.adminFixRequestsModal = document.getElementById('adminFixRequestsModal');
        this.adminFixRequestsTableBody = document.getElementById('adminFixRequestsTableBody');
        this.adminFixRequestsEmpty = document.getElementById('adminFixRequestsEmpty');
        this.adminFixRequestsCloseBtn = document.getElementById('adminFixRequestsModalClose');
        this.membersTableBody = document.getElementById('adminMembersTableBody');
        this.membersEmptyMsg = document.getElementById('adminMembersEmpty');
        this.membersCloseBtn = document.getElementById('adminMembersModalClose');

        // Administrators elements
        this.viewAdminsBtn = document.getElementById('profileViewAdminsBtn');
        this.adminsModal = document.getElementById('adminAdminsModal');
        this.adminsList = document.getElementById('adminAdminsList');
        this.adminsEmptyMsg = document.getElementById('adminAdminsEmpty');
        this.adminsCloseBtn = document.getElementById('adminAdminsModalClose');
        this.newAdminEmailInput = document.getElementById('newAdminEmailInput');
        this.addAdminBtn = document.getElementById('addAdminBtn');
        this.addAdminError = document.getElementById('addAdminError');

        // Login Statistics elements
        this.membersStatsBtn = document.getElementById('adminMembersStatsBtn');
        this.membersTableView = document.getElementById('adminMembersTableView');
        this.membersStatsView = document.getElementById('adminMembersStatsView');
        this.btnStatsTabLogins = document.getElementById('btnStatsTabLogins');
        this.btnStatsTabJoined = document.getElementById('btnStatsTabJoined');
        this.isShowingStats = false;
        this.statsActiveTab = 'logins';
        this.cachedUsers = [];

        // Feature Toggles
        this.timelineAudioToggle = document.getElementById('profileTimelineAudioToggle');
        this.timelineToggle = document.getElementById('profileTimelineToggle');
        this.timelineCapoChordsToggle = document.getElementById('profileTimelineCapoChordsToggle');
        this.songMapToggle = document.getElementById('profileSongMapToggle');
        this.midiToggle = document.getElementById('profileMidiToggle');
        this.notesToggle = document.getElementById('profileNotesToggle');
        this.dualInstrumentToggle = document.getElementById('profileDualInstrumentToggle');
        this.audioQualitySelect = document.getElementById('profileAudioQualitySelect');
        this.audioQualityDesc = document.getElementById('audioQualityDesc');

        // Statistics elements
        this.databaseSizeDisplay = document.getElementById('profileDatabaseSize');
        this.totalPracticeDisplay = document.getElementById('profileTotalPractice');
        this.achievementsList = document.getElementById('profileAchievementsList');
        this.topSongsBody = document.getElementById('profileTopSongsBody');
        this.highScoresList = document.getElementById('chordTrainerHighScoresList');

        // Streak elements
        this.currentStreakDisplay = document.getElementById('profileCurrentStreak');
        this.longestStreakDisplay = document.getElementById('profileLongestStreak');
        this.totalDaysPracticedDisplay = document.getElementById('profileTotalDaysPracticed');
        this.streakMilestones = document.getElementById('streakMilestones');

        // Progress elements
        this.progressFill = document.getElementById('achievementProgressFill');
        this.progressText = document.getElementById('achievementProgressText');
        this.nextLevelName = document.getElementById('nextLevelName');
        this.nextLevelLvl = document.getElementById('nextLevelLvl');
        this.levelBadge = document.getElementById('profileModalLevelBadge');

        this.generalConfirmModal = document.getElementById('generalConfirmModal');

        this.awardTiers = [
            { count: 10, name: "Riff Starter", icon: "🎸", color: "#64748b" },
            { count: 20, name: "Melody Maker", icon: "🎵", color: "#6366f1" },
            { count: 50, name: "Mic Master", icon: "🎙️", color: "#10b981" },
            { count: 100, name: "Key Commander", icon: "🎹", color: "#2563eb" }, // Darker Blue
            { count: 200, name: "Rhythm Master", icon: "🥁", color: "#dc2626" }, // Bold Red
            { count: 400, name: "String Sorcerer", icon: "🎻", color: "#d946ef" }, // Vibrant Purple/Pink
            { count: 750, name: "Jazz Legend", icon: "🎷", color: "#8b5cf6" }, // Deep Violet
            { count: 1000, name: "Grand Maestro", icon: "🏆", color: "#f59e0b" } // Gold
        ];

        // Leaderboard elements
        this.leaderboardLists = {
            1: document.getElementById('leaderboardList1'),
            2: document.getElementById('leaderboardList2'),
            3: document.getElementById('leaderboardList3'),
            4: document.getElementById('leaderboardList4')
        };
        this.currentLeaderboardTime = 1; // Locked to 1 minute

        this.setupEventListeners();
    }

    setupEventListeners() {
        if (!this.modal) return;
        // Avatar upload
        if (this.changeAvatarBtn && this.avatarInput) {
            this.changeAvatarBtn.addEventListener('click', () => {
                this.avatarInput.click();
            });

            this.avatarInput.addEventListener('change', (e) => {
                if (e.target.files && e.target.files[0]) {
                    this.handleAvatarUpload(e.target.files[0]);
                }
            });
        }

        // Update username
        if (this.updateUsernameBtn) {
            this.updateUsernameBtn.addEventListener('click', () => {
                this.handleUpdateUsername();
            });
        }

        // Change password form
        const changePasswordForm = document.getElementById('profileChangePasswordForm');
        if (changePasswordForm) {
            changePasswordForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleChangePassword();
            });
        }

        if (this.changePasswordBtn) {
            this.changePasswordBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.handleChangePassword();
            });
        }

        // Logout button
        if (this.logoutBtn) {
            this.logoutBtn.addEventListener('click', async () => {
                await this.handleLogout();
            });
        }

        // Share Songs button
        if (this.shareSongsBtn) {
            this.shareSongsBtn.addEventListener('click', () => {
                if (this.onShareSongs) {
                    this.onShareSongs();
                }
            });
        }

        // Accept Songs button
        if (this.acceptSongsBtn) {
            this.acceptSongsBtn.addEventListener('click', () => {
                if (this.onAcceptSongs) {
                    this.onAcceptSongs();
                }
            });
        }

        // Reseed Songs button


        // Close button
        if (this.closeBtn) {
            this.closeBtn.addEventListener('click', (e) => {
                if (e) {
                    e.preventDefault();
                    e.stopPropagation();
                }
                this.hide();
            });
        }

        // Leaderboard Level Switcher
        const levelBtns = this.modal.querySelectorAll('.mode-lvl-btn');
        if (levelBtns.length > 0) {
            levelBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    const lvl = parseInt(btn.dataset.lvl);
                    this.selectedLvl = lvl;
                    
                    // Update UI state of buttons
                    levelBtns.forEach(b => {
                        const isActive = parseInt(b.dataset.lvl) === lvl;
                        b.classList.toggle('active', isActive);
                        b.style.borderColor = isActive ? '#6366f1' : '#e2e8f0';
                        b.style.background = isActive ? '#eff6ff' : '#fff';
                        b.style.color = isActive ? '#6366f1' : '#64748b';
                    });
                    
                    // Refresh data
                    this.renderHighScores();
                });
            });
        }

        // Leaderboard (Tabs removed, now 4 columns)

        // Instrument selection
        if (this.instrumentBtns && this.instrumentBtns.length > 0) {
            this.instrumentBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    const instrument = btn.dataset.instrument;
                    this.updateInstrumentUI(instrument);
                    this.handleInstrumentChange(instrument);
                });
            });
        }

        // Theme selection
        if (this.themeSelect) {
            this.themeSelect.addEventListener('change', (e) => {
                this.handleThemeChange(e.target.value);
            });
        }

        // Close on backdrop click
        if (this.modal) {
            this.modal.addEventListener('click', (e) => {
                if (e.target === this.modal) {
                    this.hide();
                }
            });
        }

        // Enter key handling for password change
        // Feature Toggles


        if (this.adminKeepPlayingToggle) {
            this.adminKeepPlayingToggle.addEventListener('change', (e) => {
                localStorage.setItem('keepMusicPlayingAfterTimelineClose', e.target.checked ? 'true' : 'false');
            });
        }

        if (this.timelineAudioToggle) {
            this.timelineAudioToggle.addEventListener('change', (e) => {
                const user = this.firebaseManager.getCurrentUser();
                const uid = user ? user.uid : 'guest';
                const isEnabled = e.target.checked;
                localStorage.setItem(`feature-timeline-audio-enabled-${uid}`, isEnabled);
            });
        }

        if (this.timelineToggle) {
            this.timelineToggle.addEventListener('change', (e) => {
                const user = this.firebaseManager.getCurrentUser();
                const uid = user ? user.uid : 'guest';
                const isEnabled = e.target.checked;
                localStorage.setItem(`feature-timeline-enabled-${uid}`, isEnabled);

                // Update SongDetailModal live if open
                if (window.appInstance && window.appInstance.songDetailModal && window.appInstance.songDetailModal.scrollingChordsBtn) {
                    window.appInstance.songDetailModal.scrollingChordsBtn.classList.toggle('hidden', !isEnabled);
                }
            });
        }

        if (this.timelineCapoChordsToggle) {
            this.timelineCapoChordsToggle.addEventListener('change', (e) => {
                const user = this.firebaseManager.getCurrentUser();
                const uid = user ? user.uid : 'guest';
                const isEnabled = e.target.checked;
                localStorage.setItem(`feature-timeline-capo-chords-enabled-${uid}`, isEnabled ? 'true' : 'false');

                // Update timeline if open
                if (window.appInstance && window.appInstance.songDetailModal && window.appInstance.songDetailModal.scrollingChordsFrame) {
                    const frame = window.appInstance.songDetailModal.scrollingChordsFrame;
                    if (frame && frame.contentWindow) {
                        frame.contentWindow.postMessage({ type: 'setTimelineCapoChordsEnabled' }, '*');
                    }
                }
            });
        }

        if (this.songMapToggle) {
            this.songMapToggle.addEventListener('change', (e) => {
                const user = this.firebaseManager.getCurrentUser();
                const uid = user ? user.uid : 'guest';
                const isEnabled = e.target.checked;
                localStorage.setItem(`feature-songmap-enabled-${uid}`, isEnabled);

                // Update SongDetailModal live if open
                if (window.appInstance && window.appInstance.songDetailModal && window.appInstance.songDetailModal.songMapBtn) {
                    window.appInstance.songDetailModal.songMapBtn.classList.toggle('hidden', !isEnabled);
                }
            });
        }

        // (removed textNotationToggle)

        if (this.midiToggle) {
            this.midiToggle.addEventListener('change', (e) => {
                const isEnabled = e.target.checked;
                const user = this.firebaseManager.getCurrentUser();
                const uid = user ? user.uid : 'guest';
                localStorage.setItem(`feature-midi-enabled-${uid}`, isEnabled);
                localStorage.setItem(`feature-midi-enabled-global`, isEnabled);

                // Show a small hint that refresh might be needed
                if (window.appInstance && window.appInstance.showInfoModal) {
                    window.appInstance.showInfoModal("MIDI Support", `MIDI support is now ${isEnabled ? 'Enabled' : 'Disabled'}. Please refresh the page if you're in the Chord Timeline view for the change to take full effect.`);
                }
            });
        }

        if (this.notesToggle) {
            this.notesToggle.addEventListener('change', (e) => {
                const user = this.firebaseManager.getCurrentUser();
                const uid = user ? user.uid : 'guest';
                const isEnabled = e.target.checked;
                localStorage.setItem(`feature-notes-enabled-${uid}`, isEnabled);
                
                // Update SongDetailModal live if open
                if (window.appInstance && window.appInstance.songDetailModal && window.appInstance.songDetailModal.songNotesSection) {
                    window.appInstance.songDetailModal.songNotesSection.classList.toggle('hidden', !isEnabled);
                    const songKeyboardSection = document.getElementById('songKeyboardSection');
                    if (songKeyboardSection) {
                        songKeyboardSection.classList.toggle('hidden', !isEnabled);
                    }
                }
            });
        }

        if (this.dualInstrumentToggle) {
            this.dualInstrumentToggle.addEventListener('change', (e) => {
                const user = this.firebaseManager.getCurrentUser();
                const uid = user ? user.uid : 'guest';
                const isEnabled = e.target.checked;
                localStorage.setItem(`feature-dual-instrument-enabled-${uid}`, isEnabled);
                localStorage.setItem(`feature-dual-instrument-enabled-global`, isEnabled);
                
                // Post message to the timeline if active in an iframe
                if (window.appInstance && window.appInstance.songDetailModal && window.appInstance.songDetailModal.scrollingChordsFrame) {
                    try {
                        const frame = window.appInstance.songDetailModal.scrollingChordsFrame;
                        if (frame && frame.contentWindow) {
                            frame.contentWindow.postMessage({
                                type: 'setDualInstrument',
                                enabled: isEnabled
                            }, '*');
                        }
                    } catch (err) {}
                }
            });
        }

        if (this.audioQualitySelect) {
            this.audioQualitySelect.addEventListener('change', (e) => {
                const quality = e.target.value;
                const descMap = {
                    'premium': 'PREMIUM: Full fidelity with reverb',
                    'basic': 'BASIC: Minimal CPU load'
                };
                if (this.audioQualityDesc) this.audioQualityDesc.textContent = descMap[quality] || descMap.premium;
                
                // Set in player
                if (window.appInstance && window.appInstance.songDetailModal && window.appInstance.songDetailModal.sharedAudioPlayer) {
                    window.appInstance.songDetailModal.sharedAudioPlayer.setQuality(quality);
                }
            });
        }

        // Admin Request handlers
        if (this.viewRequestsBtn) {
            this.viewRequestsBtn.addEventListener('click', () => {
                this.showRequestsModal();
            });
        }

        if (this.requestsCloseBtn) {
            this.requestsCloseBtn.addEventListener('click', () => {
                if (this.requestsModal) this.requestsModal.classList.add('hidden');
            });
        }

        if (this.requestsModal) {
            this.requestsModal.addEventListener('click', (e) => {
                if (e.target === this.requestsModal) {
                    this.requestsModal.classList.add('hidden');
                }
            });
        }

        // Admin Administrators handlers
        if (this.viewAdminsBtn) {
            this.viewAdminsBtn.addEventListener('click', () => {
                this.showAdminsModal();
            });
        }

        if (this.adminsCloseBtn) {
            this.adminsCloseBtn.addEventListener('click', () => {
                if (this.adminsModal) this.adminsModal.classList.add('hidden');
            });
        }

        if (this.adminsModal) {
            this.adminsModal.addEventListener('click', (e) => {
                if (e.target === this.adminsModal) {
                    this.adminsModal.classList.add('hidden');
                }
            });
        }

        if (this.addAdminBtn) {
            this.addAdminBtn.addEventListener('click', () => {
                this.handleAddAdmin();
            });
        }

        // Admin Members handlers
        if (this.viewMembersBtn) {
            this.viewMembersBtn.addEventListener('click', () => {
                this.showMembersModal();
            });
        }

        if (this.viewFacebookGroupsBtn) {
            this.viewFacebookGroupsBtn.addEventListener('click', () => {
                window.location.href = 'Marketing.html';
            });
        }

        if (this.membersStatsBtn) {
            this.membersStatsBtn.addEventListener('click', () => {
                this.toggleMembersStatsView();
            });
        }

        if (this.btnStatsTabLogins) {
            this.btnStatsTabLogins.addEventListener('click', () => {
                this.switchStatsTab('logins');
            });
        }

        if (this.btnStatsTabJoined) {
            this.btnStatsTabJoined.addEventListener('click', () => {
                this.switchStatsTab('joined');
            });
        }

        if (this.membersCloseBtn) {
            this.membersCloseBtn.addEventListener('click', () => {
                if (this.membersModal) this.membersModal.classList.add('hidden');
                this.resetMembersModalView();
            });
        }

        if (this.membersModal) {
            this.membersModal.addEventListener('click', (e) => {
                if (e.target === this.membersModal) {
                    this.membersModal.classList.add('hidden');
                    this.resetMembersModalView();
                }
            });
        }

        this.initAdminMembersSort();

        // Fix Request handlers
        if (this.requestFixBtn) {
            this.requestFixBtn.addEventListener('click', () => {
                this.showFixRequestModal();
            });
        }

        if (this.fixRequestCloseBtn) {
            this.fixRequestCloseBtn.addEventListener('click', () => {
                if (this.fixRequestModal) this.fixRequestModal.classList.add('hidden');
            });
        }

        if (this.fixRequestModal) {
            this.fixRequestModal.addEventListener('click', (e) => {
                if (e.target === this.fixRequestModal) {
                    this.fixRequestModal.classList.add('hidden');
                }
            });
        }

        if (this.fixRequestForm) {
            this.fixRequestForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleFixRequestSubmit();
            });
        }

        // Admin Fix Request handlers
        if (this.viewFixRequestsBtn) {
            this.viewFixRequestsBtn.addEventListener('click', () => {
                this.showAdminFixRequestsModal();
            });
        }

        if (this.adminFixRequestsCloseBtn) {
            this.adminFixRequestsCloseBtn.addEventListener('click', () => {
                if (this.adminFixRequestsModal) this.adminFixRequestsModal.classList.add('hidden');
            });
        }

        if (this.adminFixRequestsModal) {
            this.adminFixRequestsModal.addEventListener('click', (e) => {
                if (e.target === this.adminFixRequestsModal) {
                    this.adminFixRequestsModal.classList.add('hidden');
                }
            });
        }

        // Teacher-Student Handlers
        if (this.startTeacherPageBtn) {
            this.startTeacherPageBtn.addEventListener('click', async () => {
                const btn = this.startTeacherPageBtn;
                const originalText = btn.textContent;
                btn.textContent = 'Upgrading...';
                btn.disabled = true;

                const result = await this.firebaseManager.upgradeToTeacher();
                if (result.success) {
                    this.updateTeacherUI({
                        role: 'teacher',
                        teacherCode: result.teacherCode
                    });
                } else {
                    alert('Error starting Teacher Page: ' + result.error);
                }

                btn.textContent = originalText;
                btn.disabled = false;
            });
        }

        if (this.connectTeacherBtn) {
            this.connectTeacherBtn.addEventListener('click', async () => {
                const code = this.teacherCodeInput ? this.teacherCodeInput.value.trim() : '';
                if (!code) return;

                const btn = this.connectTeacherBtn;
                const originalText = btn.textContent;
                btn.textContent = '...';
                btn.disabled = true;
                
                if (this.connectTeacherMsg) {
                    this.connectTeacherMsg.textContent = '';
                    this.connectTeacherMsg.className = 'hidden';
                }

                const result = await this.firebaseManager.connectToTeacher(code);
                
                if (result.success) {
                    if (this.teacherCodeInput) this.teacherCodeInput.value = '';
                    if (this.connectTeacherMsg) {
                        this.connectTeacherMsg.textContent = 'Successfully connected!';
                        this.connectTeacherMsg.className = 'success-msg';
                        this.connectTeacherMsg.style.color = '#16a34a';
                        setTimeout(() => this.connectTeacherMsg.classList.add('hidden'), 3000);
                    }
                    if (this.connectedTeacherDisplay) this.connectedTeacherDisplay.classList.remove('hidden');
                    if (this.connectedTeacherName) this.connectedTeacherName.textContent = result.teacherName;
                } else {
                    if (this.connectTeacherMsg) {
                        this.connectTeacherMsg.textContent = result.error;
                        this.connectTeacherMsg.className = 'error-msg';
                        this.connectTeacherMsg.style.color = '#dc2626';
                    }
                }

                btn.textContent = originalText;
                btn.disabled = false;
            });
        }

        if (this.profileJoinBandBtn) {
            this.profileJoinBandBtn.addEventListener('click', async () => {
                const code = this.profileBandCodeInput ? this.profileBandCodeInput.value.trim() : '';
                if (!code) return;

                const btn = this.profileJoinBandBtn;
                const originalText = btn.textContent;
                btn.textContent = '...';
                btn.disabled = true;
                
                if (this.profileJoinBandMsg) {
                    this.profileJoinBandMsg.textContent = '';
                    this.profileJoinBandMsg.className = 'hidden';
                }

                const result = await this.firebaseManager.joinBand(code);
                
                if (result.success) {
                    if (this.profileBandCodeInput) this.profileBandCodeInput.value = '';
                    if (this.profileJoinBandMsg) {
                        this.profileJoinBandMsg.textContent = `Successfully joined ${result.name}!`;
                        this.profileJoinBandMsg.className = 'success-msg';
                        this.profileJoinBandMsg.style.color = '#16a34a';
                        setTimeout(() => this.profileJoinBandMsg.classList.add('hidden'), 5000);
                    }
                } else {
                    if (this.profileJoinBandMsg) {
                        this.profileJoinBandMsg.textContent = result.error;
                        this.profileJoinBandMsg.className = 'error-msg';
                        this.profileJoinBandMsg.style.color = '#dc2626';
                    }
                }

                btn.textContent = originalText;
                btn.disabled = false;
            });
        }
    }

    updateTeacherUI(userData) {
        if (!userData) return;

        const isTeacher = userData.role === 'teacher';

        if (this.profileTeacherView) {
            this.profileTeacherView.classList.toggle('hidden', !isTeacher);
        }
        if (this.profileStudentView) {
            this.profileStudentView.classList.toggle('hidden', isTeacher);
        }

        if (isTeacher) {
            if (this.profileTeacherCodeDisplay) {
                this.profileTeacherCodeDisplay.textContent = userData.teacherCode || '-';
            }
        } else {
            if (userData.connectedTeacher) {
                // If they have a teacher connected, we should show it.
                if (this.connectedTeacherDisplay) this.connectedTeacherDisplay.classList.remove('hidden');
                
                const connectTeacherFormGroup = document.getElementById('connectTeacherFormGroup');
                const openStudentDashboardBtn = document.getElementById('openStudentDashboardBtn');
                if (connectTeacherFormGroup) connectTeacherFormGroup.style.display = 'none';
                if (openStudentDashboardBtn) {
                    openStudentDashboardBtn.classList.remove('hidden');
                    openStudentDashboardBtn.style.display = 'block';
                }
            } else {
                if (this.connectedTeacherDisplay) this.connectedTeacherDisplay.classList.add('hidden');
                
                const connectTeacherFormGroup = document.getElementById('connectTeacherFormGroup');
                const openStudentDashboardBtn = document.getElementById('openStudentDashboardBtn');
                if (connectTeacherFormGroup) connectTeacherFormGroup.style.display = 'block';
                if (openStudentDashboardBtn) {
                    openStudentDashboardBtn.classList.add('hidden');
                    openStudentDashboardBtn.style.display = 'none';
                }
            }
        }
    }

    _renderStudentProgress(progress) {
        if (!progress) return;

        // --- Homework ---
        const homeworkPanel = document.getElementById('studentHomeworkPanel');
        const homeworkDateEl = document.getElementById('studentHomeworkDate');
        const homeworkTextEl = document.getElementById('studentHomeworkText');
        const homeworkListContainer = document.getElementById('studentHomeworkListContainer') || (homeworkTextEl ? homeworkTextEl.parentElement : null);

        const homeworks = progress.homeworks || [];
        const hwLegacy = progress.homework || {};

        if (homeworks.length > 0 || (hwLegacy.text && hwLegacy.text.trim())) {
            if (homeworkListContainer) {
                homeworkListContainer.innerHTML = '';
                if (homeworks.length > 0) {
                    homeworks.forEach(hw => {
                        const hwEl = document.createElement('div');
                        hwEl.style.cssText = 'background: #ffffff; padding: 10px; border-radius: 8px; border: 1px solid #bfdbfe; display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px; box-sizing: border-box;';
                        if (hw.completed) {
                            hwEl.style.background = '#f1f5f9';
                            hwEl.style.borderColor = '#cbd5e1';
                            hwEl.style.opacity = '0.75';
                        }
                        
                        const checkedIcon = hw.completed ? '✅' : '📌';
                        const textDecoration = hw.completed ? 'line-through' : 'none';
                        const textColor = hw.completed ? '#64748b' : '#1e293b';
                        
                        let dateStr = '';
                        if (hw.date) {
                            const dateObj = new Date(hw.date + 'T00:00:00');
                            dateStr = 'Due: ' + dateObj.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
                        }
                        
                        hwEl.innerHTML = `
                            <span style="font-size: 1rem; line-height: 1.2;">${checkedIcon}</span>
                            <div style="flex: 1; min-width: 0;">
                                <div style="font-size: 0.85rem; color: ${textColor}; text-decoration: ${textDecoration}; white-space: pre-wrap; word-break: break-word; line-height: 1.4;">${hw.text}</div>
                                ${dateStr ? `<div style="font-size: 0.75rem; color: #3b82f6; font-weight: 600; margin-top: 2px;">${dateStr}</div>` : ''}
                            </div>
                        `;
                        homeworkListContainer.appendChild(hwEl);
                    });
                } else {
                    // Legacy single homework fallback
                    const hwEl = document.createElement('div');
                    hwEl.style.cssText = 'background: #ffffff; padding: 10px; border-radius: 8px; border: 1px solid #bfdbfe; display: flex; align-items: flex-start; gap: 8px; box-sizing: border-box;';
                    
                    let dateStr = '';
                    if (hwLegacy.date) {
                        const dateObj = new Date(hwLegacy.date + 'T00:00:00');
                        dateStr = 'Due: ' + dateObj.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
                    }
                    
                    hwEl.innerHTML = `
                        <span style="font-size: 1rem; line-height: 1.2;">📌</span>
                        <div style="flex: 1; min-width: 0;">
                            <div style="font-size: 0.85rem; color: #1e293b; white-space: pre-wrap; word-break: break-word; line-height: 1.4;">${hwLegacy.text}</div>
                            ${dateStr ? `<div style="font-size: 0.75rem; color: #3b82f6; font-weight: 600; margin-top: 2px;">${dateStr}</div>` : ''}
                        </div>
                    `;
                    homeworkListContainer.appendChild(hwEl);
                }
            }
            if (homeworkPanel) homeworkPanel.classList.remove('hidden');
        } else {
            if (homeworkPanel) homeworkPanel.classList.add('hidden');
        }

        // --- Goals ---
        const goalsPanel = document.getElementById('studentGoalsPanel');
        if (goalsPanel) goalsPanel.classList.add('hidden');

        // --- Links ---
        const linksPanel = document.getElementById('studentLinksPanel');
        const linksList = document.getElementById('studentLinksList');
        const links = progress.links || [];
        if (linksList && links.length > 0) {
            linksList.innerHTML = '';
            links.forEach(link => {
                const a = document.createElement('a');
                a.href = link.url;
                a.target = '_blank';
                a.rel = 'noopener noreferrer';
                a.style.cssText = 'display: flex; align-items: center; gap: 8px; padding: 8px 12px; background: white; border-radius: 8px; border: 1px solid #e9d5ff; color: #7c3aed; font-weight: 600; font-size: 0.88rem; text-decoration: none;';
                a.innerHTML = `<span>\ud83d\udd17</span><span style="flex:1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${link.title || link.url}</span><span style="font-size: 10px; color: #a78bfa;">&#x2197;</span>`;
                linksList.appendChild(a);
            });
            if (linksPanel) linksPanel.classList.remove('hidden');
        } else {
            if (linksPanel) linksPanel.classList.add('hidden');
        }
    }

    async handleAvatarUpload(file) {
        if (!file) return;

        // Basic validation
        if (!file.type.startsWith('image/')) {
            alert('Please select an image.');
            return;
        }

        if (file.size > 5 * 1024 * 1024) { // 5MB limit
            alert('Image is too large. Max 5MB.');
            return;
        }

        try {
            // Show loading state
            if (this.changeAvatarBtn) {
                this.changeAvatarBtn.textContent = '...';
                this.changeAvatarBtn.disabled = true;
            }

            const resizedDataUrl = await this.resizeImage(file, 200, 200);

            // Save to Realtime Database via new method
            const result = await this.firebaseManager.uploadUserAvatar(resizedDataUrl);

            if (result.success) {
                // Update UI
                this.updateAvatarUI(resizedDataUrl);

                // Trigger profile label update via global event or reload
                // Since this is in DB now, app.js needs to know to re-fetch.
                // We'll rely on app.js having a listener or us calling a refresh if possible.
                // For now, page refresh is the fallback.
            } else {
                alert('Error updating profile picture: ' + result.error);
            }

        } catch (error) {
            console.error('Avatar upload error:', error);
            alert('Error processing image.');
        } finally {
            if (this.changeAvatarBtn) {
                this.changeAvatarBtn.textContent = '📷';
                this.changeAvatarBtn.disabled = false;
            }
            if (this.avatarInput) this.avatarInput.value = ''; // Reset input
        }
    }

    async show() {
        if (!this.modal) return;

        if (window.appInstance && typeof window.appInstance.pushModalState === 'function') {
            const isInStack = window.appInstance.modalStack && window.appInstance.modalStack.some(m => String(m.id) === 'profile');
            if (!isInStack) {
                window.appInstance.pushModalState('profile', () => this.hide(true));
            }
        }

        this.modal.classList.remove('hidden');

        const user = this.firebaseManager.getCurrentUser();
        const uid = user ? user.uid : 'guest';
        
        if (user) {
            const isReadOnly = this.firebaseManager.isReadOnlyAccount(user);
            const passwordSection = this.modal.querySelector('.profile-password-section');
            const sharingSection = this.modal.querySelector('.profile-sharing-section');
            const pendingSection = this.modal.querySelector('.profile-pending-section');
            if (passwordSection) passwordSection.style.display = isReadOnly ? 'none' : '';
            if (sharingSection) sharingSection.style.display = isReadOnly ? 'none' : '';
            if (pendingSection) pendingSection.style.display = isReadOnly ? 'none' : '';
            if (this.updateUsernameBtn) this.updateUsernameBtn.style.display = isReadOnly ? 'none' : '';
            if (this.changeAvatarBtn) this.changeAvatarBtn.style.display = isReadOnly ? 'none' : '';
            if (this.usernameInput) this.usernameInput.readOnly = isReadOnly;

            if (this.emailDisplay) this.emailDisplay.textContent = user.email || 'No email address';
            if (this.usernameInput) this.usernameInput.value = user.displayName || '';
            
            // Update Avatar UI - Try DB first, then Auth
            let avatarUrl = await this.firebaseManager.getUserAvatar(user.uid);
            if (!avatarUrl) avatarUrl = user.photoURL;
            this.updateAvatarUI(avatarUrl);

            // Fetch extra DB info (role, teacherCode, connectedTeacher)
            const userSnapshot = await this.firebaseManager.database.ref(`users/${user.uid}`).once('value');
            const userData = userSnapshot.val();
            if (userData) {
                this.updateTeacherUI(userData);
                
                // If student and has connectedTeacher, fetch teacher name + progress
                if (userData.role !== 'teacher' && userData.connectedTeacher) {
                    try {
                        const tSnap = await this.firebaseManager.database.ref(`users/${userData.connectedTeacher}`).once('value');
                        const tData = tSnap.val();
                        if (tData && this.connectedTeacherName) {
                            this.connectedTeacherName.textContent = tData.email || 'Teacher';
                            if (this.connectedTeacherDisplay) this.connectedTeacherDisplay.classList.remove('hidden');
                        }
                    } catch (err) {
                        console.warn('Could not load teacher name (ignoring):', err);
                        if (this.connectedTeacherName) {
                            this.connectedTeacherName.textContent = 'Teacher';
                            if (this.connectedTeacherDisplay) this.connectedTeacherDisplay.classList.remove('hidden');
                        }
                    }

                    // Fetch and render student progress
                    try {
                        const progressResult = await this.firebaseManager.getStudentProgressAsStudent();
                        if (progressResult.success && progressResult.progress) {
                            this._renderStudentProgress(progressResult.progress);
                        }
                    } catch (err) {
                        console.warn('Could not load student progress:', err);
                    }
                }
            }
        }

        // Initialize theme select from current body class or localStorage
        if (this.themeSelect) {
            const savedTheme = localStorage.getItem('user-theme') || 'theme-classic';
            this.themeSelect.value = savedTheme;
        }

        // Update switcher UI if needed
        if (window.appInstance && window.appInstance.updateThemeSwitcherUI) {
            window.appInstance.updateThemeSwitcherUI();
        }

        // Update accept songs button visibility
        await this.updateAcceptSongsButton();

        // Reset form
        this.clearErrors();
        this.clearSuccess();
        this.resetForm();

        this.modal.classList.remove('hidden');

        // Reset scroll position - do it after showing to ensure browser respects it
        setTimeout(() => {
            const modalBody = this.modal.querySelector('.modal-body');
            if (modalBody) {
                modalBody.scrollTop = 0;
            }
        }, 50);

        // Initialize instrument selection
        const savedInstrument = localStorage.getItem(`instrument-mode-${uid}`) || 'piano';
        this.updateInstrumentUI(savedInstrument);

        // Initialize feature toggles from localStorage (per-user)
        if (this.timelineAudioToggle) {
            this.timelineAudioToggle.checked = localStorage.getItem(`feature-timeline-audio-enabled-${uid}`) !== 'false';
        }
        if (this.timelineToggle) {
            this.timelineToggle.checked = localStorage.getItem(`feature-timeline-enabled-${uid}`) !== 'false';
        }
        if (this.timelineCapoChordsToggle) {
            this.timelineCapoChordsToggle.checked = localStorage.getItem(`feature-timeline-capo-chords-enabled-${uid}`) !== 'false';
        }
        if (this.songMapToggle) {
            this.songMapToggle.checked = localStorage.getItem(`feature-songmap-enabled-${uid}`) !== 'false';
        }
        if (this.midiToggle) {
            this.midiToggle.checked = localStorage.getItem(`feature-midi-enabled-${uid}`) === 'true';
        }

        if (this.notesToggle) {
            // Default to false (OFF) as requested
            this.notesToggle.checked = localStorage.getItem(`feature-notes-enabled-${uid}`) === 'true';
        }

        if (this.dualInstrumentToggle) {
            // Default to false (OFF) as requested
            this.dualInstrumentToggle.checked = localStorage.getItem(`feature-dual-instrument-enabled-${uid}`) === 'true';
        }

        if (this.audioQualitySelect) {
            const savedQuality = localStorage.getItem('piano_audio_quality') || 'premium';
            this.audioQualitySelect.value = savedQuality;
            
            const descMap = {
                'premium': 'PREMIUM: Full fidelity with reverb',
                'basic': 'BASIC: Minimal CPU load'
            };
            if (this.audioQualityDesc) this.audioQualityDesc.textContent = descMap[savedQuality] || descMap.premium;
        }

        // Update statistics
        this.updateDatabaseSize();
        this.updateStatistics();

        // Check for admin
        if (this.adminSection) {
            const isAdmin = user && this.firebaseManager.isAdmin(user.uid);
            this.adminSection.classList.toggle('hidden', !isAdmin);

            if (isAdmin) {
                // Initialize paywall toggle state
                this.firebaseManager.getGlobalSetting('paywall_active', false).then(isActive => {
                    if (this.adminPaywallToggle) {
                        this.adminPaywallToggle.checked = isActive;
                    }
                });

                // Check if superadmin (jared@vanhensen.nl) to show/hide Keep Music Playing option
                const email = user ? (user.email || '').toLowerCase() : '';
                const isSuperAdmin = (email === 'jared@vanhensen.nl');
                if (this.adminKeepPlayingContainer) {
                    this.adminKeepPlayingContainer.style.display = isSuperAdmin ? 'flex' : 'none';
                }
                if (this.adminKeepPlayingToggle) {
                    const saved = localStorage.getItem('keepMusicPlayingAfterTimelineClose');
                    // Default to true (ON) for jared@vanhensen.nl
                    this.adminKeepPlayingToggle.checked = (saved !== 'false');
                }
            }
        }
    }

    async showRequestsModal() {
        if (!this.requestsModal) return;

        this.requestsModal.classList.remove('hidden');
        this.renderRequests();
    }

    initAdminMembersSort() {
        const fields = {
            'adminSortEmail': 'email',
            'adminSortSource': 'referral',
            'adminSortJoined': 'createdAt',
            'adminSortLastLogin': 'lastLogin',
            'adminSortLoginCount': 'loginCount'
        };

        for (const [id, field] of Object.entries(fields)) {
            const el = document.getElementById(id);
            if (el) {
                el.addEventListener('click', () => {
                    if (this.membersSortField === field) {
                        this.membersSortAsc = !this.membersSortAsc;
                    } else {
                        this.membersSortField = field;
                        this.membersSortAsc = (field === 'email' || field === 'referral'); // Ascending by default for strings, descending for dates
                    }
                    this.updateMembersSortIcons();
                    this.renderMembers();
                });
            }
        }
    }

    updateMembersSortIcons() {
        const fields = {
            'email': document.getElementById('adminSortEmail'),
            'referral': document.getElementById('adminSortSource'),
            'createdAt': document.getElementById('adminSortJoined'),
            'lastLogin': document.getElementById('adminSortLastLogin'),
            'loginCount': document.getElementById('adminSortLoginCount')
        };

        for (const [field, el] of Object.entries(fields)) {
            if (!el) continue;
            const iconEl = el.querySelector('.sort-icon');
            if (iconEl) {
                if (this.membersSortField === field) {
                    iconEl.textContent = this.membersSortAsc ? ' ▲' : ' ▼';
                } else {
                    iconEl.textContent = '';
                }
            }
        }
    }

    async showMembersModal() {
        if (!this.membersModal) return;

        this.resetMembersModalView();
        this.membersModal.classList.remove('hidden');
        this.renderMembers();
    }

    resetMembersModalView() {
        this.isShowingStats = false;
        this.statsActiveTab = 'logins';
        if (this.btnStatsTabLogins && this.btnStatsTabJoined) {
            this.btnStatsTabLogins.classList.add('active');
            this.btnStatsTabJoined.classList.remove('active');
        }
        if (this.membersTableView) this.membersTableView.classList.remove('hidden');
        if (this.membersStatsView) this.membersStatsView.classList.add('hidden');
        if (this.membersStatsBtn) {
            this.membersStatsBtn.textContent = 'Statistics';
            this.membersStatsBtn.className = 'modal-header-btn share-btn';
        }
    }

    toggleMembersStatsView() {
        this.isShowingStats = !this.isShowingStats;
        if (this.isShowingStats) {
            if (this.membersTableView) this.membersTableView.classList.add('hidden');
            if (this.membersStatsView) this.membersStatsView.classList.remove('hidden');
            if (this.membersStatsBtn) {
                this.membersStatsBtn.textContent = 'View List';
                this.membersStatsBtn.className = 'modal-header-btn cancel-btn';
            }
            if (this.cachedUsers) {
                this.renderMembersStats(this.cachedUsers);
            }
        } else {
            if (this.membersTableView) this.membersTableView.classList.remove('hidden');
            if (this.membersStatsView) this.membersStatsView.classList.add('hidden');
            if (this.membersStatsBtn) {
                this.membersStatsBtn.textContent = 'Statistics';
                this.membersStatsBtn.className = 'modal-header-btn share-btn';
            }
            if (this.cachedUsers) {
                this.renderMembersTable(this.cachedUsers);
            }
        }
    }

    switchStatsTab(tabName) {
        if (this.statsActiveTab === tabName) return;
        this.statsActiveTab = tabName;
        
        if (this.btnStatsTabLogins && this.btnStatsTabJoined) {
            if (tabName === 'logins') {
                this.btnStatsTabLogins.classList.add('active');
                this.btnStatsTabJoined.classList.remove('active');
            } else {
                this.btnStatsTabLogins.classList.remove('active');
                this.btnStatsTabJoined.classList.add('active');
            }
        }
        
        if (this.cachedUsers) {
            this.renderMembersStats(this.cachedUsers);
        }
    }

    async renderMembers() {
        if (!this.membersTableBody) return;

        this.membersTableBody.innerHTML = '<tr><td colspan="7" style="text-align: center; padding: 20px;">Loading...</td></tr>';

        try {
            const users = await this.firebaseManager.getAllUsers();
            this.cachedUsers = users;

            if (this.isShowingStats) {
                this.renderMembersStats(users);
            } else {
                this.renderMembersTable(users);
            }
        } catch (error) {
            console.error('Error rendering members:', error);
            this.membersTableBody.innerHTML = '<tr><td colspan="7" style="text-align: center; color: #ef4444; padding: 20px;">Error loading members.</td></tr>';
        }
    }

    renderMembersStats(users) {
        // 1. Filter out the admin themselves (jared@vanhensen.nl)
        const adminEmail = 'jared@vanhensen.nl';
        const filtered = users.filter(u => u.email && u.email.toLowerCase() !== adminEmail);

        // Update Summary Cards
        const totalUsers = filtered.length;
        const now = new Date();
        const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
        const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
        const thirtyDaysAgo = Date.now() - 30 * 24 * 60 * 60 * 1000;

        const activeToday = filtered.filter(u => u.lastLogin && u.lastLogin >= startOfToday).length;
        const active7d = filtered.filter(u => u.lastLogin && u.lastLogin >= sevenDaysAgo).length;
        const active30d = filtered.filter(u => u.lastLogin && u.lastLogin >= thirtyDaysAgo).length;

        const totalUsersEl = document.getElementById('statsTotalUsers');
        const activeTodayEl = document.getElementById('statsActiveToday');
        const active7dEl = document.getElementById('statsActive7d');
        const active30dEl = document.getElementById('statsActive30d');

        if (totalUsersEl) totalUsersEl.textContent = totalUsers;
        if (activeTodayEl) activeTodayEl.textContent = activeToday;
        if (active7dEl) active7dEl.textContent = active7d;
        if (active30dEl) active30dEl.textContent = active30d;

        // Update Chart Title
        const statsChartTitleEl = document.getElementById('statsChartTitle');
        if (statsChartTitleEl) {
            statsChartTitleEl.textContent = this.statsActiveTab === 'logins'
                ? 'Daily Login Activity (Last 30 Days)'
                : 'New Members per Day (Last 30 Days)';
        }

        // 2. Generate daily count map for the last 30 days
        const dailyData = {};
        for (let i = 29; i >= 0; i--) {
            const d = new Date();
            d.setDate(d.getDate() - i);
            const dateKey = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
            dailyData[dateKey] = {
                dateString: dateKey,
                label: d.toLocaleDateString(undefined, { day: '2-digit', month: 'short' }),
                count: 0
            };
        }

        filtered.forEach(u => {
            const timestamp = this.statsActiveTab === 'logins' ? u.lastLogin : u.createdAt;
            if (!timestamp) return;
            const d = new Date(timestamp);
            const dateKey = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
            if (dailyData[dateKey]) {
                dailyData[dateKey].count++;
            }
        });

        const dataArray = Object.values(dailyData);
        const maxCount = Math.max(...dataArray.map(item => item.count), 1);

        // Render Y-Axis
        const yAxisEl = document.getElementById('statsChartYAxis');
        if (yAxisEl) {
            yAxisEl.innerHTML = `
                <div>${maxCount}</div>
                <div>${Math.round(maxCount * 0.75)}</div>
                <div>${Math.round(maxCount * 0.5)}</div>
                <div>${Math.round(maxCount * 0.25)}</div>
                <div>0</div>
            `;
        }

        // Render Grid and Bars
        const gridContainerEl = document.getElementById('statsChartGridContainer');
        if (gridContainerEl) {
            gridContainerEl.innerHTML = '';
            
            // Grid Lines
            const gridLines = document.createElement('div');
            gridLines.className = 'stats-chart-grid-lines';
            gridLines.innerHTML = `
                <div class="stats-chart-grid-line"></div>
                <div class="stats-chart-grid-line"></div>
                <div class="stats-chart-grid-line"></div>
                <div class="stats-chart-grid-line"></div>
                <div class="stats-chart-grid-line"></div>
            `;
            gridContainerEl.appendChild(gridLines);

            // Bars Wrapper
            const barsWrapper = document.createElement('div');
            barsWrapper.className = 'stats-chart-bars';
            const barSpacing = 54; // 38px width + 16px gap
            const totalWidth = dataArray.length * barSpacing + 20;
            barsWrapper.style.width = `${totalWidth}px`;
            gridContainerEl.style.width = `${totalWidth}px`;

            dataArray.forEach((item, index) => {
                const heightPct = (item.count / maxCount) * 100;
                
                const column = document.createElement('div');
                column.className = 'stats-chart-column';
                
                const barWrapper = document.createElement('div');
                barWrapper.className = 'stats-chart-bar-wrapper';
                
                const bar = document.createElement('div');
                bar.className = 'stats-chart-bar';
                bar.style.height = `${heightPct}%`;
                // Apply staggering animation delay for smooth visual effect
                bar.style.animation = `growBar 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${index * 15}ms forwards`;
                
                const tooltip = document.createElement('span');
                tooltip.className = 'stats-chart-bar-tooltip';
                
                const labelAction = this.statsActiveTab === 'logins' ? 'login' : 'new member';
                tooltip.textContent = `${item.count} ${labelAction}${item.count === 1 ? '' : 's'} on ${item.label}`;
                
                bar.appendChild(tooltip);
                barWrapper.appendChild(bar);
                
                const label = document.createElement('div');
                label.className = 'stats-chart-label';
                label.textContent = item.label;
                
                column.appendChild(barWrapper);
                column.appendChild(label);
                barsWrapper.appendChild(column);
            });
            gridContainerEl.appendChild(barsWrapper);

            // Scroll to the end (most recent data on the right)
            const scrollable = document.querySelector('.stats-chart-scrollable');
            if (scrollable) {
                setTimeout(() => {
                    scrollable.scrollLeft = scrollable.scrollWidth;
                }, 50);
            }
        }
    }

    renderMembersTable(users) {
        if (!this.membersTableBody) return;
        this.membersTableBody.innerHTML = '';

        if (users.length === 0) {
            this.membersEmptyMsg?.classList.remove('hidden');
            return;
        }

        this.membersEmptyMsg?.classList.add('hidden');

        this.updateMembersSortIcons();

        // 1. Filter out the admin themselves (jared@vanhensen.nl) to keep the list focused on others
        const adminEmail = 'jared@vanhensen.nl';
        let filtered = users.filter(u => u.email && u.email.toLowerCase() !== adminEmail);

        // 2. Count occurrences of each email to identify duplicates
        const emailCounts = {};
        filtered.forEach(u => {
            const email = (u.email || 'Anon').toLowerCase();
            emailCounts[email] = (emailCounts[email] || 0) + 1;
        });

        // 2.5. Calculate chronological rank based on creation date ascending
        const chronological = [...filtered].sort((a, b) => {
            const dateA = a.createdAt || 0;
            const dateB = b.createdAt || 0;
            return dateA - dateB;
        });
        chronological.forEach((user, index) => {
            user.chronoIndex = index + 1;
        });

        // 3. Sort dynamically
        const sorted = filtered.sort((a, b) => {
            let valA = a[this.membersSortField];
            let valB = b[this.membersSortField];

            // Handle missing values
            if (valA === undefined || valA === null) valA = (this.membersSortField === 'email' || this.membersSortField === 'referral') ? '' : 0;
            if (valB === undefined || valB === null) valB = (this.membersSortField === 'email' || this.membersSortField === 'referral') ? '' : 0;

            if (typeof valA === 'string') {
                return this.membersSortAsc ? valA.localeCompare(valB) : valB.localeCompare(valA);
            } else {
                return this.membersSortAsc ? valA - valB : valB - valA;
            }
        });

        sorted.forEach((user, index) => {
            const email = (user.email || 'Anon').toLowerCase();
            const isDuplicate = emailCounts[email] > 1 && email !== 'anon';
            const dateStr = user.createdAt ? new Date(user.createdAt).toLocaleDateString(undefined, {
                day: '2-digit',
                month: '2-digit',
                year: '2-digit'
            }) : 'Unknown';

            const lastLoginStr = user.lastLogin ? new Date(user.lastLogin).toLocaleDateString(undefined, {
                day: '2-digit',
                month: '2-digit',
                year: '2-digit'
            }) : '-';
            
            const displayEmail = email.length > 35 ? email.substring(0, 32) + '...' : email;

            const tr = document.createElement('tr');
            if (isDuplicate) {
                tr.style.backgroundColor = 'rgba(239, 68, 68, 0.1)'; // Light red background for duplicates
            }

            const isApp = user.isAndroidApp || (user.clientType && user.clientType.includes('Android App'));
            const clientBadge = isApp
                ? `<span style="background: #10b981; color: white; padding: 2px 6px; border-radius: 6px; font-size: 0.75em; font-weight: 700; margin-left: 4px;" title="${user.clientType || 'Android App'}">📱 App</span>`
                : `<span style="background: #94a3b8; color: white; padding: 2px 6px; border-radius: 6px; font-size: 0.75em; font-weight: 700; margin-left: 4px;" title="${user.clientType || 'Browser'}">🌐 Web</span>`;

            tr.innerHTML = `
                <td class="rank-column" style="font-weight: 700; color: #64748b; width: 30px;">${user.chronoIndex}</td>
                <td title="${user.email || 'Anon'}" style="word-break: break-all; max-width: 260px; ${isDuplicate ? 'color: #ef4444; font-weight: 700;' : ''}">
                    ${displayEmail}
                    ${isDuplicate ? ' <span title="Duplicate Email found in database" style="cursor:help;">⚠️</span>' : ''}
                </td>
                <td style="white-space: nowrap; font-size: 0.9em; max-width: 120px; overflow: hidden; text-overflow: ellipsis;" title="${user.referral || ''}">${user.referral || '-'}</td>
                <td style="white-space: nowrap; font-size: 0.85em; width: 80px;">${dateStr}</td>
                <td style="white-space: nowrap; font-size: 0.85em; width: 120px;" title="${user.clientType || ''} (${user.lastLogin ? new Date(user.lastLogin).toLocaleString() : '-'})">${lastLoginStr}${clientBadge}</td>
                <td style="text-align: center; font-weight: 600; font-size: 0.9em; width: 100px;">${user.loginCount || 0}</td>
                <td class="request-actions" style="text-align: center;">
                    <button class="action-btn delete-member-btn" 
                            title="Delete Member" 
                            data-uid="${user.uid}"
                            data-email="${user.email || ''}"
                            style="cursor: pointer; font-size: 1.2em; border: none; background: transparent;">
                        🗑️
                    </button>
                </td>
            `;
            this.membersTableBody.appendChild(tr);
        });

        // Add event listeners for delete buttons
        this.membersTableBody.querySelectorAll('.delete-member-btn').forEach(btn => {
            btn.onmouseenter = (e) => e.target.style.transform = 'scale(1.1)';
            btn.onmouseleave = (e) => e.target.style.transform = 'scale(1)';
            btn.onclick = (e) => {
                const uid = e.currentTarget.dataset.uid;
                const email = e.currentTarget.dataset.email;
                this.confirmationModal.show(
                    'Delete Member',
                    `Are you sure you want to remove <strong>${email}</strong> from the database?<br><br>This action cannot be undone.`,
                    async () => {
                        const result = await this.firebaseManager.deleteUserByAdmin(uid, email);
                        if (result.success) {
                            this.renderMembers();
                        } else {
                            alert('Error deleting member: ' + result.error);
                        }
                    },
                    null,
                    'Delete',
                    'Cancel',
                    'danger'
                 );
            };
        });
    }

    async renderRequests() {
        if (!this.requestsTableBody) return;

        this.requestsTableBody.innerHTML = '<tr><td colspan="4" style="text-align: center; padding: 20px;">Loading...</td></tr>';

        try {
            const requests = await this.firebaseManager.getSongRequests();
            this.requestsTableBody.innerHTML = '';

            if (requests.length === 0) {
                this.requestsEmptyMsg?.classList.remove('hidden');
                return;
            }

            this.requestsEmptyMsg?.classList.add('hidden');

            // Sort by timestamp descending
            const sorted = requests.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));

            sorted.forEach(req => {
                const date = req.timestamp ? new Date(req.timestamp).toLocaleDateString() : 'Unknown';
                const tr = document.createElement('tr');
                tr.className = 'request-row';
                const isFulfilled = req.status === 'fulfilled';
                
                tr.innerHTML = `
                    <td>${req.artist || '-'}</td>
                    <td>${req.title || '-'}</td>
                    <td>${req.userEmail || 'Anon'}</td>
                    <td>${date}</td>
                    <td class="request-actions">
                        <button class="action-btn fulfill-btn ${isFulfilled ? 'fulfilled' : ''}" 
                                title="Mark as Done & Email User" 
                                data-id="${req.requestId}" 
                                data-email="${req.userEmail || ''}"
                                data-artist="${req.artist || ''}"
                                data-title="${req.title || ''}"
                                ${isFulfilled ? 'disabled' : ''}
                                style="cursor: ${isFulfilled ? 'default' : 'pointer'};">
                            <span class="btn-icon">${isFulfilled ? '✔️' : '✅'}</span><span class="btn-text"> DONE</span>
                        </button>
                        <button class="action-btn delete-req-btn" 
                                title="Delete Request" 
                                data-id="${req.requestId}"
                                style="cursor: pointer;">
                            🗑️
                        </button>
                    </td>
                `;
                this.requestsTableBody.appendChild(tr);
            });

            // Add event listeners for the new buttons
            this.requestsTableBody.querySelectorAll('.fulfill-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const reqId = e.currentTarget.dataset.id;
                    const email = e.currentTarget.dataset.email;
                    const artist = e.currentTarget.dataset.artist;
                    const title = e.currentTarget.dataset.title;
                    this.handleFulfillRequest(reqId, email, artist, title);
                });
            });

            // Admin Paywall Toggle
            if (this.adminPaywallToggle) {
                this.adminPaywallToggle.addEventListener('change', async () => {
                    const isActive = this.adminPaywallToggle.checked;
                    const result = await this.firebaseManager.updateGlobalSetting('paywall_active', isActive);
                    if (!result.success) {
                        // Revert UI if failed
                        this.adminPaywallToggle.checked = !isActive;
                        alert('Failed to update paywall status: ' + result.error);
                    }
                });
            }

            this.requestsTableBody.querySelectorAll('.delete-req-btn').forEach(btn => {
                btn.onmouseenter = (e) => e.target.style.transform = 'scale(1.05)';
                btn.onmouseleave = (e) => e.target.style.transform = 'scale(1)';
                btn.onclick = (e) => {
                    const reqId = e.currentTarget.dataset.id;
                    this.confirmationModal.show(
                        'Delete Request',
                        'Are you sure you want to delete this request?',
                        async () => {
                            const result = await this.firebaseManager.deleteSongRequest(reqId);
                            if (result.success) this.renderRequests();
                        },
                        null,
                        'Delete',
                        'Cancel',
                        'danger'
                    );
                };
            });
        } catch (error) {
            console.error('Error rendering requests:', error);
            this.requestsTableBody.innerHTML = '<tr><td colspan="4" style="text-align: center; color: #ef4444; padding: 20px;">Error loading requests.</td></tr>';
        }
    }

    async handleFulfillRequest(requestId, email, artist, title) {
        this.confirmationModal.show(
            'Fulfill Request',
            `Mark <strong>${title}</strong> by <strong>${artist}</strong> as fulfilled?<br><br>An email notification will be prepared for the requester.`,
            async () => {
                try {
                    const result = await this.firebaseManager.fulfillSongRequest(requestId);
                    if (result.success) {
                        this.renderRequests();

                        // Notification Logic
                        if (email && email.includes('@')) {
                            const subject = encodeURIComponent(`Your Song Request Fulfilled: ${title}`);
                            const body = encodeURIComponent(`Hey! \n\nGreat news! Your request for "${title}" by "${artist}" has been fulfilled. You can now find it in the public library! \n\nKeep on playing! \n\n- Pop Song Chord Book Team`);
                            
                            // Delay slightly to allow UI to update, then open email
                            setTimeout(() => {
                                window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
                            }, 500);
                        }
                    } else {
                        alert('Error updating request: ' + result.error);
                    }
                } catch (error) {
                    console.error('Fulfillment error:', error);
                }
            },
            null,
            'Mark DONE',
            'Cancel'
        );
    }

    async updateStatistics() {
        if (!this.songManager) return;

        const songs = this.songManager.getAllSongs();

        // 1. Total Practice Count
        const total = songs.reduce((sum, song) => sum + (parseInt(song.practiceCount) || 0), 0);
        if (this.totalPracticeDisplay) {
            this.totalPracticeDisplay.textContent = total;
            this.totalPracticeDisplay.style.fontWeight = '700';
            this.totalPracticeDisplay.style.fontSize = '1.2em';
            this.totalPracticeDisplay.style.color = 'var(--primary-color, #6366f1)';
        }

        // Calculate and Update Level Badge
        if (this.levelBadge) {
            let currentLevel = 0;
            for (let i = 0; i < this.awardTiers.length; i++) {
                if (total >= this.awardTiers[i].count) {
                    currentLevel = i + 1;
                } else {
                    break;
                }
            }

            if (currentLevel > 0) {
                this.levelBadge.textContent = `LVL ${currentLevel}`;
                this.levelBadge.classList.remove('hidden');
            } else {
                this.levelBadge.classList.add('hidden');
            }
        }

        // 2. Render Top 10 Table
        this.renderTopSongs(songs);

        // 3. Render Achievements/Awards
        this.renderAchievements(total);

        // 4. Render Chord Trainer High Scores
        this.renderHighScores();

        // 5. Update Practice Streak
        this.updateStreakDisplay();
    }

    async updateStreakDisplay() {
        const user = this.firebaseManager.getCurrentUser();
        if (!user) return;

        const stats = await this.firebaseManager.getPracticeStats(user.uid);
        if (!stats) return;

        if (this.currentStreakDisplay) this.currentStreakDisplay.textContent = stats.currentStreak || 0;
        if (this.longestStreakDisplay) this.longestStreakDisplay.textContent = stats.longestStreak || 0;
        if (this.totalDaysPracticedDisplay) this.totalDaysPracticedDisplay.textContent = stats.totalDaysPracticed || 0;

        // Unlock milestones
        if (this.streakMilestones) {
            const badges = this.streakMilestones.querySelectorAll('.milestone-badge');
            badges.forEach(badge => {
                const days = parseInt(badge.getAttribute('data-days'));
                if (stats.longestStreak >= days) {
                    badge.classList.add('unlocked');
                    badge.style.opacity = '1';
                    badge.style.filter = 'grayscale(0)';
                } else {
                    badge.classList.remove('unlocked');
                    badge.style.opacity = '0.5';
                    badge.style.filter = 'grayscale(1)';
                }
            });
        }
    }

    renderHighScores() {
        if (!this.highScoresList) return;

        const highScores = JSON.parse(localStorage.getItem('chordTrainerHighScores') || '{}');
        const diffSuffix = this.selectedLvl > 1 ? `_L${this.selectedLvl}` : "";
        const modeNames = {
            1: 'Shape / Chord',
            2: 'Play Chord',
            3: 'Notes / Chord',
            4: 'Chord / Notes'
        };
        const modeIcons = {
            1: '👁️',
            2: '🎹',
            3: '📝',
            4: '👂'
        };
        const timeColor = '#3b82f6'; // 2M - Blue

        this.highScoresList.innerHTML = '';
        
        // Render 4 tiles (4 modes, 1 MIN)
        for (let m = 1; m <= 4; m++) {
            const scoreKey = `mode${m}${diffSuffix}_1m`;
            const score = highScores[scoreKey] || 0;
            const card = document.createElement('div');
            card.className = 'achievement-card unlocked';
            card.style.setProperty('--tier-color', timeColor);
            card.innerHTML = `
                <div class="achievement-icon" style="font-size: 1.4rem; margin: 5px 0;">${modeIcons[m]}</div>
                <div class="achievement-name" style="font-size: 0.65rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-weight: 900;" title="${modeNames[m]}">${modeNames[m]}</div>
                <div class="achievement-count" style="font-size: 1.1rem; font-weight: 900; color: white;">${score} <span style="font-size: 0.6rem; opacity: 0.7;">pts</span></div>
            `;
            this.highScoresList.appendChild(card);
        }
        
        // Also render leadereboards
        this.renderLeaderboard();
    }

    async renderLeaderboard() {
        // Render ALL 4 categories into their respective columns
        for (let m = 1; m <= 4; m++) {
            const listEl = this.leaderboardLists[m];
            if (!listEl) continue;

            listEl.innerHTML = '<div class="leaderboard-empty" style="font-size: 0.6rem;">...</div>';
            
            const diffSuffix = this.selectedLvl > 1 ? `_L${this.selectedLvl}` : "";
            const modeKey = `mode${m}${diffSuffix}_1m`;
            const top10 = await this.firebaseManager.getLeaderboard(modeKey);
            
            listEl.innerHTML = '';
            
            if (top10.length === 0) {
                listEl.innerHTML = '<div class="leaderboard-empty" style="font-size: 0.6rem; color: #94a3b8; text-align: center; padding: 10px 0;">No scores yet</div>';
            } else {
                top10.forEach((entry, index) => {
                    const rank = index + 1;
                    const entryEl = document.createElement('div');
                    entryEl.className = `leaderboard-entry rank-${rank} compact`;
                    entryEl.style.fontSize = '0.7rem';
                    entryEl.style.padding = '4px 6px';
                    entryEl.style.marginBottom = '2px';
                    entryEl.innerHTML = `
                        <div class="rank-badge" style="width: 16px; height: 16px; font-size: 0.6rem; min-width: 16px;">${rank}</div>
                        <div class="leaderboard-name" style="font-size: 0.65rem; max-width: 60px; overflow: hidden; text-overflow: ellipsis;">${entry.username || 'Anon'}</div>
                        <div class="leaderboard-score" style="font-size: 0.6rem; font-weight: 700;">${entry.score}</div>
                    `;
                    listEl.appendChild(entryEl);
                });
            }
        }
    }

    renderTopSongs(songs) {
        if (!this.topSongsBody) return;

        // Filter for songs with more than 0 practices
        const practicedSongs = songs.filter(song => (parseInt(song.practiceCount) || 0) > 0);

        // Sort by practice count descending
        const sorted = [...practicedSongs].sort((a, b) => (parseInt(b.practiceCount) || 0) - (parseInt(a.practiceCount) || 0));
        const top10 = sorted.slice(0, 10);

        this.topSongsBody.innerHTML = '';

        if (top10.length === 0) {
            const tr = document.createElement('tr');
            tr.innerHTML = `<td colspan="4" style="text-align: center; padding: 20px; color: #64748b; font-style: italic;">No songs practiced yet. Start practicing to see your top songs!</td>`;
            this.topSongsBody.appendChild(tr);
            return;
        }

        top10.forEach((song, index) => {
            const count = parseInt(song.practiceCount) || 0;

            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td class="rank-column">${index + 1}</td>
                <td style="font-weight: 600;">${song.title}</td>
                <td style="font-size: 0.9em; color: #64748b;">${song.artist}</td>
                <td style="text-align: center; font-weight: 700; display: flex; align-items: center; justify-content: center; gap: 8px;">
                    ${count}
                    <button class="reset-practice-btn" data-id="${song.id}" title="Reset to 0" style="background: none; border: none; cursor: pointer; font-size: 1.1em; opacity: 0.7; transition: opacity 0.2s;">🔄</button>
                </td>
            `;
            this.topSongsBody.appendChild(tr);
        });

        // Add event listeners for reset buttons
        this.topSongsBody.querySelectorAll('.reset-practice-btn').forEach(btn => {
            btn.addEventListener('mouseenter', (e) => e.target.style.opacity = '1');
            btn.addEventListener('mouseleave', (e) => e.target.style.opacity = '0.7');
            btn.addEventListener('click', (e) => {
                const songId = e.currentTarget.dataset.id;
                const song = this.songManager.getSongById(songId);
                
                if (song && this.confirmationModal) {
                    this.confirmationModal.show(
                        'Reset Practice Count',
                        `Are you sure you want to reset the practice count for "${song.title}" to 0?`,
                        async () => {
                            try {
                                await this.songManager.resetPracticeCount(songId);
                                this.updateStatistics();
                            } catch (error) {
                                console.error('Error resetting practice count:', error);
                                alert('Failed to reset count.');
                            }
                        },
                        null,
                        'Reset',
                        'Cancel',
                        'danger'
                    );
                }
            });
        });
    }

    renderAchievements(totalPractice) {
        if (!this.achievementsList) return;

        // Reset container styling to use CSS Grid for perfect alignment
        this.achievementsList.innerHTML = '';
        this.achievementsList.classList.add('achievements-grid');
        this.achievementsList.style.display = 'grid'; // Ensure grid is active

        let nextTier = null;
        let currentTierIndex = -1;

        this.awardTiers.forEach((tier, index) => {
            const isUnlocked = totalPractice >= tier.count;
            if (isUnlocked) currentTierIndex = index;
            if (!isUnlocked && !nextTier) nextTier = tier;

            const card = document.createElement('div');
            card.className = `achievement-card ${isUnlocked ? 'unlocked' : 'locked'}`;

            // Use CSS variables for the dynamic color
            card.style.setProperty('--tier-color', tier.color);

            // Using consistent structure with improved typography
            card.innerHTML = `
                <div class="achievement-level">Level ${index + 1}</div>
                <div class="achievement-icon ${isUnlocked ? '' : 'grayscale'}">
                    ${tier.icon}
                    ${!isUnlocked ? '<span class="lock-indicator">🔒</span>' : ''}
                </div>
                <div class="achievement-name">${tier.name}</div>
                <div class="achievement-count">${tier.count} Practices</div>
            `;
            this.achievementsList.appendChild(card);
        });

        // Update Progress Bar
        if (this.progressFill && this.progressText) {
            let percentage = 0;
            let currentGoal = 0;
            let prevGoal = currentTierIndex >= 0 ? this.awardTiers[currentTierIndex].count : 0;

            if (nextTier) {
                currentGoal = nextTier.count;
                // Calculate progress between tiers for a smoother feel
                const range = currentGoal - prevGoal;
                const progressInRange = totalPractice - prevGoal;
                percentage = Math.min(100, Math.max(0, (progressInRange / range) * 100));

                this.nextLevelName.textContent = nextTier.name;
                this.nextLevelLvl.textContent = `Level ${this.awardTiers.indexOf(nextTier) + 1}`;
                this.progressText.textContent = `${totalPractice} / ${currentGoal} Practices`;
            } else {
                // All tiers achieved
                percentage = 100;
                this.nextLevelName.textContent = "Grand Maestro Maxed!";
                this.nextLevelLvl.textContent = "MAX LEVEL";
                this.progressText.textContent = `${totalPractice} Practices Total`;
            }

            this.progressFill.style.width = `${percentage}%`;
        }
    }

    getAwardForCount(count) {
        // Find highest tier reached (iterate backwards since tiers are now 10..1000)
        for (let i = this.awardTiers.length - 1; i >= 0; i--) {
            if (count >= this.awardTiers[i].count) return this.awardTiers[i];
        }
        return null;
    }

    async updateDatabaseSize() {
        if (!this.databaseSizeDisplay || !this.songManager) return;

        try {
            const songs = this.songManager.getAllSongs();

            // Calculate size by serializing the songs data to JSON
            // We'll also include an estimate for setlists and other metadata
            const songsJson = JSON.stringify(songs);

            // Get local storage keys for this user as well (e.g. setlists stored locally or other keys)
            // But primarily we want the DB content.
            // approx adding 20% for overhead and other small objects like user profile/avatars etc.
            let byteSize = songsJson.length;

            // Try to add setlists size if available
            if (window.appInstance && window.appInstance.setlistManager) {
                const setlists = window.appInstance.setlistManager.getAllSetlists();
                byteSize += JSON.stringify(setlists).length;
            }

            const formattedSize = this.formatBytes(byteSize);
            this.databaseSizeDisplay.textContent = formattedSize;
        } catch (error) {
            console.error('Error calculating database size:', error);
            this.databaseSizeDisplay.textContent = 'Unknown';
        }
    }

    formatBytes(bytes, decimals = 2) {
        if (bytes === 0) return '0 Bytes';

        const k = 1024;
        const dm = decimals < 0 ? 0 : decimals;
        const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];

        const i = Math.floor(Math.log(bytes) / Math.log(k));

        return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
    }

    async updateAcceptSongsButton() {
        if (!this.acceptSongsBtn) return;

        const user = this.firebaseManager.getCurrentUser();
        if (!user || !user.uid) {
            this.acceptSongsBtn.classList.add('hidden');
            return;
        }

        try {
            const count = await this.firebaseManager.getPendingSongsCount(user.uid);
            if (count > 0) {
                this.acceptSongsBtn.classList.remove('hidden');
                this.acceptSongsBtn.textContent = `Accept New Songs (${count})`;
            } else {
                this.acceptSongsBtn.classList.add('hidden');
            }
        } catch (error) {
            console.error('Error updating accept songs button:', error);
            this.acceptSongsBtn.classList.add('hidden');
        }
    }

    hide(fromPopState = false) {
        if (!fromPopState && window.appInstance) {
            window.appInstance.popModalState('profile');
        }
        if (this.modal) {
            this.modal.classList.add('hidden');
        }
        this.clearErrors();
        this.clearSuccess();
        this.resetForm();
    }

    async handleUpdateUsername() {
        const newUsername = this.usernameInput?.value.trim();

        if (!newUsername) {
            if (this.confirmationModal) {
                this.confirmationModal.show('Validation Error', 'Please enter a username.', () => {}, null, 'OK', null, 'primary', true);
            } else {
                alert('Please enter a username.');
            }
            return;
        }

        if (this.updateUsernameBtn) {
            this.updateUsernameBtn.disabled = true;
            this.updateUsernameBtn.textContent = '...';
        }

        try {
            const result = await this.firebaseManager.updateUsername(newUsername);
            if (result.success) {
                const proceed = () => {
                    if (this.onAuthSuccess) {
                        this.onAuthSuccess(result.user);
                    }
                };
                if (this.confirmationModal) {
                    this.confirmationModal.show('Success', 'Username successfully updated!', proceed, null, 'OK', null, 'primary', true);
                } else {
                    alert('Username successfully updated!');
                    proceed();
                }
            } else {
                const errMsg = 'Error updating username: ' + (result.error || 'Unknown error');
                if (this.confirmationModal) {
                    this.confirmationModal.show('Error', errMsg, () => {}, null, 'OK', null, 'primary', true);
                } else {
                    alert(errMsg);
                }
            }
        } catch (error) {
            console.error('Update username error:', error);
            if (this.confirmationModal) {
                this.confirmationModal.show('Error', 'An error occurred.', () => {}, null, 'OK', null, 'primary', true);
            } else {
                alert('An error occurred.');
            }
        } finally {
            if (this.updateUsernameBtn) {
                this.updateUsernameBtn.disabled = false;
                this.updateUsernameBtn.textContent = 'Save';
            }
        }
    }

    async handleChangePassword() {
        if (this.firebaseManager && this.firebaseManager.isReadOnlyAccount()) {
            this.showError('Password changes are disabled for the shared Bunkhouse account.');
            return;
        }
        const currentPassword = this.currentPasswordInput?.value;
        const newPassword = this.newPasswordInput?.value;
        const confirmPassword = this.confirmPasswordInput?.value;

        // Validation
        if (!currentPassword) {
            this.showError('Please enter your current password.');
            return;
        }

        if (!newPassword) {
            this.showError('Please enter a new password.');
            return;
        }

        if (newPassword.length < 6) {
            this.showError('New password must be at least 6 characters long.');
            return;
        }

        if (newPassword !== confirmPassword) {
            this.showError('New passwords do not match.');
            return;
        }

        // Show loading state
        this.setLoading(true);
        this.clearErrors();
        this.clearSuccess();

        try {
            // First, re-authenticate the user with current password
            const user = this.firebaseManager.getCurrentUser();
            if (!user || !user.email) {
                this.showError('No user logged in.');
                this.setLoading(false);
                return;
            }

            // Re-authenticate to verify current password
            const credential = firebase.auth.EmailAuthProvider.credential(
                user.email,
                currentPassword
            );

            await user.reauthenticateWithCredential(credential);

            // Now change the password
            const result = await this.firebaseManager.changePassword(newPassword);

            if (result.success) {
                this.showSuccess('Password successfully changed!');
                this.resetForm();
                // Clear form after 2 seconds
                setTimeout(() => {
                    this.clearSuccess();
                }, 2000);
            } else {
                this.showError(result.error || 'Password change failed.');
            }
        } catch (error) {
            console.error('Change password error:', error);
            const errorMessage = this.firebaseManager.getAuthErrorMessage(error.code) ||
                error.message ||
                'An error occurred. Please try again.';
            this.showError(errorMessage);
        } finally {
            this.setLoading(false);
        }
    }

    async handleLogout() {
        if (window.appInstance && window.appInstance.showGeneralConfirm) {
            window.appInstance.showGeneralConfirm(
                "Logout",
                "Are you sure you want to log out?",
                async () => {
                    const result = await this.firebaseManager.signOut();
                    if (result.success) {
                        this.hide();
                        if (this.onSignOut) {
                            this.onSignOut();
                        }
                    } else {
                        alert('Logout failed: ' + (result.error || 'Unknown error'));
                    }
                },
                "Log Out",
                "Stay Logged In",
                "danger"
            );
        } else {
            // Fallback to standard confirm if appInstance is not available
            if (confirm('Are you sure you want to log out?')) {
                const result = await this.firebaseManager.signOut();
                if (result.success) {
                    this.hide();
                    if (this.onSignOut) {
                        this.onSignOut();
                    }
                } else {
                    alert('Logout failed: ' + (result.error || 'Unknown error'));
                }
            }
        }
    }


    showError(message) {
        if (this.changePasswordError) {
            this.changePasswordError.textContent = message;
            this.changePasswordError.classList.remove('hidden');
        }
        if (this.changePasswordSuccess) {
            this.changePasswordSuccess.classList.add('hidden');
        }
    }

    showSuccess(message) {
        if (this.changePasswordSuccess) {
            this.changePasswordSuccess.textContent = message;
            this.changePasswordSuccess.classList.remove('hidden');
        }
        if (this.changePasswordError) {
            this.changePasswordError.classList.add('hidden');
        }
    }

    clearErrors() {
        if (this.changePasswordError) {
            this.changePasswordError.textContent = '';
            this.changePasswordError.classList.add('hidden');
        }
    }

    clearSuccess() {
        if (this.changePasswordSuccess) {
            this.changePasswordSuccess.textContent = '';
            this.changePasswordSuccess.classList.add('hidden');
        }
    }

    setLoading(loading) {
            this.changePasswordBtn.textContent = loading ? 'Changing...' : 'Change Password';
        if (this.currentPasswordInput) {
            this.currentPasswordInput.disabled = loading;
        }
        if (this.newPasswordInput) {
            this.newPasswordInput.disabled = loading;
        }
        if (this.confirmPasswordInput) {
            this.confirmPasswordInput.disabled = loading;
        }
    }

    resetForm() {
        if (this.currentPasswordInput) {
            this.currentPasswordInput.value = '';
        }
        if (this.newPasswordInput) {
            this.newPasswordInput.value = '';
        }
        if (this.confirmPasswordInput) {
            this.confirmPasswordInput.value = '';
        }
        if (this.fixRequestTitle) {
            this.fixRequestTitle.value = '';
        }
        if (this.fixRequestDetails) {
            this.fixRequestDetails.value = '';
        }
    }

    showFixRequestModal() {
        if (!this.fixRequestModal) return;
        this.fixRequestModal.classList.remove('hidden');
        if (this.fixRequestError) this.fixRequestError.classList.add('hidden');
        if (this.fixRequestSuccess) this.fixRequestSuccess.classList.add('hidden');
        if (this.fixRequestTitle) this.fixRequestTitle.value = '';
        if (this.fixRequestDetails) this.fixRequestDetails.value = '';
    }

    async handleFixRequestSubmit() {
        const title = this.fixRequestTitle?.value.trim();
        const details = this.fixRequestDetails?.value.trim();
        if (!title || !details) return;

        const user = this.firebaseManager.getCurrentUser();
        if (!user) {
            if (this.fixRequestError) {
                this.fixRequestError.textContent = 'You must be logged in to submit a request.';
                this.fixRequestError.classList.remove('hidden');
            }
            return;
        }

        const submitBtn = document.getElementById('submitFixRequestBtn');
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Submitting...';
        }

        try {
            const result = await this.firebaseManager.addFixRequest(user.uid, user.email, title, details);
            if (result.success) {
                if (this.fixRequestSuccess) {
                    this.fixRequestSuccess.textContent = 'Request submitted successfully! Thank you.';
                    this.fixRequestSuccess.classList.remove('hidden');
                }
                if (this.fixRequestTitle) this.fixRequestTitle.value = '';
                if (this.fixRequestDetails) this.fixRequestDetails.value = '';
                
                setTimeout(() => {
                    if (this.fixRequestModal) this.fixRequestModal.classList.add('hidden');
                }, 2000);
            } else {
                if (this.fixRequestError) {
                    this.fixRequestError.textContent = 'Error: ' + result.error;
                    this.fixRequestError.classList.remove('hidden');
                }
            }
        } catch (error) {
            console.error('Fix request submission error:', error);
            if (this.fixRequestError) {
                this.fixRequestError.textContent = 'An unexpected error occurred.';
                this.fixRequestError.classList.remove('hidden');
            }
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = 'Submit Request';
            }
        }
    }

    async showAdminFixRequestsModal() {
        if (!this.adminFixRequestsModal) return;
        this.adminFixRequestsModal.classList.remove('hidden');
        this.renderFixRequests();
    }

    async renderFixRequests() {
        if (!this.adminFixRequestsTableBody) return;

        this.adminFixRequestsTableBody.innerHTML = '<tr><td colspan="4" style="text-align: center; padding: 20px;">Loading...</td></tr>';

        try {
            const requests = await this.firebaseManager.getFixRequests();
            this.adminFixRequestsTableBody.innerHTML = '';

            if (requests.length === 0) {
                this.adminFixRequestsEmpty?.classList.remove('hidden');
                return;
            }

            this.adminFixRequestsEmpty?.classList.add('hidden');

            // Sort by timestamp descending
            const sorted = requests.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));

            sorted.forEach(req => {
                const date = req.timestamp ? new Date(req.timestamp).toLocaleDateString(undefined, {
                    day: '2-digit',
                    month: '2-digit',
                    year: '2-digit'
                }) : 'Unknown';
                const tr = document.createElement('tr');
                tr.className = 'fix-request-row';
                const isFulfilled = req.status === 'fulfilled';
                
                tr.innerHTML = `
                    <td class="fix-req-main-cell" style="padding: 12px; font-size: 0.9em;">
                        <div class="fix-req-title-wrapper" style="cursor: pointer; display: flex; align-items: baseline; gap: 8px;" data-id="${req.requestId}">
                            <div style="font-weight: 700; color: #1e293b;">${req.title || 'No Title'}</div>
                            <span class="toggle-icon" style="font-size: 0.8em; color: #64748b; transition: transform 0.2s;">▼</span>
                        </div>
                        <div class="fix-req-details hidden" style="font-size: 0.85em; color: #475569; white-space: pre-wrap; margin-top: 8px; padding-top: 8px; border-top: 1px solid #f1f5f9;">${req.details || req.description || '-'}</div>
                    </td>
                    <td class="fix-req-user-cell" style="padding: 12px; font-size: 0.85em; color: #64748b;">${req.userEmail || 'Anon'}</td>
                    <td class="fix-req-date-cell" style="padding: 12px; font-size: 0.85em; color: #64748b; white-space: nowrap;">${date}</td>
                    <td class="fix-req-actions-cell" style="padding: 12px;">
                        <div style="display: flex; gap: 8px;">
                            <button class="action-btn fulfill-fix-btn ${isFulfilled ? 'fulfilled' : ''}" 
                                    title="Mark as Done" 
                                    data-id="${req.requestId}" 
                                    ${isFulfilled ? 'disabled' : ''}
                                    style="cursor: ${isFulfilled ? 'default' : 'pointer'}; padding: 6px 10px; border-radius: 6px; border: 1px solid #e2e8f0; background: ${isFulfilled ? '#f1f5f9' : '#fff'};">
                                ${isFulfilled ? '✔️' : '✅'}
                            </button>
                            <button class="action-btn delete-fix-btn" 
                                    title="Delete Request" 
                                    data-id="${req.requestId}"
                                    style="cursor: pointer; padding: 6px 10px; border-radius: 6px; border: 1px solid #e2e8f0; background: #fff;">
                                🗑️
                            </button>
                        </div>
                    </td>
                `;
                this.adminFixRequestsTableBody.appendChild(tr);
            });

            // Add toggle listeners
            this.adminFixRequestsTableBody.querySelectorAll('.fix-req-title-wrapper').forEach(wrapper => {
                wrapper.addEventListener('click', () => {
                    const row = wrapper.closest('tr');
                    const details = row.querySelector('.fix-req-details');
                    const icon = wrapper.querySelector('.toggle-icon');
                    const isHidden = details.classList.contains('hidden');
                    
                    details.classList.toggle('hidden');
                    icon.style.transform = isHidden ? 'rotate(180deg)' : 'rotate(0deg)';
                });
            });

            // Add event listeners
            this.adminFixRequestsTableBody.querySelectorAll('.fulfill-fix-btn').forEach(btn => {
                btn.addEventListener('click', async (e) => {
                    const reqId = e.currentTarget.dataset.id;
                    const result = await this.firebaseManager.fulfillFixRequest(reqId);
                    if (result.success) this.renderFixRequests();
                });
            });

            this.adminFixRequestsTableBody.querySelectorAll('.delete-fix-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const reqId = e.currentTarget.dataset.id;
                    this.confirmationModal.show(
                        'Delete Request',
                        'Are you sure you want to delete this fix/feature request?',
                        async () => {
                            const result = await this.firebaseManager.deleteFixRequest(reqId);
                            if (result.success) this.renderFixRequests();
                        },
                        null,
                        'Delete',
                        'Cancel',
                        'danger'
                    );
                });
            });

        } catch (error) {
            console.error('Error rendering fix requests:', error);
            this.adminFixRequestsTableBody.innerHTML = '<tr><td colspan="4" style="text-align: center; color: #ef4444; padding: 20px;">Error loading requests.</td></tr>';
        }
    }


    resizeImage(file, maxWidth, maxHeight) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = (event) => {
                const img = new Image();
                img.src = event.target.result;
                img.onload = () => {
                    const canvas = document.createElement('canvas');
                    let width = img.width;
                    let height = img.height;

                    if (width > height) {
                        if (width > maxWidth) {
                            height *= maxWidth / width;
                            width = maxWidth;
                        }
                    } else {
                        if (height > maxHeight) {
                            width *= maxHeight / height;
                            height = maxHeight;
                        }
                    }

                    canvas.width = width;
                    canvas.height = height;
                    const ctx = canvas.getContext('2d');
                    ctx.drawImage(img, 0, 0, width, height);

                    const dataUrl = canvas.toDataURL('image/jpeg', 0.7);
                    resolve(dataUrl);
                };
                img.onerror = reject;
            };
            reader.onerror = reject;
        });
    }

    updateAvatarUI(photoURL) {
        if (!this.avatarDisplay || !this.avatarPlaceholder) return;

        if (photoURL) {
            this.avatarDisplay.src = photoURL;
            this.avatarDisplay.classList.remove('hidden');
            this.avatarPlaceholder.classList.add('hidden');
        } else {
            this.avatarDisplay.src = '';
            this.avatarDisplay.classList.add('hidden');
            this.avatarPlaceholder.classList.remove('hidden');
        }
    }

    handleThemeChange(themeClass) {
        // Remove all theme classes
        const themes = ['theme-classic', 'theme-high-contrast', 'theme-sunset', 'theme-electric'];
        document.body.classList.remove(...themes);

        // Add new theme class
        document.body.classList.add(themeClass);

        // Save preference
        localStorage.setItem('user-theme', themeClass);

        // Notify app to update header button UI if needed
        if (window.appInstance && window.appInstance.updateThemeSwitcherUI) {
            window.appInstance.updateThemeSwitcherUI();
        }
    }

    setThemeDropdown(themeClass) {
        if (this.themeSelect) {
            this.themeSelect.value = themeClass;
        }
    }
    async handleInstrumentChange(instrument) {
        const user = this.firebaseManager.getCurrentUser();
        const uid = user ? user.uid : 'guest';
        
        // Save to LocalStorage
        localStorage.setItem(`instrument-mode-${uid}`, instrument);
        // Fallback for legacy components or index.html
        localStorage.setItem('instrumentMode', instrument);

        // Save to Firebase if authenticated
        if (user) {
            try {
                await this.firebaseManager.updatePreference('instrument', instrument);
            } catch (e) {
                console.error('Error saving instrument to Firebase:', e);
            }
        }

        // Notify SongDetailModal if it exists
        if (window.appInstance && window.appInstance.songDetailModal) {
            window.appInstance.songDetailModal.instrumentMode = instrument;
            window.appInstance.songDetailModal.updateInstrumentToggleUI();
            window.appInstance.songDetailModal.refreshNotation();

            // Sync with timeline if open
            if (window.appInstance.songDetailModal.scrollingChordsFrame && window.appInstance.songDetailModal.scrollingChordsFrame.contentWindow) {
                window.appInstance.songDetailModal.scrollingChordsFrame.contentWindow.postMessage({
                    type: 'setInstrumentMode',
                    instrumentMode: instrument
                }, '*');
            }
        }

        // Update lessons button visibility in sidebar
        if (window.appInstance && typeof window.appInstance.updateLessonsBtnVisibility === 'function') {
            window.appInstance.updateLessonsBtnVisibility();
        }
    }

    updateInstrumentUI(instrument) {
        if (!this.instrumentBtns) return;
        this.instrumentBtns.forEach(btn => {
            const isActive = btn.dataset.instrument === instrument;
            btn.classList.toggle('active', isActive);
            btn.style.borderColor = isActive ? '#6366f1' : '#e2e8f0';
            btn.style.background = isActive ? '#eff6ff' : '#f8fafc';
            const icon = btn.children[0];
            const label = btn.children[1];
            if (label) label.style.color = isActive ? '#6366f1' : '#1e293b';
            if (icon) icon.style.transform = isActive ? 'scale(1.15)' : 'scale(1)';
            if (icon && icon.tagName === 'IMG') {
                icon.style.filter = isActive ? 'drop-shadow(0 4px 6px rgba(0,0,0,0.1))' : 'none';
            }
        });
    }

    // Administrators Panel Logic
    async showAdminsModal() {
        if (!this.adminsModal) return;
        this.adminsModal.classList.remove('hidden');
        if (this.addAdminError) this.addAdminError.style.display = 'none';
        if (this.newAdminEmailInput) this.newAdminEmailInput.value = '';
        this.renderAdmins();
    }

    async renderAdmins() {
        if (!this.adminsList) return;
        this.adminsList.innerHTML = '<div style="text-align: center; padding: 20px; color: #64748b;">Loading...</div>';
        this.adminsEmptyMsg?.classList.add('hidden');

        try {
            const admins = await this.firebaseManager.getGlobalSetting('admins', {});
            this.adminsList.innerHTML = '';

            const uids = Object.keys(admins);
            
            if (uids.length === 0) {
                if (this.adminsEmptyMsg) this.adminsEmptyMsg.classList.remove('hidden');
                return;
            }

            uids.forEach(uid => {
                const email = admins[uid];
                const card = document.createElement('div');
                card.style.display = 'flex';
                card.style.alignItems = 'center';
                card.style.justifyContent = 'space-between';
                card.style.padding = '12px 16px';
                card.style.background = '#f8fafc';
                card.style.border = '1px solid #e2e8f0';
                card.style.borderRadius = '10px';
                
                card.innerHTML = `
                    <div style="font-weight: 500; color: #1e293b; text-align: left; word-break: break-all; padding-right: 16px;">${email}</div>
                    <div style="display: flex; align-items: center; flex-shrink: 0;">
                        <label class="switch" style="position: relative; display: inline-block; width: 44px; height: 24px; vertical-align: middle;">
                            <input type="checkbox" class="admin-access-toggle" data-uid="${uid}" data-email="${email}" checked style="opacity: 0; width: 0; height: 0;">
                            <span class="slider" style="position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0; background-color: #cbd5e1; transition: .4s; border-radius: 24px;"></span>
                        </label>
                    </div>
                `;
                
                const checkbox = card.querySelector('.admin-access-toggle');
                checkbox.onchange = async (e) => {
                    const checked = e.target.checked;
                    if (!checked) {
                        this.confirmationModal.show(
                            'Revoke Admin Access',
                            `Are you sure you want to remove administrator access for <strong>${email}</strong>?`,
                            async () => {
                                const updatedAdmins = { ...admins };
                                delete updatedAdmins[uid];
                                const result = await this.firebaseManager.updateGlobalSetting('admins', updatedAdmins);
                                if (result.success) {
                                    this.renderAdmins();
                                } else {
                                    alert('Error updating admins: ' + result.error);
                                    e.target.checked = true;
                                }
                            },
                            () => {
                                e.target.checked = true;
                            },
                            'Revoke',
                            'Cancel',
                            'danger'
                        );
                    }
                };

                this.adminsList.appendChild(card);
            });
        } catch (error) {
            console.error('Error rendering admins:', error);
            this.adminsList.innerHTML = '<div style="text-align: center; color: #ef4444; padding: 20px;">Error loading admins.</div>';
        }
    }

    async handleAddAdmin() {
        if (!this.newAdminEmailInput || !this.addAdminError) return;
        this.addAdminError.style.display = 'none';

        const email = this.newAdminEmailInput.value.trim().toLowerCase();
        if (!email) {
            this.addAdminError.textContent = 'Please enter an email address.';
            this.addAdminError.style.display = 'block';
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            this.addAdminError.textContent = 'Please enter a valid email address.';
            this.addAdminError.style.display = 'block';
            return;
        }

        if (email === 'jared@vanhensen.nl') {
            this.addAdminError.textContent = 'This email belongs to the primary owner (super-admin).';
            this.addAdminError.style.display = 'block';
            return;
        }

        this.addAdminBtn.disabled = true;
        
        try {
            const emailKey = email.replace(/\./g, '_');
            const snapshot = await this.firebaseManager.database.ref(`emailToUserId/${emailKey}`).once('value');
            const uid = snapshot.val();

            if (!uid) {
                this.addAdminError.textContent = 'User not found. Make sure they have registered an account first.';
                this.addAdminError.style.display = 'block';
                this.addAdminBtn.disabled = false;
                return;
            }

            const admins = await this.firebaseManager.getGlobalSetting('admins', {});
            
            if (admins[uid]) {
                this.addAdminError.textContent = 'This user is already an administrator.';
                this.addAdminError.style.display = 'block';
                this.addAdminBtn.disabled = false;
                return;
            }

            const updatedAdmins = { ...admins };
            updatedAdmins[uid] = email;

            const result = await this.firebaseManager.updateGlobalSetting('admins', updatedAdmins);
            if (result.success) {
                this.newAdminEmailInput.value = '';
                this.renderAdmins();
            } else {
                this.addAdminError.textContent = 'Failed to save: ' + result.error;
                this.addAdminError.style.display = 'block';
            }
        } catch (error) {
            console.error('Error adding admin:', error);
            this.addAdminError.textContent = 'An unexpected error occurred.';
            this.addAdminError.style.display = 'block';
        } finally {
            this.addAdminBtn.disabled = false;
        }
    }
}

