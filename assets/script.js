// ===========================
// Bhagavad Gita Daily Reflection Application
// ===========================

class GitaReflection {
    constructor() {
        this.verses = [];
        this.currentVerseIndex = 0;
        this.currentLanguage = 'en';
        this.isAutoPlayEnabled = false;
        this.isAudioPlaying = false;
        this.audioContext = null;
        this.synth = window.speechSynthesis;
        this.isLoading = true;
        
        this.initializeElements();
        this.setupEventListeners();
        this.loadVerses();
    }

    // ===========================
    // Initialization & Setup
    // ===========================
    
    initializeElements() {
        // Verse elements
        this.sanskritText = document.getElementById('sanskritText');
        this.chapterVerse = document.getElementById('chapterVerse');
        this.theme = document.getElementById('theme');
        this.translationText = document.getElementById('translationText');
        this.loadingIndicator = document.getElementById('loadingIndicator');
        this.verseLoadStatus = document.getElementById('verseLoadStatus');
        
        // Control elements
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.playBtn = document.getElementById('playBtn');
        this.languageSelect = document.getElementById('languageSelect');
        this.autoPlayCheckbox = document.getElementById('autoPlayCheckbox');
        
        // Selector elements
        this.chapterSelect = document.getElementById('chapterSelect');
        this.verseSelect = document.getElementById('verseSelect');
        this.jumpBtn = document.getElementById('jumpBtn');
        
        // Navigation elements
        this.verseCount = document.getElementById('verseCount');
        this.progressFill = document.getElementById('progressFill');
        
        // Audio element
        this.audioPlayer = document.getElementById('audioPlayer');
    }

    setupEventListeners() {
        this.prevBtn.addEventListener('click', () => this.previousVerse());
        this.nextBtn.addEventListener('click', () => this.nextVerse());
        this.playBtn.addEventListener('click', () => this.toggleAudio());
        this.languageSelect.addEventListener('change', (e) => {
            this.currentLanguage = e.target.value;
            this.savePreferences();
            this.updateTranslation();
        });
        this.autoPlayCheckbox.addEventListener('change', (e) => {
            this.isAutoPlayEnabled = e.target.checked;
            this.savePreferences();
        });

        // Chapter selector listener
        this.chapterSelect.addEventListener('change', (e) => {
            const chapter = parseInt(e.target.value);
            if (chapter) {
                this.populateVerseSelector(chapter);
                this.verseSelect.value = ''; // Reset verse selector
            }
        });

        // Verse selector listener
        this.verseSelect.addEventListener('change', (e) => {
            // Optional: jump immediately on verse selection
            // You can uncomment the next line if you want auto-jump
            // this.jumpToVerse(parseInt(this.chapterSelect.value), parseInt(e.target.value));
        });

        // Jump button listener
        this.jumpBtn.addEventListener('click', () => {
            const chapter = parseInt(this.chapterSelect.value);
            const verse = parseInt(this.verseSelect.value);
            if (chapter && verse) {
                this.jumpToVerse(chapter, verse);
            }
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowRight') this.nextVerse();
            if (e.key === 'ArrowLeft') this.previousVerse();
            if (e.key === ' ') {
                e.preventDefault();
                this.toggleAudio();
            }
        });
    }

    async loadVerses() {
        this.showLoadingState(true);
        this.verseLoadStatus.textContent = 'Loading all 700 verses from local database...';

        try {
            const response = await fetch('./data/verses.json');
            if (!response.ok) {
                throw new Error(`Failed to load verses: ${response.status}`);
            }
            
            const data = await response.json();
            this.verses = data.verses || [];
            
            if (!this.verses.length) {
                throw new Error('No verses found in database');
            }
            
            if (this.verseLoadStatus) {
                this.verseLoadStatus.textContent = `✅ Loaded ${this.verses.length} verses from local database`;
                if (this.verseLoadStatus.parentElement) {
                    this.verseLoadStatus.parentElement.classList.remove('error');
                }
            }
        } catch (error) {
            console.error('Error loading verses:', error);
            this.displayErrorState(`Unable to load Bhagavad Gita verses: ${error.message}`);
            return;
        }

        this.showLoadingState(false);
        this.initializeChapterSelector();
        this.loadPreferences();
        this.displayVerse();
    }


    // ===========================
    // Theme mapping
    // ===========================

    getThemeForVerse(chapter, verse) {
        // Map verse to themes based on chapter
        const themeMap = {
            1: 'Introduction',
            2: 'Sankhya Yoga',
            3: 'Karma Yoga',
            4: 'Jnana Yoga',
            5: 'Sannyasa Yoga',
            6: 'Dhyana Yoga',
            7: 'Jnana-Vijnana Yoga',
            8: 'Aksara Brahma Yoga',
            9: 'Raja Guhya Yoga',
            10: 'Vibhuti Yoga',
            11: 'Vishvarupa Darsana Yoga',
            12: 'Bhakti Yoga',
            13: 'Ksetra-Ksetrajnya Yoga',
            14: 'Gunatraya Yoga',
            15: 'Purusottama Yoga',
            16: 'Deva Asura Sampad Yoga',
            17: 'Shraddhatraya Yoga',
            18: 'Moksha Yoga'
        };
        return themeMap[chapter] || 'Bhagavad Gita';
    }

