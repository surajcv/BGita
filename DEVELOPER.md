# 🛠️ Developer Guide - BGita

This guide is for developers who want to understand, modify, or contribute to the BGita project.

## Project Architecture

### Technology Stack
- **Frontend Framework**: Vanilla JavaScript (No dependencies)
- **Styling**: Pure CSS3 with CSS Variables
- **Markup**: Semantic HTML5
- **APIs**: Web Speech API, LocalStorage API, Fetch API
- **Data Format**: JSON

### Folder Structure Explained

```
BGita/
├── index.html              # Main single-page application
├── data/
│   └── verses.json        # Verse database with translations
├── assets/
│   ├── styles.css         # All application styling
│   ├── script.js          # Application logic and state management
│   └── fonts/            # Placeholder for custom fonts
├── package.json          # Project metadata
├── README.md            # User documentation
├── FEATURES.md          # Feature list and capabilities
├── SETUP.md             # Setup and deployment guide
├── CONTRIBUTE.md        # Contribution guidelines
└── LICENSE              # MIT License
```

## Code Architecture

### Main Application Class: `GitaReflection`

The entire application is built around a single class that manages:

```javascript
class GitaReflection {
  // Properties
  verses = []                    // Loaded verse data
  currentVerseIndex = 0         // Current verse position
  currentLanguage = 'en'        // Selected language
  isAutoPlayEnabled = false     // Auto-play setting
  isAudioPlaying = false        // Audio state

  // Initialization
  constructor()                 // App startup
  initializeElements()          // Get DOM references
  setupEventListeners()         // Bind event handlers
  loadVerses()                  // Load from JSON

  // Navigation
  nextVerse()                   // Go to next verse
  previousVerse()               // Go to previous verse
  displayVerse()                // Render current verse
  updateTranslation()           // Update translation text

  // Audio
  toggleAudio()                 // Play/pause
  playAudio()                   // Start audio
  stopAudio()                   // Stop audio
  buildAudioText()             // Construct read text

  // Persistence
  savePreferences()            // Save to localStorage
  loadPreferences()            // Load from localStorage
  getNextDailyVerse()          // Calculate day's verse

  // Utilities
  shareBhagavadGita()          // Share functionality
}
```

## File-by-File Documentation

### index.html
**Purpose**: Single-page application markup

**Key Sections**:
- `<header>`: Title and subtitle
- `.verse-section`: Sanskrit and translation display
- `.controls-section`: Navigation and audio buttons
- `.navigation-section`: Progress bar and verse counter
- `<footer>`: Attribution

**Important Elements** (referenced by script.js):
- `#sanskritText`: Verse in Devanagari
- `#translationText`: Selected language translation
- `#languageSelect`: Language dropdown
- `#playBtn`, `#prevBtn`, `#nextBtn`: Control buttons

### assets/styles.css
**Purpose**: Complete application styling

**CSS Organization**:
```css
/* 1. Global Reset & Variables */
:root { --primary-color, --secondary-color, etc. }

/* 2. Layout & Container */
.container, .header, .main-content

/* 3. Verse Display */
.verse-section, .sanskrit, .translation

/* 4. Controls */
.button-group, .btn, .btn-play

/* 5. Navigation */
.progress-bar, .verse-count

/* 6. Responsive */
@media (max-width: 768px)
@media (max-width: 480px)
```

**Key Features**:
- CSS Custom Properties for theming
- Flexbox layout system
- Mobile-first responsive design
- No Bootstrap or CSS framework
- ~800 lines of well-organized CSS

### assets/script.js
**Purpose**: Application logic and state management

**File Organization**:

1. **Class Definition** (lines 1-10)
   - `GitaReflection` class declaration

2. **Constructor & Setup** (lines 15-70)
   - Property initialization
   - DOM element caching
   - Event listener binding
   - Preference loading
   - Initial verse display

