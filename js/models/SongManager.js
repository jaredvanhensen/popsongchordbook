// SongManager - Data management met Firebase en localStorage fallback
class SongManager {
    constructor(firebaseManager = null) {
        this.baseStorageKey = 'popsongChordBook';
        this.storageKey = this.baseStorageKey; // Default
        this.firebaseManager = firebaseManager;
        this.songs = [];
        this.nextId = 1;
        this.syncEnabled = false;
        this.onSongsChanged = null; // Callback for when songs change externally
        this.publicSongs = []; // Cache for public songs
        this.publicPracticeCounts = {}; // Cache for user-specific practice counts on public songs
        this.publicFavorites = {}; // Cache for user-specific favorites on public songs
        this.currentUserId = null; 
    }

    async loadSongs(forceFromFirebase = false) {
        // First, try to load from cache (localStorage)
        if (!forceFromFirebase) {
            try {
                const stored = localStorage.getItem(this.storageKey);
                if (stored) {
                    const songs = JSON.parse(stored);
                    this.songs = this.normalizeSongs(songs);
                    this.updateNextId();
                    // Return cached data immediately, then sync in background
                    if (this.firebaseManager && this.firebaseManager.isAuthenticated()) {
                        // Sync with Firebase in background (non-blocking)
                        // This also merges in public songs that may not be in cache
                        this.syncFromFirebase().catch(err => {
                            console.error('Background sync error:', err);
                        });
                    }
                    return this.songs;
                }
            } catch (error) {
                console.error('Error loading songs from localStorage:', error);
            }
        }

        // If no cache or forceFromFirebase, load from Firebase
        if (this.firebaseManager && this.firebaseManager.isAuthenticated()) {
            try {
                const userId = this.firebaseManager.getCurrentUser().uid;
                const [userSongs, publicSongs, publicPracticeCountsRaw, publicFavoritesRaw] = await Promise.all([
                    this.firebaseManager.loadSongs(userId),
                    this.firebaseManager.loadPublicSongs(),
                    this.firebaseManager.loadPublicPracticeCounts(userId),
                    this.firebaseManager.loadPublicFavorites(userId)
                ]);
                
                this.publicPracticeCounts = publicPracticeCountsRaw || {};
                this.publicFavorites = publicFavoritesRaw || {};

                // Store public songs separately for reference but merge for this.songs
                const isAdmin = this.firebaseManager.isAdmin(userId);
                this.publicSongs = this.normalizeSongs(publicSongs).map(song => {
                    const isSubmitter = song.submittedBy === userId;
                    if (this.publicPracticeCounts && this.publicPracticeCounts[song.id] !== undefined) {
                        song.practiceCount = this.publicPracticeCounts[song.id].toString();
                    } else if (!isAdmin && !isSubmitter) {
                        song.practiceCount = '0';
                    }

                    // Apply personal favorites for public songs
                    if (this.publicFavorites && this.publicFavorites[song.id] !== undefined) {
                        song.favorite = !!this.publicFavorites[song.id];
                    } else if (!isAdmin && !isSubmitter) {
                        // For regular users, don't show the submitter's/global favorite state
                        song.favorite = false;
                    }
                    return song;
                });
                // Merge: private songs first, then public songs (no duplicates by id)
                const privateNormalized = this.normalizeSongs(userSongs);
                const publicIds = new Set(this.publicSongs.map(s => String(s.id)));
                const privateSongs = privateNormalized.filter(s => !publicIds.has(String(s.id)));
                this.songs = [...privateSongs, ...this.publicSongs];
                
                // CRITICAL: Deduplicate IDs to prevent same-id collision (e.g. ID 1 vs ID 1)
                this.deduplicateIds();
                
                this.updateNextId();
                // Cache the data
                this.cacheSongs();
                return this.songs;
            } catch (error) {
                console.error('Error loading songs from Firebase:', error);
                // If Firebase fails and we have cache, use cache
                try {
                    const stored = localStorage.getItem(this.storageKey);
                    if (stored) {
                        const songs = JSON.parse(stored);
                        this.songs = this.normalizeSongs(songs);
                        this.updateNextId();
                        return this.songs;
                    }
                } catch (e) {
                    console.error('Error loading from cache after Firebase failure:', e);
                }
            }
        }

        // No data available
        this.songs = [];
        this.nextId = 1;
        return [];
    }