    showLoadingState(show) {
        this.isLoading = show;
        if (this.loadingIndicator) {
            this.loadingIndicator.style.display = show ? 'flex' : 'none';
        }
    }

    displayErrorState(message) {
        this.showLoadingState(false);
        if (this.chapterVerse) {
            this.chapterVerse.textContent = 'Unable to load verses';
        }
        if (this.sanskritText) {
            this.sanskritText.textContent = '';
        }
        if (this.theme) {
            this.theme.textContent = '';
        }
        if (this.translationText) {
            this.translationText.textContent = `⚠️ ${message}. Please refresh the page.`;
        }
        if (this.verseCount) {
            this.verseCount.textContent = '';
        }
        if (this.progressFill) {
            this.progressFill.style.width = '0%';
        }
    }

    // ===========================
    // Verse Navigation
    // ===========================

    nextVerse() {
        // Allow wrapping to the beginning after the last verse
        if (this.currentVerseIndex < this.verses.length - 1) {
            this.currentVerseIndex++;
        } else {
            this.currentVerseIndex = 0; // Wrap around to first verse
        }
        this.displayVerse();
        this.savePreferences();
    }

    previousVerse() {
        // Allow wrapping to the end before the first verse
        if (this.currentVerseIndex > 0) {
            this.currentVerseIndex--;
        } else {
            this.currentVerseIndex = this.verses.length - 1; // Wrap around to last verse
        }
        this.displayVerse();
        this.savePreferences();
    }

    displayVerse() {
        if (this.isLoading || this.verses.length === 0) return;

        const verse = this.verses[this.currentVerseIndex];
        
        // Update Sanskrit verse
        this.sanskritText.textContent = verse.sanskrit;
        this.chapterVerse.textContent = `Chapter ${verse.chapter}, Verse ${verse.verse}`;
        this.theme.textContent = verse.theme;
        
        // Update translation
        this.updateTranslation();
        
        // Update navigation info
        this.updateNavigationInfo();
        
        // Sync chapter and verse selectors
        this.syncSelectors(verse.chapter, verse.verse);
        
        // Stop any playing audio
        this.stopAudio();
        
        // Update button states
        this.updateButtonStates();
    }

    updateTranslation() {
        if (this.verses.length === 0) return;
        const verse = this.verses[this.currentVerseIndex];
        const translation = verse.translations[this.currentLanguage];
        this.translationText.textContent = translation || verse.translations.en;
    }

    // ===========================
    // Navigation & Progress
    // ===========================

    updateNavigationInfo() {
        const totalVerses = this.verses.length;
        const currentPosition = this.currentVerseIndex + 1;
        
        this.verseCount.textContent = `Verse ${currentPosition} of ${totalVerses}`;
        
        // Update progress bar
        const progressPercentage = (currentPosition / totalVerses) * 100;
        this.progressFill.style.width = progressPercentage + '%';
    }

    updateButtonStates() {
        // Allow continuous navigation - don't disable buttons
        this.prevBtn.disabled = false;
        this.nextBtn.disabled = false;
    }

    // ===========================
    // Chapter & Verse Selector
    // ===========================

    initializeChapterSelector() {
        // Clear existing options except the first placeholder
        this.chapterSelect.innerHTML = '<option value="">Select Chapter (1-18)</option>';
        
        // Add chapters 1-18
        for (let i = 1; i <= 18; i++) {
            const option = document.createElement('option');
            option.value = i;
            option.textContent = `Chapter ${i}`;
            this.chapterSelect.appendChild(option);
        }
    }

    populateVerseSelector(chapter) {
        // Get all verses for the selected chapter
        const versesInChapter = this.verses.filter(v => v.chapter === chapter);
        
        // Clear existing options
        this.verseSelect.innerHTML = '<option value="">Select Verse</option>';
        
        // Add verses for this chapter
        versesInChapter.forEach(verse => {
            const option = document.createElement('option');
            option.value = verse.verse;
            option.textContent = `Verse ${verse.verse}`;
            this.verseSelect.appendChild(option);
        });
    }

    syncSelectors(chapter, verse) {
        // Update chapter selector
        this.chapterSelect.value = chapter;
        
        // Populate and update verse selector
        this.populateVerseSelector(chapter);
        this.verseSelect.value = verse;
    }

    jumpToVerse(chapter, verse) {
        // Find the verse in the verses array
        const verseIndex = this.verses.findIndex(
            v => v.chapter === chapter && v.verse === verse
        );
        
        if (verseIndex !== -1) {
            this.currentVerseIndex = verseIndex;
            this.displayVerse();
            this.savePreferences();
        } else {
            alert(`Verse not found: Chapter ${chapter}, Verse ${verse}`);
        }
    }