3. **Verse Management** (lines 75-130)
   - Navigation: `nextVerse()`, `previousVerse()`
   - Display: `displayVerse()`, `updateTranslation()`
   - Progress: `updateNavigationInfo()`, `updateButtonStates()`

4. **Audio System** (lines 135-210)
   - Audio toggle: `toggleAudio()`
   - Playback: `playAudio()`, `stopAudio()`
   - UI Updates: `updatePlayButtonUI()`
   - Text building: `buildAudioText()`

5. **Storage & Preferences** (lines 215-260)
   - Save: `savePreferences()`
   - Load: `loadPreferences()`
   - Daily logic: `getNextDailyVerse()`

6. **Initialization** (lines 265-285)
   - DOM ready listener
   - App instantiation
   - Cleanup on unload

### data/verses.json
**Purpose**: Verse database

**Schema**:
```json
{
  "verses": [
    {
      "id": 1,
      "chapter": 2,
      "verse": 47,
      "sanskrit": "...", // Devanagari text
      "translations": {
        "en": "...",
        "hi": "...",
        // ... 6 more languages
      },
      "theme": "Dharma & Duty"
    }
  ]
}
```

**Adding Verses**:
1. Add new object to `verses` array
2. Increment `id`
3. Set `chapter` and `verse` numbers
4. Add Sanskrit text in Devanagari
5. Add translations for all 8 languages
6. Add thematic category

## Customization Guide

### Changing Theme Colors

Edit `assets/styles.css` line ~13:

```css
:root {
    --primary-color: #d4a574;      // Main gold color
    --secondary-color: #2c1810;    // Dark brown
    --accent-color: #8b6f47;       // Medium brown
    --light-bg: #f5f1e8;           // Light background
    --dark-text: #1a1410;          // Dark text
    /* ... more colors ... */
}
```

### Adjusting Audio Speed

Edit `assets/script.js` line ~188:

```javascript
utterance.rate = 0.85;  // Range: 0.1 (slow) to 10 (fast)
```

### Adding New Languages

1. **Update HTML dropdown** in `index.html` (~line 60):
```html
<option value="xx">Language Name</option>
```

2. **Add translations to verses** in `data/verses.json`:
```json
"translations": {
  "xx": "Translation text here"
}
```

3. **Add CSS support** if using special scripts (optional)

### Modifying Verse Display

To change how verses are formatted, edit the `displayVerse()` method in `assets/script.js` (~line 107).

### Changing Daily Verse Logic

Edit `getNextDailyVerse()` in `assets/script.js` (~line 250):

```javascript
// Current: Uses day of month
const day = new Date().getDate();
return (day - 1) % this.verses.length;

// Alternative: Use random verse
return Math.floor(Math.random() * this.verses.length);
```

## Advanced Modifications

### Adding Verse Search

1. Add search input to HTML
2. Create `searchVerses(query)` method
3. Filter `this.verses` array
4. Display search results

### Adding Favorites

1. Modify `savePreferences()` to save favorites
2. Add "Add to Favorites" button
3. Create favorites view
4. Display starred verses

### Dark Mode

1. Add toggle checkbox to HTML
2. Update localStorage on toggle
3. Add `.dark-mode` class to body
4. Add dark mode CSS rules

### Verse Notes

1. Add textarea to HTML
2. Save notes to localStorage with verse ID
3. Load and display notes for current verse
4. Edit/delete notes functionality

## Testing Checklist

### Functionality Tests
- [ ] Load all 10 verses without errors
- [ ] Previous button disabled on first verse
- [ ] Next button disabled on last verse
- [ ] Language dropdown changes translation
- [ ] Audio plays verse correctly
- [ ] Auto-play toggles and works
- [ ] Keyboard shortcuts work (arrows, space)

### Data Tests
- [ ] All verses load from JSON
- [ ] All 8 languages have translations
- [ ] Theme tags display
- [ ] Chapter/verse numbers correct