    // Sync from Firebase in background (for cache updates)
    async syncFromFirebase() {
        if (!this.firebaseManager || !this.firebaseManager.isAuthenticated()) {
            return;
        }

        try {
            const user = this.firebaseManager.getCurrentUser();
            if (!user) return;
            const userId = user.uid;
            
            // Load private, public songs, counts and favorites in one sync pass
            const [privateSongsRaw, publicSongsRaw, publicPracticeCountsRaw, publicFavoritesRaw] = await Promise.all([
                this.firebaseManager.loadSongs(userId),
                this.firebaseManager.loadPublicSongs(),
                this.firebaseManager.loadPublicPracticeCounts(userId),
                this.firebaseManager.loadPublicFavorites(userId)
            ]);
            
            this.publicPracticeCounts = publicPracticeCountsRaw || {};
            this.publicFavorites = publicFavoritesRaw || {};
            
            // Normalize public songs with user-specific counts
            const isAdmin = this.firebaseManager.isAdmin(userId);
            const normalizedPublic = this.normalizeSongs(publicSongsRaw || []).map(song => {
                const isSubmitter = song.submittedBy === userId;
                if (this.publicPracticeCounts && this.publicPracticeCounts[song.id] !== undefined) {
                    song.practiceCount = this.publicPracticeCounts[song.id].toString();
                } else if (!isAdmin && !isSubmitter) {
                    song.practiceCount = '0';
                }

                // Apply personal favorites for public songs
                if (this.publicFavorites && this.publicFavorites[song.id] !== undefined) {
                    song.favorite = !!this.publicFavorites[song.id];
                } else if (!isAdmin && !isSubmitter) {
                    song.favorite = false;
                }
                return song;
            });
            this.publicSongs = normalizedPublic;
            const normalizedPrivate = this.normalizeSongs(privateSongsRaw);

            // Update user-specific storage key if needed
            this.updateStorageKey(userId);

            // Cleanup old user caches to free up space
            this.cleanupOldCaches(userId);

            // Merge logic
            this.publicSongs = normalizedPublic;
            const publicIds = new Set(normalizedPublic.map(s => String(s.id)));
            const privateOnly = normalizedPrivate.filter(s => !publicIds.has(String(s.id)));
            
            // If server has 0 private songs, we should only trust local cache if it is specifically for THIS user.
            const localPrivate = this.songs.filter(s => !s.isPublic);
            if (normalizedPrivate.length === 0 && localPrivate.length > 0) {
                // If currentUserId matches, we can trust local data as 'not yet saved'.
                // If it doesn't match, this is cache from a PREVIOUS user and must be discarded.
                if (this.currentUserId === userId) {
                    console.log(`Sync: New account ${userId} with local data. Re-uploading.`);
                    await this.saveSongs();
                } else {
                    console.warn(`Sync: Cache belongs to different user. Discarding local data.`);
                    this.songs = [...this.publicSongs];
                }
            }

            const mergedSongs = [...privateOnly, ...normalizedPublic];

            // Only update if data is different (avoid unnecessary updates)
            const currentSongsStr = JSON.stringify(this.songs);
            const newSongsStr = JSON.stringify(mergedSongs);

            if (currentSongsStr !== newSongsStr) {
                this.songs = mergedSongs;
                this.updateNextId();
                this.cacheSongs();
                // Notify listeners if callback is set
                if (this.onSongsChanged) {
                    this.onSongsChanged();
                }
            }
        } catch (error) {
            console.error('Background sync error:', error);
        }
    }

