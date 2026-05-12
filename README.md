# 🕉️ BGita - Daily Bhagavad Gita Reflection Playbook

A beautiful, responsive single-page web application for daily Bhagavad Gita reflection with Sanskrit verses, audio playback, and translations in multiple languages.

## ✨ Features

### 📖 Core Features
- **Sanskrit Verses**: Display authentic Bhagavad Gita verses in Devanagari script
- **Multi-language Translations**: 8 Languages supported
  - English
  - हिंदी (Hindi)
  - தமிழ் (Tamil)
  - తెలుగు (Telugu)
  - বাংলা (Bengali)
  - Français (French)
  - Español (Spanish)
  - Deutsch (German)

### 🎵 Audio Features
- **Text-to-Speech Audio**: Read verses aloud with Web Speech API
- **Multiple Language Support**: Automatically adjusts voice based on available system voices
- **Auto-play Next**: Optional automatic progression to next verse after audio completes
- **Play/Pause Control**: Easy audio control with keyboard shortcut (Spacebar)

### 🧭 Navigation
- **Chapter & Verse Selector**: Jump directly to any of the 700 verses using chapter and verse dropdowns
- **Previous/Next Verse**: Navigate through verses with buttons or arrow keys
- **Continuous Loop**: Navigate loops back to beginning/end (no dead ends)
- **Progress Tracking**: Visual progress bar showing position in verse collection
- **Verse Counter**: Display current verse and total count
- **Keyboard Shortcuts**:
  - `→` / Right Arrow: Next verse
  - `←` / Left Arrow: Previous verse
  - `Space`: Play/Pause audio

### 💾 Persistent Features
- **Remember Preferences**: Saves language, auto-play settings, and last accessed verse
- **Daily Verse**: Automatically assigns a verse based on the day of the month
- **Local Storage**: All data saved locally in browser

### 🎨 Design
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Beautiful UI**: Golden theme with Devanagari typography
- **Accessibility**: Clear buttons, good contrast, keyboard navigation support
- **Print-friendly**: Can print verses for offline reference

## � Data Source

This application now attempts to fetch **all 700 verses** from the **BhagavadGita.io API** (`api.bhagavadgita.io`) as the primary source, with the original **Bhagavad Gita API** provider (`bhagavadgitaapi.in`) used as a fallback.

**Features:**
- ✅ **Complete Collection**: All 700 verses from 18 chapters
- ✅ **Primary Source**: BhagavadGita.io API (`api.bhagavadgita.io`)
- ✅ **Fallback Provider**: Bhagavad Gita API (`bhagavadgitaapi.in`)
- ✅ **Dynamic Loading**: No hardcoded verses - fresh data on each load
- ✅ **Fast Access**: Verses cached after first load
- ✅ **Chapter-based Themes**: Automatic theme assignment based on chapter

### API Credit
This application uses the free and open-source **Bhagavad Gita API** for verse data. Special thanks to the maintainers!

---

```
BGita/
├── index.html              # Main HTML file
├── assets/
│   ├── styles.css         # Application styling
│   ├── script.js          # Core application logic
│   └── fonts/             # Font files (for future use)
├── package.json           # Project metadata and scripts
└── README.md              # This file
```

## 🚀 Getting Started