### UI/UX Tests
- [ ] Responsive on phone (320px)
- [ ] Responsive on tablet (768px)
- [ ] Responsive on desktop (1920px)
- [ ] Print layout works
- [ ] Colors contrast properly
- [ ] Typography readable

### Browser Tests
- [ ] Chrome latest
- [ ] Firefox latest
- [ ] Safari latest
- [ ] Edge latest

### Storage Tests
- [ ] Preferences save
- [ ] Preferences load on reload
- [ ] Auto-play setting persists
- [ ] Language preference persists
- [ ] Verse position resets on new day

## Performance Optimization

### Current Performance
- JavaScript: ~15KB unminified
- CSS: ~20KB unminified
- HTML: ~5KB
- JSON: ~50KB

### Optimization Opportunities
1. Minify CSS and JavaScript
2. Gzip compression
3. Lazy load translations
4. Cache verses locally
5. Use service worker for offline

### Build Process (Optional)
```bash
# Install build tools
npm install --save-dev cssnano terser

# Minify
npx cssnano assets/styles.css -o assets/styles.min.css
npx terser assets/script.js -o assets/script.min.js
```

## Debugging Guide

### Check Console for Errors
```
Press F12 → Console tab
Look for red error messages
```

### Debug Audio Issues
```javascript
// Add to script.js to log audio state
console.log('Audio playing:', this.isAudioPlaying);
console.log('Synth speaking:', this.synth.speaking);
```

### Debug LocalStorage
```javascript
// Access browser console and run:
localStorage.getItem('gitaPreferences')
localStorage.clear()  // Clear all
```

### Debug Verse Loading
```javascript
// In console:
fetch('./data/verses.json')
  .then(r => r.json())
  .then(d => console.log(d.verses.length, 'verses loaded'))
```

## Contributing Code

### Code Style

**JavaScript**:
- Use modern ES6+ syntax
- camelCase for variables/functions
- UPPER_CASE for constants
- Comments for complex logic
```javascript
// Good
const getUserVerse = (userId) => {
  return verses[userId % verses.length];
};

// Avoid
const get_user_verse = function(u){return verses[u%verses.length];};
```

**CSS**:
- Use CSS variables for colors
- Mobile-first media queries
- Clear class names
- Comment section headers
```css
/* Good */
.button-group {
  display: flex;
}

@media (max-width: 480px) {
  .button-group {
    flex-direction: column;
  }
}

/* Avoid */
.bg { disp: flex; }
```

**HTML**:
- Semantic tags (`<header>`, `<main>`, `<section>`)
- ID for elements referenced by JS
- Classes for styling
- Proper nesting
```html
<!-- Good -->
<section class="verse-section">
  <div id="sanskritText"></div>
</section>

<!-- Avoid -->
<div class="sec"><div id="s"></div></div>
```

## Release Process

### Version Numbering
- Major.Minor.Patch (e.g., 1.0.0)
- Major: Breaking changes
- Minor: New features
- Patch: Bug fixes

### Release Checklist
- [ ] Update version in package.json
- [ ] Test all features
- [ ] Update CHANGELOG
- [ ] Add release notes
- [ ] Tag release on GitHub
- [ ] Deploy to GitHub Pages

## Common Issues & Solutions

### Issue: Verses not displaying
```
Solution: Check data/verses.json path and syntax
```

### Issue: Audio not working
```
Solution: Browser may not support Speech API
Check: https://caniuse.com/mdn-api_speechsynthesisutterance
```

### Issue: Keyboard shortcuts not working
```
Solution: Click page to give it focus first
Or check if browser extension intercepts keys
```

## Resources

- [MDN Web Docs](https://developer.mozilla.org/) - Web API reference
- [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API)
- [LocalStorage API](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- [CSS Variables](https://developer.mozilla.org/en-US/docs/Web/CSS/--*)
- [JavaScript ES6+](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference)

---

**Need help?** Open an issue on GitHub or check the README.md

🕉️ _Happy coding, developer!_ 🕉️