    // Cache songs to localStorage
    cacheSongs() {
        try {
            // OPTIMIZATION: Only cache PRIVATE songs to save space.
            // Public songs are fetched from Firebase anyway and consume a lot of quota.
            const privateSongs = this.songs.filter(s => !s.isPublic);
            
            // Further optimization: Dehydrate songs (remove defaults/empty fields) to reduce JSON size
            const dehydrated = this.dehydrateSongs(privateSongs);
            const data = JSON.stringify(dehydrated);
            
            localStorage.setItem(this.storageKey, data);
        } catch (error) {
            console.error('SongManager: Error caching songs:', error);
            if (error.name === 'QuotaExceededError') {
                console.warn('SongManager: LocalStorage quota exceeded. Clearing non-essential data.');
                // If it still fails, try to clear at least SOMETHING or just leave it
                this.handleQuotaExceeded();
            }
        }
    }

    /**
     * Reduces song objects to essential fields for caching.
     */
    dehydrateSongs(songs) {
        return songs.map(song => {
            const dehydrated = {};
            // Always keep ID and required fields
            dehydrated.id = song.id;
            
            // Only keep non-default/non-empty values
            Object.entries(song).forEach(([key, value]) => {
                // Skip defaults to save space
                if (value === '' || value === null || value === undefined) return;
                if (key === 'favorite' && value === false) return;
                if (key === 'capo' && value === 0) return;
                if (key === 'practiceCount' && (value === '0' || value === 0)) return;
                if (key === 'isPublic' && value === false) return;
                if (key === 'lyricOffset' && value === 0) return;
                if (key === 'genre' && Array.isArray(value) && value.length === 0) return;
                
                // Keep the value
                dehydrated[key] = value;
            });
            return dehydrated;
        });
    }

    /**
     * Cleans up old user-specific caches from localStorage.
     */
    cleanupOldCaches(currentUserId) {
        try {
            const prefix = this.baseStorageKey + '_';
            const keysToRemove = [];
            for (let i = 0; i < localStorage.length; i++) {
                const key = localStorage.key(i);
                if (key && key.startsWith(prefix) && key !== `${prefix}${currentUserId}`) {
                    keysToRemove.push(key);
                }
            }
            if (keysToRemove.length > 0) {
                console.log(`SongManager: Cleaning up ${keysToRemove.length} old cache keys.`);
                keysToRemove.forEach(k => localStorage.removeItem(k));
            }
        } catch (e) {
            console.warn('SongManager: Cache cleanup failed:', e);
        }
    }

    /**
     * Last resort when quota is exceeded.
     */
    handleQuotaExceeded() {
        try {
            // Try to find ANY other big keys in localStorage that are not ours and clear them?
            // No, that's rude. Let's just clear our OWN old keys if cleanup didn't catch them.
            const keys = Object.keys(localStorage);
            keys.forEach(key => {
                if (key.includes('popsongChordBook') && key !== this.storageKey) {
                    localStorage.removeItem(key);
                }
            });
        } catch (e) {}
    }