### Prerequisites
- Any modern web browser (Chrome, Firefox, Safari, Edge)
- No additional installations required!

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/surajcv/BGita.git
   cd BGita
   ```

2. **Serve the application**

   **Option 1: Using Python (Recommended)**
   ```bash
   # Python 3
   python3 -m http.server 8000 --directory .
   # Then open: http://localhost:8000
   ```

   **Option 2: Using Node.js**
   ```bash
   npx http-server
   # Then open provided URL
   ```

   **Option 3: Direct File**
   - Simply open `index.html` in your browser
   - Note: Some features may be limited due to browser security

### Usage

1. **Select Language**: Use the dropdown menu to choose your preferred language
2. **Read Verse**: The Sanskrit verse and its translation will be displayed
3. **Listen to Audio**: Click the "Play Audio" button to hear the verse read aloud
4. **Navigate**: Use Previous/Next buttons or arrow keys to move between verses
5. **Enable Auto-play**: Check "Auto-play next verse" to automatically progress through verses
6. **Preferences Saved**: Your language and verse position are automatically saved

## 📚 Data Structure

### Verse Format
Each verse object returned by the Bhagavad Gita API contains:
```json
{
  "id": 1,
  "chapter": 2,
  "verse": 47,
  "sanskrit": "Sanskrit text in Devanagari",
  "translations": {
    "en": "English translation",
    "hi": "Hindi translation",
    "ta": "Tamil translation",
    "te": "Telugu translation",
    "bn": "Bengali translation",
    "fr": "French translation",
    "es": "Spanish translation",
    "de": "German translation"
  },
  "theme": "Dharma & Duty"
}
```

## 🎯 How It Works

### Daily Verse Selection
- The application assigns a verse based on the day of the month
- Day 1 → First verse, Day 2 → Second verse, etc.
- Cycles through available verses

### Local Storage
- **Language Preference**: Saved and restored on next visit
- **Current Position**: Resume from last verse if accessed same day
- **Auto-play Setting**: Remembered for next session

### Audio Playback
- Uses Web Speech API for text-to-speech
- Reads verse reference, Sanskrit text, and translation
- Adjustable speech rate and pitch

## 🛠️ Customization

### Verse Source
Verse data is now sourced dynamically from the Bhagavad Gita API, so the local `data/verses.json` file is no longer required or used by the app.

### Changing Theme Colors
Edit `assets/styles.css` CSS variables:
```css
:root {
    --primary-color: #d4a574;
    --secondary-color: #2c1810;
    --accent-color: #8b6f47;
    ...
}
```

### Modifying Speech Settings
In `assets/script.js`, adjust:
```javascript
utterance.rate = 0.85;      // Speed (0.1 - 10)
utterance.pitch = 1;        // Pitch (0 - 2)
utterance.volume = 1;       // Volume (0 - 1)
```

## 🌐 Browser Compatibility

| Browser | Support | Notes |
|---------|---------|-------|
| Chrome | ✅ Full | Best compatibility |
| Firefox | ✅ Full | Excellent support |
| Safari | ✅ Full | macOS/iOS |
| Edge | ✅ Full | Chromium-based |
| Opera | ✅ Full | Chromium-based |
| IE 11 | ❌ No | Not supported |

### Audio Playback Support
- Speech Synthesis: Supported in all modern browsers
- Voice availability varies by OS and browser

## 📱 Mobile Optimization

The application is fully responsive with optimizations for:
- **Phones**: Single-column layout, touch-friendly buttons
- **Tablets**: Two-column optimal reading
- **Desktops**: Full featured layout

## ♿ Accessibility Features

- Semantic HTML structure
- ARIA labels on buttons
- Keyboard navigation support
- High contrast color scheme
- Clear visual focus indicators

## 🤝 Contributing

Contributions are welcome! Areas for enhancement:
- Add more verses to the database
- Add more language translations
- Improve audio voice selection
- Add verse search functionality
- Create verse themes/categories
- Add dark mode toggle
- Implement sharing features

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **Bhagavad Gita**: The eternal wisdom from the battlefield of Kurukshetra
- **Translations**: Sourced from multiple authoritative sources
- **Sanskrit Font**: Devanagari Unicode support

## 📞 Support

For issues, suggestions, or contributions:
- Open an issue on GitHub
- Create a pull request with improvements
- Contact the maintainer

## 🔗 Links

- [GitHub Repository](https://github.com/surajcv/BGita)
- [Bhagavad Gita - Wikipedia](https://en.wikipedia.org/wiki/Bhagavad_Gita)
- [Sacred Texts - Bhagavad Gita](https://www.sacred-texts.com/hin/bg/)

---

**Verse for Today**: 
> "You have a right to perform your prescribed duty, but you are not entitled to the fruits of action."
> — Bhagavad Gita 2.47

🕉️ _Reflect daily on the eternal wisdom of the Gita_ 🕉️