    // ===========================
    // Audio Playback
    // ===========================

    toggleAudio() {
        if (this.isAudioPlaying) {
            this.stopAudio();
        } else {
            this.playAudio();
        }
    }

    playAudio() {
        // Stop any existing speech
        if (this.synth.speaking) {
            this.synth.cancel();
        }

        const verse = this.verses[this.currentVerseIndex];
        const textToSpeak = this.buildAudioText(verse);
        
        const utterance = new SpeechSynthesisUtterance(textToSpeak);
        utterance.rate = 0.85;
        utterance.pitch = 1;
        utterance.volume = 1;
        
        // Try to use a suitable voice for Sanskrit pronunciation
        const voices = this.synth.getVoices();
        const indianVoice = voices.find(voice => 
            voice.lang.includes('hi') || voice.lang.includes('en-IN')
        );
        if (indianVoice) {
            utterance.voice = indianVoice;
        }

        utterance.onstart = () => {
            this.isAudioPlaying = true;
            this.updatePlayButtonUI();
        };

        utterance.onend = () => {
            this.isAudioPlaying = false;
            this.updatePlayButtonUI();
            
            if (this.isAutoPlayEnabled) {
                setTimeout(() => this.nextVerse(), 1000);
            }
        };

        utterance.onerror = (event) => {
            console.error('Speech synthesis error:', event.error);
            this.isAudioPlaying = false;
            this.updatePlayButtonUI();
        };

        this.synth.speak(utterance);
    }

    buildAudioText(verse) {
        const translation = verse.translations[this.currentLanguage];
        return `Chapter ${verse.chapter}, Verse ${verse.verse}. ${verse.sanskrit}. ${translation}`;
    }

    stopAudio() {
        if (this.synth.speaking) {
            this.synth.cancel();
        }
        this.isAudioPlaying = false;
        this.updatePlayButtonUI();
    }

    updatePlayButtonUI() {
        const icon = this.isAudioPlaying ? '⏸ ' : '🔊 ';
        const text = this.isAudioPlaying ? 'Pause' : 'Play Audio';
        this.playBtn.innerHTML = `<span class="btn-icon">${icon}</span><span class="btn-text">${text}</span>`;
    }

    // ===========================
    // Preferences & Storage
    // ===========================

    savePreferences() {
        const preferences = {
            currentVerseIndex: this.currentVerseIndex,
            currentLanguage: this.currentLanguage,
            isAutoPlayEnabled: this.isAutoPlayEnabled,
            lastAccessDate: new Date().toISOString().split('T')[0]
        };
        localStorage.setItem('gitaPreferences', JSON.stringify(preferences));
    }

    loadPreferences() {
        const preferences = localStorage.getItem('gitaPreferences');
        if (preferences) {
            try {
                const data = JSON.parse(preferences);
                this.currentLanguage = data.currentLanguage || 'en';
                this.isAutoPlayEnabled = data.isAutoPlayEnabled || false;
                
                // Load saved verse index only if accessed today
                const today = new Date().toISOString().split('T')[0];
                if (data.lastAccessDate === today && data.currentVerseIndex < this.verses.length) {
                    this.currentVerseIndex = data.currentVerseIndex;
                } else {
                    // Load a random verse or next day's verse
                    this.currentVerseIndex = this.getNextDailyVerse();
                }
                
                // Update UI to match preferences
                this.languageSelect.value = this.currentLanguage;
                this.autoPlayCheckbox.checked = this.isAutoPlayEnabled;
            } catch (error) {
                console.error('Error loading preferences:', error);
            }
        }
    }

    getNextDailyVerse() {
        // Get verse based on day of month to cycle through verses
        const day = new Date().getDate();
        if (this.verses.length === 0) return 0;
        return (day - 1) % this.verses.length;
    }

    // ===========================
    // Utilities
    // ===========================

    shareBhagavadGita() {
        if (this.verses.length === 0) return;
        
        const verse = this.verses[this.currentVerseIndex];
        const translation = verse.translations[this.currentLanguage];
        const shareText = `${verse.sanskrit}\n\n${translation}\n\n— Bhagavad Gita ${verse.chapter}.${verse.verse}`;
        
        if (navigator.share) {
            navigator.share({
                title: 'Daily Bhagavad Gita Reflection',
                text: shareText
            }).catch(err => console.log('Share failed:', err));
        } else {
            // Fallback: copy to clipboard
            navigator.clipboard.writeText(shareText)
                .then(() => alert('Verse copied to clipboard!'))
                .catch(err => console.error('Copy failed:', err));
        }
    }
}

// ===========================
// Initialize Application
// ===========================

document.addEventListener('DOMContentLoaded', () => {
    window.gita = new GitaReflection();
    
    // Load voices after SpeechSynthesis is ready
    if (speechSynthesis.onvoiceschanged !== undefined) {
        speechSynthesis.onvoiceschanged = () => {
            // Voices are now available
        };
    }
});

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
    if (window.gita) {
        window.gita.stopAudio();
        window.gita.savePreferences();
    }
});