    normalizeSongs(songs) {
        if (!Array.isArray(songs)) return [];
        return songs.map(song => ({
            // Default values
            artist: '',
            title: '',
            verse: '',
            chorus: '',
            preChorus: '',
            bridge: '',
            favorite: false,
            youtubeUrl: '',
            externalUrl: '',
            key: '',
            verseCue: '',
            preChorusCue: '',
            chorusCue: '',
            bridgeCue: '',
            fullLyrics: '',
            chordData: null,
            practiceCount: '0',
            patchDetails: '',
            lyricOffset: 0,
            performAbility: '',
            verseTitle: 'Block 1',
            preChorusTitle: 'Block 3',
            chorusTitle: 'Block 2',
            bridgeTitle: 'Block 4',
            songNotes: '',
            capo: 0,
            isPublic: false,
            submittedBy: '',
            genre: [],
            // Preserve all incoming fields
            ...song,
            // Guaranteed types/migrations
            genre: Array.isArray(song.genre) ? song.genre : (song.genre ? [song.genre] : []),
            isPublic: !!song.isPublic,
            capo: parseInt(song.capo) || 0,
            submittedBy: song.submittedBy || '',
            practiceCount: (song.practiceCount !== undefined && song.practiceCount !== null) ? song.practiceCount.toString() : (song.practiceCountTeller || '0'),
            // BPM Migration: Ensure top-level 'tempo' exists if it's in chordData
            tempo: song.tempo || (song.chordData ? song.chordData.tempo : '') || '',
            // Map Migration: Ensure top-level 'customMapSections' exists if it's in chordData
            customMapSections: song.customMapSections || (song.chordData ? song.chordData.customMapSections : null) || null,
            // Proactive migration: Ensure fullLyrics is never empty if legacy lyrics exist
            fullLyrics: song.fullLyrics || song.lyrics || '',
            // Date Added Migration: Infer from ID if missing; fallback to baseline date (26-3-2026)
            dateAdded: song.dateAdded || (typeof song.id === 'string' && song.id.length >= 13 && !isNaN(song.id.substring(0, 13)) ? new Date(parseInt(song.id.substring(0, 13))).toISOString() : (typeof song.id === 'number' && song.id > 1000000000000 ? new Date(song.id).toISOString() : '2026-03-26T21:00:00.000Z')),
            year: song.year !== undefined && song.year !== null ? song.year.toString().substring(0, 4) : ''
        }));
    }

    updateNextId() {
        if (this.songs.length > 0) {
            // Filter out string IDs that aren't numeric to avoid NaN
            const numericIds = this.songs
                .map(s => Number(s.id))
                .filter(id => !isNaN(id));
            
            if (numericIds.length > 0) {
                this.nextId = Math.max(...numericIds) + 1;
            } else {
                this.nextId = 1;
            }
        } else {
            this.nextId = 1;
        }
    }

    /**
     * Ensures all songs in the current library have unique IDs.
     * If duplicates are found, it re-assigns them.
     */
    deduplicateIds() {
        const seenIds = new Set();
        let changed = false;

        this.songs.forEach(song => {
            const sid = String(song.id);
            if (!song.id || seenIds.has(sid)) {
                // Collision detected! Generate a truly unique ID
                song.id = Date.now().toString() + Math.random().toString(36).substr(2, 9);
                changed = true;
            }
            seenIds.add(String(song.id));
        });

        return changed;
    }

    /**
     * Generates a truly unique ID.
     */
    generateUniqueId() {
        return Date.now().toString() + Math.random().toString(36).substr(2, 9);
    }

    // Set songs (used for real-time sync from Firebase)
    setSongs(songs, skipSave = false) {
        this.songs = this.normalizeSongs(songs);
        this.updateNextId();
        if (!skipSave) {
            // Fire and forget - don't await to avoid blocking
            this.saveSongs().catch(err => console.error('Error saving songs:', err));
        }
    }

    async saveSongs() {
        // Always cache to localStorage first (fast, local)
        this.cacheSongs();

        // Then save to Firebase in background (only if authenticated)
        if (this.firebaseManager && this.firebaseManager.isAuthenticated()) {
            try {
                const userId = this.firebaseManager.getCurrentUser().uid;
                
                // Separate private and public songs for saving
                const privateSongs = this.songs.filter(s => !s.isPublic);
                const publicSongs = this.songs.filter(s => s.isPublic);

                // Save private songs to user's path
                await this.firebaseManager.saveSongs(userId, privateSongs);
                
                // For public songs, we only save the one currently being modified if it's public.
                // Normally saveSongs() saves the entire list, but for public songs we might want individual updates?
                // Actually, the current architecture saves the full list for the user.
                // We'll keep it simple for now and save all public songs back to public root if user is authorized.
                // But wait, only the submitter/admin can save a public song. 
                // This logic is better handled in updateSong/addSong specifically.
                // So saveSongs() here will only truly save PRIVATE songs to the user's path.
            } catch (error) {
                console.error('Error saving songs to Firebase:', error);
                // Data is already cached, so app continues to work offline
            }
        }
    }

