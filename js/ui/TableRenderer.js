// TableRenderer - Table rendering and updates
class TableRenderer {
    constructor(songManager, onRowSelect, onCellEdit, onDelete, chordModal, onToggleFavorite, onPlayYouTube, keyDetector, onRemoveFromSetlist = null, confirmationModal = null) {
        this.songManager = songManager;
        this.onRowSelect = onRowSelect;
        this.onCellEdit = onCellEdit;
        this.onDelete = onDelete;
        this.chordModal = chordModal;
        this.onToggleFavorite = onToggleFavorite;
        this.onPlayYouTube = onPlayYouTube;
        this.keyDetector = keyDetector;
        this.onRemoveFromSetlist = onRemoveFromSetlist;
        this.confirmationModal = confirmationModal;
        this.tbody = document.getElementById('songsTableBody');
        this.selectedRowId = null;
        this.editingRowId = null;
        this.lastRenderedSongs = [];
        try {
            this.block2ColumnMode = localStorage.getItem('pscb_block2_column_mode') === 'genre' ? 'genre' : 'block2';
        } catch (e) {
            this.block2ColumnMode = 'block2';
        }
        this.setupBlock2ColumnToggle();
    }

    setupBlock2ColumnToggle() {
        const toggleBtn = document.getElementById('toggleBlock2GenreBtn');
        this.updateBlock2HeaderUI();
        if (!toggleBtn || toggleBtn.dataset.listenerBound === 'true') return;
        toggleBtn.dataset.listenerBound = 'true';
        toggleBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const nextMode = this.block2ColumnMode === 'genre' ? 'block2' : 'genre';
            this.setBlock2ColumnMode(nextMode);
        });
    }

    setBlock2ColumnMode(mode) {
        this.block2ColumnMode = mode === 'genre' ? 'genre' : 'block2';
        try {
            localStorage.setItem('pscb_block2_column_mode', this.block2ColumnMode);
        } catch (err) {
            console.warn('Could not persist Block 2 column mode:', err);
        }
        this.updateBlock2HeaderUI();
        if (this.tbody) {
            const wrapper = this.tbody.closest('.table-wrapper');
            const prevScrollTop = wrapper ? wrapper.scrollTop : 0;
            this.render(this.lastRenderedSongs || []);
            if (wrapper) {
                wrapper.scrollTop = prevScrollTop;
            }
        }
    }

    updateBlock2HeaderUI() {
        const labelEl = document.getElementById('block2ColumnLabel');
        const toggleBtn = document.getElementById('toggleBlock2GenreBtn');
        const headerEl = document.getElementById('block2ColumnHeader');
        const isGenre = this.block2ColumnMode === 'genre';
        if (labelEl) {
            labelEl.textContent = isGenre ? 'Genre' : 'Block 2';
        }
        if (toggleBtn) {
            toggleBtn.title = isGenre ? 'Switch column to Block 2' : 'Switch column to Genre';
            toggleBtn.setAttribute('aria-label', isGenre ? 'Switch column to Block 2' : 'Switch column to Genre');
            toggleBtn.classList.toggle('genre-active', isGenre);
        }
        if (headerEl) {
            headerEl.classList.toggle('genre-mode', isGenre);
        }
    }

    formatSongGenre(song) {
        if (!song || !song.genre) return '';
        const genres = Array.isArray(song.genre)
            ? song.genre.map(g => String(g || '').trim()).filter(Boolean)
            : [String(song.genre).trim()].filter(Boolean);
        return genres.join(', ');
    }

    render(songs) {
        this.lastRenderedSongs = Array.isArray(songs) ? songs : [];
        this.setupBlock2ColumnToggle();
        // Save current editing state
        const wasEditing = this.editingRowId;

        this.tbody.innerHTML = '';
        songs.forEach(song => {
            const row = this.createRow(song);
            this.tbody.appendChild(row);
        });

        // Restore edit mode if it was active
        if (wasEditing) {
            const song = this.songManager.getSongById(wasEditing);
            if (song) {
                const row = this.tbody.querySelector(`tr[data-id="${wasEditing}"]`);
                if (row) {
                    this.enterEditMode(wasEditing, row, song);
                }
            }
        }

        this.updateSelection();
        // Update header if a row is selected - but don't call updateSelectedSongHeader here
        // because it's already called from selectRow, and calling it here causes timing issues
        // The overlay will be shown by selectRow when the row is selected
    }

    updateFavoriteButton(songId, isFavorite) {
        const btn = this.tbody.querySelector(`button.favorite-btn[data-song-id="${songId}"]`);
        if (btn) {
            btn.innerHTML = isFavorite ? '⭐' : '☆';
            btn.title = isFavorite ? 'Remove from favorites' : 'Add to favorites';
            btn.dataset.favorite = isFavorite ? 'true' : 'false';
            if (isFavorite) {
                btn.classList.add('favorite-active');
            } else {
                btn.classList.remove('favorite-active');
            }
        }
    }

    createRow(song) {
        const row = document.createElement('tr');
        row.dataset.id = song.id;
        row.className = 'song-row';
        if (song.isPublic) {
            row.classList.add('public-song');
        }

        // Make entire row clickable for selection (except when editing)
        row.addEventListener('click', (e) => {
            // Don't select if clicking on buttons or input fields
            if (e.target.classList.contains('delete-btn') ||
                e.target.classList.contains('youtube-btn') ||
                e.target.classList.contains('favorite-btn') ||
                e.target.closest('.favorite-btn') ||
                e.target.tagName === 'INPUT') {
                return;
            }
            // Don't select if double-clicking (for editing)
            if (e.detail === 2) {
                return;
            }
            // Don't select if row is in edit mode
            if (this.editingRowId === song.id) {
                return;
            }
            this.selectRow(song.id);
        });
        
        // Status (Public/Private)
        const statusCell = document.createElement('td');
        statusCell.className = 'status-cell';
        if (song.isPublic) {
            statusCell.innerHTML = '<span class="public-icon" title="Public Song">🌍</span>';
        } else {
            statusCell.innerHTML = '<span class="private-icon" title="Private Song (Editable)">✏️</span>';
        }
        row.appendChild(statusCell);

        // Artiest
        const artistCell = this.createEditableCell('', 'artist', song.id);
        artistCell.classList.add('artist-cell');
        if (song.isPublic && typeof SEO !== 'undefined') {
            const link = document.createElement('a');
            link.href = SEO.getArtistUrl(song.artist);
            link.textContent = song.artist || '';
            link.style.textDecoration = 'none';
            link.style.color = 'inherit';
            link.addEventListener('click', (e) => {
                if (!e.ctrlKey && !e.metaKey) {
                    e.preventDefault();
                    this.selectRow(song.id);
                }
            });
            artistCell.appendChild(link);
        } else {
            artistCell.textContent = song.artist || '';
        }
        row.appendChild(artistCell);

        // Songtitel (clickable for selection)
        const titleCell = document.createElement('td');
        titleCell.className = 'title-cell editable';
        
        const titleContainer = document.createElement('div');
        titleContainer.style.display = 'flex';
        titleContainer.style.alignItems = 'center';
        titleContainer.style.flexWrap = 'wrap';
        titleContainer.style.gap = '6px';

        if (song.isPublic && typeof SEO !== 'undefined') {
            const link = document.createElement('a');
            link.href = SEO.getSongUrl(song.artist, song.title);
            link.textContent = song.title || '';
            link.style.textDecoration = 'none';
            link.style.color = 'inherit';
            // Allow crawler to follow, but handle click for app selection
            link.addEventListener('click', (e) => {
                if (!e.ctrlKey && !e.metaKey) {
                    e.preventDefault();
                    this.selectRow(song.id);
                }
            });
            titleContainer.appendChild(link);
        } else {
            const textSpan = document.createElement('span');
            textSpan.textContent = song.title || '';
            titleContainer.appendChild(textSpan);
        }

        titleCell.appendChild(titleContainer);
        titleCell.dataset.field = 'title';
        titleCell.dataset.songId = song.id;
        row.appendChild(titleCell);

        // Favorite button
        const favoriteCell = document.createElement('td');
        favoriteCell.className = 'favorite-cell';
        const favoriteBtn = document.createElement('button');
        favoriteBtn.className = 'favorite-btn';
        favoriteBtn.innerHTML = song.favorite ? '⭐' : '☆';
        favoriteBtn.title = song.favorite ? 'Remove from favorites' : 'Add to favorites';
        favoriteBtn.dataset.songId = song.id;
        favoriteBtn.dataset.favorite = song.favorite ? 'true' : 'false';
        if (song.favorite) {
            favoriteBtn.classList.add('favorite-active');
        }
        favoriteBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (this.onToggleFavorite) {
                this.onToggleFavorite(song.id);
            }
        });
        favoriteCell.appendChild(favoriteBtn);
        row.appendChild(favoriteCell);

        // CTL Column
        const ctlCell = document.createElement('td');
        ctlCell.className = 'ctl-cell';
        const hasTimedChords = song.chordData && song.chordData.chords && song.chordData.chords.length > 0;
        if (hasTimedChords) {
            ctlCell.innerHTML = '<span style="color: #10b981; font-weight: bold; font-size: 1.2em;">✓</span>';
        } else {
            ctlCell.innerHTML = '';
        }
        row.appendChild(ctlCell);

        // Song Map Column
        const mapCell = document.createElement('td');
        mapCell.className = 'songmap-cell';
        const mapSections = song.customMapSections || (song.chordData ? song.chordData.customMapSections : null);
        const hasSongMap = mapSections && Array.isArray(mapSections) && mapSections.length > 0;
        if (hasSongMap) {
            mapCell.innerHTML = '<span style="color: #10b981; font-weight: bold; font-size: 1.2em;">✓</span>';
        } else {
            mapCell.innerHTML = '';
        }
        row.appendChild(mapCell);
        


        // Date Added Column
        const dateAddedCell = document.createElement('td');
        dateAddedCell.className = 'date-added-cell';
        let dateDisplay = '';
        if (song.dateAdded) {
            try {
                const dateObj = new Date(song.dateAdded);
                if (!isNaN(dateObj)) {
                    dateDisplay = dateObj.toLocaleDateString(undefined, {
                        year: 'numeric',
                        month: '2-digit',
                        day: '2-digit'
                    });
                }
            } catch (e) {
                console.error('Error formatting date:', e);
            }
        }
        dateAddedCell.textContent = dateDisplay;
        dateAddedCell.dataset.field = 'dateAdded';
        row.appendChild(dateAddedCell);

        // Year Column
        const yearCell = this.createEditableCell(song.year || '', 'year', song.id);
        yearCell.className = 'year-cell editable';
        row.appendChild(yearCell);

        // Determine if chords should be transposed for Guitar Capo
        const instrumentMode = localStorage.getItem('instrumentMode') || 'piano';
        const capoVal = parseInt(song.capo) || 0;
        const isGuitar = instrumentMode === 'guitar';
        const shouldTranspose = isGuitar && capoVal !== 0;

        let displayVerse = song.verse || '';
        let displayChorus = song.chorus || '';
        let displayPreChorus = song.preChorus || '';
        let displayBridge = song.bridge || '';

        if (shouldTranspose) {
            displayVerse = this.transposeBlockText(displayVerse, -capoVal);
            displayChorus = this.transposeBlockText(displayChorus, -capoVal);
            displayPreChorus = this.transposeBlockText(displayPreChorus, -capoVal);
            displayBridge = this.transposeBlockText(displayBridge, -capoVal);
        }

        // Verse
        const verseCell = this.createEditableCell(displayVerse, 'verse', song.id);
        verseCell.className += ' verse-cell chord-cell';
        row.appendChild(verseCell);

        // Chorus (Block 2) or Genre depending on selected column mode
        let chorusCell;
        if (this.block2ColumnMode === 'genre') {
            chorusCell = document.createElement('td');
            chorusCell.className = 'chorus-cell chord-cell genre-mode-cell';
            const genreText = this.formatSongGenre(song);
            chorusCell.textContent = genreText;
            if (genreText) {
                chorusCell.title = genreText;
            }
            chorusCell.dataset.field = 'genre';
            chorusCell.dataset.songId = song.id;
        } else {
            chorusCell = this.createEditableCell(displayChorus, 'chorus', song.id);
            chorusCell.className += ' chorus-cell chord-cell';
        }
        row.appendChild(chorusCell);

        // Pre-Chorus
        const preChorusCell = this.createEditableCell(displayPreChorus, 'preChorus', song.id);
        preChorusCell.className += ' pre-chorus-cell chord-cell';
        row.appendChild(preChorusCell);

        // Bridge
        const bridgeCell = this.createEditableCell(displayBridge, 'bridge', song.id);
        bridgeCell.className += ' bridge-cell chord-cell';
        row.appendChild(bridgeCell);

        // Actions cell with Delete and YouTube buttons
        const actionsCell = document.createElement('td');
        actionsCell.className = 'actions-cell';

        // Remove from Setlist button (if in setlist mode)
        if (this.onRemoveFromSetlist) {
            const removeBtn = document.createElement('button');
            removeBtn.className = 'remove-from-setlist-btn';
            removeBtn.textContent = '✖'; // Or use '-' or a custom icon
            removeBtn.title = 'Remove from setlist';
            removeBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                // Directly call remove - App.js handles the confirmation
                this.onRemoveFromSetlist(song.id);
            });
            actionsCell.appendChild(removeBtn);
        }

        // Delete button - only show if user has permission
        const isReadOnly = this.songManager.firebaseManager && this.songManager.firebaseManager.isReadOnlyAccount();
        const canDelete = !isReadOnly && (!song.isPublic || this.songManager.canEditPublicSong(song));
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = '🗑️';
        deleteBtn.title = 'Delete';
        
        if (!canDelete) {
            deleteBtn.style.display = 'none';
        }

        deleteBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (this.onDelete) {
                this.onDelete(song.id);
            }
        });
        actionsCell.appendChild(deleteBtn);

        // YouTube button - always create but hide if no URL exists
        // Always check fresh data from songManager
        const currentSong = this.songManager.getSongById(song.id);
        const hasYouTubeUrl = currentSong && currentSong.youtubeUrl && currentSong.youtubeUrl.trim();
        const hasExternalUrl = currentSong && currentSong.externalUrl && currentSong.externalUrl.trim();

        const youtubeBtn = document.createElement('button');
        youtubeBtn.className = 'youtube-btn';
        youtubeBtn.innerHTML = '<svg viewBox="0 0 68 48" xmlns="http://www.w3.org/2000/svg" width="16" height="16"><path d="M66.52,7.74c-0.78-2.93-2.49-5.41-5.42-6.19C55.79,.13,34,0,34,0S12.21,.13,6.9,1.55 C3.97,2.33,2.27,4.81,1.48,7.74C0.06,13.05,0,24,0,24s0.06,10.95,1.48,16.26c0.78,2.93,2.49,5.41,5.42,6.19 C12.21,47.87,34,48,34,48s21.79-0.13,27.1-1.55c2.93-0.78,4.63-3.26,5.42-6.19C67.94,34.95,68,24,68,24S67.94,13.05,66.52,7.74z" fill="#FF0000"/><path d="M 45,24 27,14 27,34" fill="#fff"/></svg>';
        youtubeBtn.title = 'Play YouTube';
        youtubeBtn.dataset.songId = song.id;

        // Hide button if no YouTube URL
        if (!hasYouTubeUrl) {
            youtubeBtn.style.display = 'none';
        }

        youtubeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (this.onPlayYouTube) {
                this.onPlayYouTube(song.id);
            }
        });
        actionsCell.appendChild(youtubeBtn);

        // External URL button
        const externalBtn = document.createElement('button');
        externalBtn.className = 'external-url-btn';
        externalBtn.textContent = '🌐';
        externalBtn.title = 'Open external website';

        if (!hasExternalUrl) {
            externalBtn.style.display = 'none';
        }

        externalBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            let url = currentSong.externalUrl;
            if (!url.startsWith('http://') && !url.startsWith('https://')) {
                url = 'https://' + url;
            }
            window.open(url, '_blank');
        });
        actionsCell.appendChild(externalBtn);

        row.appendChild(actionsCell);

        return row;
    }

    toggleEditMode(songId) {
        const row = this.tbody.querySelector(`tr[data-id="${songId}"]`);
        if (!row) return;

        const song = this.songManager.getSongById(songId);
        if (!song) return;

        if (this.editingRowId === songId) {
            // Save and exit edit mode
            this.saveRowEdit(songId, row);
            this.editingRowId = null;
        } else {
            // Enter edit mode
            if (this.editingRowId) {
                // Save previous row first
                const prevRow = this.tbody.querySelector(`tr[data-id="${this.editingRowId}"]`);
                if (prevRow) {
                    this.saveRowEdit(this.editingRowId, prevRow);
                }
            }
            this.editingRowId = songId;
            this.enterEditMode(songId, row, song);
        }
    }

    enterEditMode(songId, row, song) {
        const cells = row.querySelectorAll('td');
        const fieldOrder = ['status', 'artist', 'title', 'favorite', 'ctl', 'songmap', 'dateAdded', 'year', 'verse', 'chorus', 'preChorus', 'bridge'];
        const inputs = [];

        cells.forEach((cell, index) => {
            // Skip actions cell (last one)
            if (index >= cells.length - 1) return;

            // Skip status cell
            if (cell.classList.contains('status-cell')) return;

            // Skip favorite cell (it's a button, not editable)
            if (cell.classList.contains('favorite-cell')) return;

            // Skip CTL cell
            if (cell.classList.contains('ctl-cell')) return;

            // Skip Song Map cell
            if (cell.classList.contains('songmap-cell')) return;

            // Skip Date Added cell
            if (cell.classList.contains('date-added-cell')) return;

            // Skip Genre-mode cell
            if (cell.classList.contains('genre-mode-cell')) return;

            const field = fieldOrder[index];
            if (!field) return;

            const currentValue = cell.textContent.trim();

            // Create wrapper for input and chord button (for chord fields)
            const chordFields = ['verse', 'chorus', 'preChorus', 'bridge'];
            const isChordField = chordFields.includes(field);

            if (isChordField) {
                // Create wrapper div for input and button
                const inputWrapper = document.createElement('div');
                inputWrapper.className = 'chord-input-wrapper';

                const input = document.createElement('input');
                input.type = 'text';
                input.value = currentValue;
                input.className = 'row-edit-input';
                input.dataset.field = field;
                input.dataset.songId = songId;
                input.spellcheck = false;
                input.setAttribute('autocorrect', 'off');
                input.setAttribute('autocapitalize', 'none');
                inputs.push(input);

                // Make input wider on focus to show all content
                input.addEventListener('focus', () => {
                    input.classList.add('input-focused');

                    // Calculate width based on actual content width
                    const minWidth = 200;
                    const maxWidth = Math.min(1000, window.innerWidth * 0.95);

                    // Create a temporary span to measure text width
                    const measureSpan = document.createElement('span');
                    measureSpan.style.position = 'absolute';
                    measureSpan.style.visibility = 'hidden';
                    measureSpan.style.whiteSpace = 'pre';
                    measureSpan.style.font = window.getComputedStyle(input).font;
                    measureSpan.textContent = input.value || input.placeholder || 'M';
                    document.body.appendChild(measureSpan);

                    const textWidth = measureSpan.offsetWidth;
                    document.body.removeChild(measureSpan);

                    // Add padding (36px = 18px left + 18px right)
                    const contentWidth = textWidth + 36;
                    const finalWidth = Math.max(minWidth, Math.min(maxWidth, contentWidth));
                    input.style.width = `${finalWidth}px`;
                    input.style.minWidth = `${finalWidth}px`;
                });

                input.addEventListener('blur', () => {
                    input.classList.remove('input-focused');
                    input.style.width = '';
                    input.style.minWidth = '';
                });

                // Create chord modal button
                const chordBtn = document.createElement('button');
                chordBtn.type = 'button';
                chordBtn.className = 'chord-modal-btn';
                chordBtn.innerHTML = '🎵';
                chordBtn.title = 'Add chords';
                chordBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    if (this.chordModal) {
                        this.chordModal.show(input, field);
                    }
                });

                inputWrapper.appendChild(input);
                inputWrapper.appendChild(chordBtn);

                // Tab navigation between inputs
                input.addEventListener('keydown', (e) => {
                    if (e.key === 'Tab' || e.key === 'Enter') {
                        e.preventDefault();
                        const currentIndex = inputs.indexOf(input);
                        if (currentIndex < inputs.length - 1) {
                            inputs[currentIndex + 1].focus();
                            inputs[currentIndex + 1].select();
                        } else {
                            // Last field - save and exit
                            this.saveRowEdit(songId, row);
                            this.editingRowId = null;
                            const editBtn = row.querySelector('.edit-btn');
                            if (editBtn) {
                                editBtn.textContent = '✏️';
                                editBtn.title = 'Edit';
                            }
                            const cancelBtn = row.querySelector('.cancel-btn');
                            if (cancelBtn) {
                                cancelBtn.classList.add('hidden');
                            }
                        }
                    } else if (e.key === 'Escape') {
                        // Cancel editing
                        this.cancelRowEdit(songId, row, song);
                    }
                });

                cell.textContent = '';
                cell.appendChild(inputWrapper);
            } else {
                // Regular input field (non-chord)
                const input = document.createElement('input');
                input.type = 'text';
                input.value = currentValue;
                input.className = 'row-edit-input';
                input.dataset.field = field;
                input.dataset.songId = songId;
                input.spellcheck = false;
                input.setAttribute('autocorrect', 'off');
                input.setAttribute('autocapitalize', 'none');
                inputs.push(input);

                // Make input wider on focus to show all content
                input.addEventListener('focus', () => {
                    input.classList.add('input-focused');

                    // Calculate width based on actual content width
                    const minWidth = 200;
                    const maxWidth = Math.min(1000, window.innerWidth * 0.95);

                    // Create a temporary span to measure text width
                    const measureSpan = document.createElement('span');
                    measureSpan.style.position = 'absolute';
                    measureSpan.style.visibility = 'hidden';
                    measureSpan.style.whiteSpace = 'pre';
                    measureSpan.style.font = window.getComputedStyle(input).font;
                    measureSpan.textContent = input.value || input.placeholder || 'M';
                    document.body.appendChild(measureSpan);

                    const textWidth = measureSpan.offsetWidth;
                    document.body.removeChild(measureSpan);

                    // Add padding (36px = 18px left + 18px right)
                    const contentWidth = textWidth + 36;
                    const finalWidth = Math.max(minWidth, Math.min(maxWidth, contentWidth));
                    input.style.width = `${finalWidth}px`;
                    input.style.minWidth = `${finalWidth}px`;
                });

                input.addEventListener('blur', () => {
                    input.classList.remove('input-focused');
                    input.style.width = '';
                    input.style.minWidth = '';
                });

                // Tab navigation between inputs
                input.addEventListener('keydown', (e) => {
                    if (e.key === 'Tab' || e.key === 'Enter') {
                        e.preventDefault();
                        const currentIndex = inputs.indexOf(input);
                        if (currentIndex < inputs.length - 1) {
                            inputs[currentIndex + 1].focus();
                            inputs[currentIndex + 1].select();
                        } else {
                            // Last field - save and exit
                            this.saveRowEdit(songId, row);
                            this.editingRowId = null;
                            const editBtn = row.querySelector('.edit-btn');
                            if (editBtn) {
                                editBtn.textContent = '✏️';
                                editBtn.title = 'Edit';
                            }
                            const cancelBtn = row.querySelector('.cancel-btn');
                            if (cancelBtn) {
                                cancelBtn.classList.add('hidden');
                            }
                        }
                    } else if (e.key === 'Escape') {
                        // Cancel editing
                        this.cancelRowEdit(songId, row, song);
                    }
                });

                cell.textContent = '';
                cell.appendChild(input);
            }
        });

        // Focus first input
        if (inputs.length > 0) {
            inputs[0].focus();
            inputs[0].select();
        }
    }

    cancelRowEdit(songId, row, song) {
        const inputs = row.querySelectorAll('.row-edit-input');

        inputs.forEach(input => {
            const field = input.dataset.field;
            if (field && field !== 'favorite') {
                const originalValue = song[field] || '';
                const cell = input.closest('td');
                if (cell) {
                    // Check if input is in a wrapper (chord field)
                    const wrapper = input.parentElement;
                    if (wrapper && wrapper.classList.contains('chord-input-wrapper')) {
                        // Remove the entire wrapper
                        wrapper.remove();
                    } else {
                        // Regular input, just remove it
                        input.remove();
                    }
                    cell.textContent = originalValue;
                }
            } else {
                // Remove input even if field is not found
                const cell = input.closest('td');
                if (cell) {
                    // Try to get original value from cell or song
                    const field = input.dataset.field || cell.dataset.field;
                    const originalValue = field && song[field] ? song[field] : '';

                    // Check if input is in a wrapper (chord field)
                    const wrapper = input.parentElement;
                    if (wrapper && wrapper.classList.contains('chord-input-wrapper')) {
                        // Remove the entire wrapper
                        wrapper.remove();
                    } else {
                        // Regular input, just remove it
                        input.remove();
                    }
                    cell.textContent = originalValue;
                }
            }
        });

        // Make sure all inputs and wrappers are removed
        const remainingWrappers = row.querySelectorAll('.chord-input-wrapper');
        remainingWrappers.forEach(wrapper => {
            const cell = wrapper.closest('td');
            if (cell) {
                const input = wrapper.querySelector('.row-edit-input');
                const field = input ? input.dataset.field : null;
                const originalValue = field && song[field] ? song[field] : '';
                cell.textContent = originalValue;
                wrapper.remove();
            }
        });

        const remainingInputs = row.querySelectorAll('.row-edit-input');
        remainingInputs.forEach(input => {
            const cell = input.closest('td');
            if (cell) {
                const field = input.dataset.field;
                const originalValue = field && song[field] ? song[field] : '';
                cell.textContent = originalValue;
                input.remove();
            }
        });

        this.editingRowId = null;
    }

    saveRowEdit(songId, row) {
        const inputs = row.querySelectorAll('.row-edit-input');
        const updates = {};

        inputs.forEach(input => {
            const field = input.dataset.field;
            const value = input.value.trim();
            updates[field] = value;

            // Restore cell content - check if input is in a wrapper
            const wrapper = input.parentElement;
            const cell = wrapper.classList.contains('chord-input-wrapper')
                ? wrapper.closest('td')
                : input.closest('td');

            if (cell) {
                cell.textContent = value;
                // Remove wrapper if it exists, otherwise just remove input
                if (wrapper.classList.contains('chord-input-wrapper')) {
                    wrapper.remove();
                } else {
                    input.remove();
                }
            }
        });

        // Save all updates
        if (this.onCellEdit) {
            Object.keys(updates).forEach(field => {
                this.onCellEdit(songId, field, updates[field]);
            });
        }

    }

    createEditableCell(value, field, songId) {
        const cell = document.createElement('td');
        cell.className = 'editable';
        cell.textContent = value || '';
        cell.dataset.field = field;
        cell.dataset.songId = songId;

        return cell;
    }

    startEditing(cell, field, songId) {
        const currentValue = cell.textContent;
        const input = document.createElement('input');
        input.type = 'text';
        input.value = currentValue;
        input.className = 'edit-input';
        input.spellcheck = false;
        input.setAttribute('autocorrect', 'off');
        input.setAttribute('autocapitalize', 'none');

        // Define field order for tab navigation
        const fieldOrder = ['artist', 'title', 'year', 'verse', 'chorus', 'preChorus', 'bridge'];
        const currentIndex = fieldOrder.indexOf(field);

        const finishEditing = () => {
            const newValue = input.value.trim();
            cell.textContent = newValue;
            if (this.onCellEdit) {
                this.onCellEdit(songId, field, newValue);
            }
        };

        const cancelEditing = () => {
            cell.textContent = currentValue;
        };

        const moveToNextField = () => {
            // Hide modal when moving to next field
            if (this.chordModal) {
                this.chordModal.hide();
            }

            if (currentIndex < fieldOrder.length - 1) {
                const nextField = fieldOrder[currentIndex + 1];
                const row = cell.closest('tr');
                const nextCell = row.querySelector(`td[data-field="${nextField}"]`) ||
                    row.querySelector(`td.title-cell[data-field="${nextField}"]`);

                if (nextCell) {
                    finishEditing();
                    // Small delay to ensure the previous edit is saved
                    setTimeout(() => {
                        this.startEditing(nextCell, nextField, songId);
                    }, 50);
                } else {
                    finishEditing();
                }
            } else {
                finishEditing();
            }
        };

        input.addEventListener('blur', (e) => {
            // Don't finish if we're moving to next field
            if (e.relatedTarget && e.relatedTarget.tagName === 'INPUT') {
                return;
            }
            finishEditing();
        });

        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                moveToNextField();
            } else if (e.key === 'Tab') {
                e.preventDefault();
                moveToNextField();
            } else if (e.key === 'Escape') {
                e.preventDefault();
                cancelEditing();
                input.remove();
                cell.style.display = '';
            }
        });

        cell.textContent = '';
        cell.appendChild(input);
        input.focus();
        input.select();
    }

    selectRow(songId, skipCallback = false) {
        this.selectedRowId = songId;
        this.updateSelection();
        if (this.onRowSelect && !skipCallback) {
            this.onRowSelect(songId);
        }
    }


    scrollRowIntoView(target) {
        if (!target) return;
        const wrapper = target.closest('.table-wrapper') || (this.tbody ? this.tbody.closest('.table-wrapper') : null);
        if (!wrapper) {
            target.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
            return;
        }

        const thead = wrapper.querySelector('thead');
        const headerHeight = thead ? thead.offsetHeight : 60;
        const wrapperRect = wrapper.getBoundingClientRect();
        const targetRect = target.getBoundingClientRect();

        // Visible top boundary inside wrapper is below the sticky header
        const visibleTop = wrapperRect.top + headerHeight;
        const visibleBottom = wrapperRect.bottom;

        // If this is the very first row, scroll cleanly to top of the container
        if (!target.previousElementSibling) {
            wrapper.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }

        if (targetRect.top < visibleTop) {
            // Row is hidden under the sticky header or above the visible area
            const scrollDiff = targetRect.top - visibleTop - 4;
            wrapper.scrollBy({ top: scrollDiff, behavior: 'smooth' });
        } else if (targetRect.bottom > visibleBottom) {
            // Row is below the visible area
            const scrollDiff = targetRect.bottom - visibleBottom + 6;
            wrapper.scrollBy({ top: scrollDiff, behavior: 'smooth' });
        }
    }

    highlightRow(songId, scrollIntoView = true) {
        this.selectedRowId = songId;
        this.updateSelection();
        if (scrollIntoView && this.selectedRowId) {
            const target = this.tbody.querySelector(`tr[data-id="${this.selectedRowId}"]`);
            if (target) {
                this.scrollRowIntoView(target);
            }
        }
    }

    updateSelection() {
        const rows = this.tbody.querySelectorAll('tr');
        rows.forEach(row => {
            const isMatch = this.selectedRowId != null && row.dataset.id != null && (
                String(row.dataset.id) === String(this.selectedRowId) ||
                parseInt(row.dataset.id) === parseInt(this.selectedRowId)
            );
            if (isMatch) {
                row.classList.add('selected', 'keyboard-highlighted');
            } else {
                row.classList.remove('selected', 'keyboard-highlighted');
            }
        });
    }


    getSelectedRowId() {
        return this.selectedRowId;
    }

    transposeBlockText(text, semitones) {
        if (!text || semitones === 0) return text || '';
        if (!this.chordParser && typeof ChordParser !== 'undefined') {
            this.chordParser = new ChordParser();
        }
        if (!this.chordParser) return text;
        
        const items = text.match(/\[.*?\]|\||\d+x|[^\s|]+/g) || [];
        return items.map(item => {
            const trimmed = item.trim();
            if (trimmed === '|' || /^\d+x$/.test(trimmed) || /^\[.*\]$/.test(trimmed)) return trimmed;
            return this.chordParser.transpose(trimmed, semitones);
        }).join(' ');
    }
}