    async deleteAllSongs() {
        this.songs = [];
        this.nextId = 1;
        await this.saveSongs();
    }

    async deletePrivateSongs() {
        // Keep only public songs
        this.songs = this.songs.filter(s => s.isPublic);
        this.updateNextId();
        await this.saveSongs();
    }

    async addSong(song) {
        if (this.firebaseManager && this.firebaseManager.isReadOnlyAccount()) {
            console.warn('SongManager: addSong blocked for read-only account');
            return null;
        }
        const newSong = {
            // Default values
            artist: '',
            title: '',
            verse: '',
            chorus: '',
            preChorus: '',
            bridge: '',
            favorite: false,
            youtubeUrl: '',
            externalUrl: '',
            key: '',
            verseCue: '',
            preChorusCue: '',
            chorusCue: '',
            bridgeCue: '',
            fullLyrics: '',
            chordData: null,
            practiceCount: '0',
            patchDetails: '',
            lyricOffset: 0,
            performAbility: '',
            verseTitle: 'Block 1',
            preChorusTitle: 'Block 3',
            chorusTitle: 'Block 2',
            bridgeTitle: 'Block 4',
            songNotes: '',
            capo: 0,
            isPublic: false,
            genre: [],
            // Preserve all incoming fields
            ...song,
            // Guaranteed fields/overrides
            id: song.id || this.generateUniqueId(), 
            dateAdded: new Date().toISOString(),
            // Support legacy field if present
            fullLyrics: song.fullLyrics || song.lyrics || '',
            submittedBy: this.firebaseManager && this.firebaseManager.isAuthenticated() ? this.firebaseManager.getCurrentUser().uid : 'anonymous'
        };
        
        this.songs.push(newSong);

        // Save to correct location
        if (newSong.isPublic && this.firebaseManager) {
            // Ensure favorite status is NOT global for public songs
            const publicData = { ...newSong, practiceCount: '0', favorite: false };
            await this.firebaseManager.savePublicSong(publicData);
        }
        
        await this.saveSongs();
        return newSong;
    }

    async toggleFavorite(id) {
        const song = this.songs.find(s => s.id === id);
        if (song) {
            song.favorite = !song.favorite;
            
            if (song.isPublic && this.firebaseManager && this.currentUserId) {
                // For public songs, save to personal favorites path
                await this.firebaseManager.savePublicFavorite(this.currentUserId, id, song.favorite);
                // Also update local cache to prevent race conditions
                this.publicFavorites[id] = song.favorite;
            }
            
            await this.saveSongs();
            return song;
        }
        return null;
    }

    getAllSongs() {
        return this.songs;
    }

    getFilteredSongs(filter) {
        if (filter === 'favorites') {
            return this.songs.filter(song => song.favorite === true);
        }
        return this.songs;
    }

    async importSongs(importedSongs, replace = true) {
        // Validate and normalize imported songs
        const normalizedSongs = importedSongs.map((song, index) => {
            // Check if this ID already exists in the manager OR in earlier songs of this import
            const existingSid = song.id ? String(song.id) : null;
            const isColliding = existingSid && (
                this.songs.some(s => String(s.id) === existingSid) || 
                importedSongs.slice(0, index).some(s => String(s.id) === existingSid)
            );

            return {
                // Default values
                artist: '',
                title: '',
                verse: '',
                chorus: '',
                preChorus: '',
                bridge: '',
                favorite: false,
                youtubeUrl: '',
                externalUrl: '',
                key: '',
                verseCue: '',
                preChorusCue: '',
                chorusCue: '',
                bridgeCue: '',
                fullLyrics: '',
                chordData: null,
                practiceCount: song.practiceCount || '0',
                patchDetails: song.patchDetails || '',
                lyricOffset: song.lyricOffset || 0,
                performAbility: song.performAbility || '',
                verseTitle: song.verseTitle || 'Block 1',
                preChorusTitle: song.preChorusTitle || 'Block 3',
                chorusTitle: song.chorusTitle || 'Block 2',
                bridgeTitle: song.bridgeTitle || 'Block 4',
                genre: Array.isArray(song.genre) ? song.genre : (song.genre ? [song.genre] : []),
                // Custom fields from importer (spread AFTER defaults to override)
                ...song,
                // Specific migrations/fixes
                // If collision or missing, generate a unique ID
                id: (song.id && !isColliding) ? song.id : this.generateUniqueId(),
                dateAdded: song.dateAdded || new Date().toISOString(),
                // Fallback for legacy 'lyrics' field to 'fullLyrics'
                fullLyrics: song.fullLyrics || song.lyrics || ''
            };
        });

        // Update nextId base
        this.updateNextId();

        if (replace) {
            // Replace all songs
            this.songs = normalizedSongs;
        } else {
            // Add songs, checking for duplicates
            const existingSongs = this.songs;
            const newSongs = [];
            const duplicates = [];

            normalizedSongs.forEach(importedSong => {
                // Check if song already exists (case-insensitive comparison of artist + title)
                const normalizedArtist = (importedSong.artist || '').trim().toLowerCase();
                const normalizedTitle = (importedSong.title || '').trim().toLowerCase();

                const isDuplicate = existingSongs.some(existingSong => {
                    const existingArtist = (existingSong.artist || '').trim().toLowerCase();
                    const existingTitle = (existingSong.title || '').trim().toLowerCase();
                    return existingArtist === normalizedArtist && existingTitle === normalizedTitle;
                });

                if (isDuplicate) {
                    duplicates.push(`${importedSong.artist} - ${importedSong.title}`);
                } else {
                    newSongs.push(importedSong);
                }
            });

            // Add new songs
            this.songs = [...existingSongs, ...newSongs];

            await this.saveSongs();

            // Return info about duplicates
            return {
                added: newSongs.length,
                duplicates: duplicates.length,
                duplicateSongs: duplicates
            };
        }

        await this.saveSongs();
        return {
            added: normalizedSongs.length,
            duplicates: 0,
            duplicateSongs: []
        };
    }

    /**
     * Resets the internal song library. Useful when switching users.
     */
    clearLibrary() {
        this.songs = [];
        this.publicSongs = [];
        this.publicPracticeCounts = {};
        this.publicFavorites = {};
        this.currentUserId = null;
        this.storageKey = this.baseStorageKey;
    }

    /**
     * Updates the local storage key to be user-specific.
     * @param {string} userId - The current user's UID
     */
    updateStorageKey(userId) {
        if (userId) {
            this.storageKey = `${this.baseStorageKey}_${userId}`;
        } else {
            this.storageKey = this.baseStorageKey;
        }
    }

    /**
     * Enables real-time synchronization for both private and public songs.
     * @param {string} userId - The current user's UID
     */
    enableSync(userId) {
        if (!this.firebaseManager || this.syncEnabled) return;
        this.syncEnabled = true;
        this.currentUserId = userId;
        this.updateStorageKey(userId);
        this.cleanupOldCaches(userId);

        const isAdmin = this.firebaseManager.isAdmin(userId);

        // Listener for private songs
        this.firebaseManager.onSongsChange(userId, (privateSongsRaw) => {
            const normalizedPrivate = this.normalizeSongs(privateSongsRaw);
            const publicIds = new Set(this.publicSongs.map(s => String(s.id)));
            const privateOnly = normalizedPrivate.filter(s => !publicIds.has(String(s.id)));
            
            this.songs = [...privateOnly, ...this.publicSongs];
            this.updateNextId();
            this.cacheSongs();
            if (this.onSongsChanged) this.onSongsChanged();
        });

        // Listener for public songs
        this.firebaseManager.onPublicSongsChange(userId, (publicSongsRaw) => {
            const normalizedPublic = this.normalizeSongs(publicSongsRaw).map(song => {
                const isSubmitter = song.submittedBy === userId;
                
                // If user-specific count exists, always use it
                if (this.publicPracticeCounts && this.publicPracticeCounts[song.id] !== undefined) {
                    song.practiceCount = this.publicPracticeCounts[song.id].toString();
                } else if (!isAdmin && !isSubmitter) {
                    // For regular users (not admin/submitter), mask leaked global counts
                    song.practiceCount = '0';
                }

                // If user-specific favorite exists, use it
                if (this.publicFavorites && this.publicFavorites[song.id] !== undefined) {
                    song.favorite = !!this.publicFavorites[song.id];
                } else if (!isAdmin && !isSubmitter) {
                    song.favorite = false;
                }
                // Otherwise, keep the state from the DB (admin/submitter case)
                return song;
            });
            this.publicSongs = normalizedPublic;
            
            const publicIds = new Set(normalizedPublic.map(s => String(s.id)));
            const privateOnly = this.songs.filter(s => !s.isPublic && !publicIds.has(String(s.id)));

            this.songs = [...privateOnly, ...normalizedPublic];
            this.updateNextId();
            this.cacheSongs();
            if (this.onSongsChanged) this.onSongsChanged();
        });

        // Listener for public favorites
        this.firebaseManager.onPublicFavoritesChange(userId, (favorites) => {
            this.publicFavorites = favorites || {};
            
            // Apply favorites to current public songs
            let changed = false;
            this.songs.forEach(song => {
                if (song.isPublic) {
                    const isSubmitter = song.submittedBy === userId;
                    const personalFav = this.publicFavorites[song.id];
                    
                    const newFavState = (personalFav !== undefined) ? !!personalFav : (isAdmin || isSubmitter ? song.favorite : false);
                    
                    if (song.favorite !== newFavState) {
                        song.favorite = newFavState;
                        changed = true;
                    }
                }
            });

            if (changed) {
                this.cacheSongs();
                if (this.onSongsChanged) this.onSongsChanged();
            }
        });
    }

    /**
     * Special method to update just the practice count for a public song.
     */
    async updatePublicPracticeCount(songId) {
        if (!this.firebaseManager || !this.currentUserId) return;
        
        try {
            const newCount = await this.firebaseManager.incrementPublicPracticeCount(this.currentUserId, songId);
            this.publicPracticeCounts[songId] = newCount;
            
            // Update the count in the active song list
            const song = this.songs.find(s => String(s.id) === String(songId));
            if (song) {
                song.practiceCount = newCount.toString();
                this.cacheSongs();
                if (this.onSongsChanged) this.onSongsChanged();
            }
        } catch (error) {
            console.error('SongManager: Error updating public practice count:', error);
        }
    }

    /**
     * Resets the practice count for a song (handles both public and private).
     */
    async resetPracticeCount(songId) {
        const song = this.songs.find(s => String(s.id) === String(songId));
        if (!song) return false;
        
        if (song.isPublic) {
            if (this.firebaseManager && this.currentUserId) {
                try {
                    await this.firebaseManager.database.ref(`users/${this.currentUserId}/publicPracticeCounts/${songId}`).set(0);
                    this.publicPracticeCounts[songId] = 0;
                    song.practiceCount = '0';
                    this.cacheSongs();
                    if (this.onSongsChanged) this.onSongsChanged();
                    return true;
                } catch (error) {
                    console.error('SongManager: Error resetting public practice count:', error);
                    return false;
                }
            }
        } else {
            await this.updateSong(songId, { practiceCount: '0' });
            return true;
        }
        return false;
    }

    /**
     * Disables real-time synchronization.
     */
    disableSync() {
        if (this.firebaseManager && this.syncEnabled) {
            if (this.currentUserId) {
                this.firebaseManager.removeSongsListener(this.currentUserId);
                this.firebaseManager.removePublicFavoritesListener(this.currentUserId);
            }
            this.syncEnabled = false;
            this.currentUserId = null;
        }
    }

    async updateSong(id, updates) {
        if (this.firebaseManager && this.firebaseManager.isReadOnlyAccount()) {
            console.warn('SongManager: updateSong blocked for read-only account');
            return false;
        }
        console.log('SongManager: Updating song', id, 'with updates:', updates);
        const song = this.songs.find(s => String(s.id) === String(id));
        if (song) {
            // Permission check for public songs
            if (song.isPublic && this.firebaseManager) {
                const user = this.firebaseManager.getCurrentUser();
                const userId = user ? user.uid : null;
                const isAdmin = this.firebaseManager.isAdmin(userId);
                const isSubmitter = song.submittedBy === userId;

                if (!isAdmin && !isSubmitter) {
                    console.error('SongManager: Permission denied for editing public song.');
                    return null;
                }
            }

            // Safety check: Prevent overwriting legacy lyrics with empty fullLyrics string
            if (updates.fullLyrics === '' && (song.lyrics && song.lyrics.trim() !== '')) {
                console.warn('SongManager: Prevented overwriting legacy lyrics with empty fullLyrics. Using legacy fallback.');
                delete updates.fullLyrics;
            }

            Object.assign(song, updates);

            // Sync top-level fields from chordData if modified
            if (updates.chordData) {
                if (updates.chordData.tempo) song.tempo = updates.chordData.tempo;
                if (updates.chordData.customMapSections !== undefined) {
                    song.customMapSections = updates.chordData.customMapSections;
                }
            }
            
            // Save to correct location
            if (song.isPublic && this.firebaseManager) {
                // Ensure favorite status is NOT global for public songs
                const publicData = { ...song, practiceCount: '0', favorite: false };
                await this.firebaseManager.savePublicSong(publicData);
                
                // Immediately update local publicSongs cache so that the private songs
                // listener (onSongsChange) doesn't momentarily lose this song during
                // the race between the two real-time listeners.
                const alreadyInPublic = this.publicSongs.some(s => String(s.id) === String(song.id));
                if (!alreadyInPublic) {
                    this.publicSongs.push(song);
                }
            }
            
            await this.saveSongs();
            return song;
        }
        console.warn('SongManager: Song not found for update', id);
        return null;
    }

    async deleteSong(id) {
        if (this.firebaseManager && this.firebaseManager.isReadOnlyAccount()) {
            console.warn('SongManager: deleteSong blocked for read-only account');
            return false;
        }
        const index = this.songs.findIndex(s => String(s.id) === String(id));
        if (index !== -1) {
            const song = this.songs[index];

            // Permission check for public songs
            if (song.isPublic && this.firebaseManager) {
                if (!this.canEditPublicSong(song)) {
                    console.error('SongManager: Permission denied to delete public song');
                    return false; // Specifically return false if permission denied
                }
                
                // If authorized, proceed to delete from Firebase
                try {
                    await this.firebaseManager.deletePublicSong(song.id);
                } catch (error) {
                    console.error('SongManager: Firebase deletion failed:', error);
                    return false;
                }
            }
            
            // Remove from local array only if permission granted and Firebase (if public) handled
            this.songs.splice(index, 1);
            await this.saveSongs();
            return true;
        }
        return false;
    }

    getSongById(id) {
        return this.songs.find(s => String(s.id) === String(id));
    }

    canEditPublicSong(song) {
        if (this.firebaseManager && this.firebaseManager.isReadOnlyAccount()) return false;
        if (!song || !song.isPublic) return true;
        if (!this.firebaseManager || !this.firebaseManager.isAuthenticated()) return false;

        const user = this.firebaseManager.getCurrentUser();
        if (!user) return false;
        
        const userId = user.uid;
        const isAdmin = this.firebaseManager.isAdmin(userId);
        const isSubmitter = song.submittedBy === userId;

        return isAdmin || isSubmitter;
    }
}

