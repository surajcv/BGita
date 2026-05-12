# 🚀 BGita - Setup & Deployment Guide

## Quick Start (Choose One Method)

### Method 1: Python 3 (Recommended)
```bash
cd BGita
python3 -m http.server 8000 --directory .
```
Then open: **http://localhost:8000** in your browser

### Method 2: Python 2
```bash
cd BGita
python -m SimpleHTTPServer 8000
```
Then open: **http://localhost:8000** in your browser

### Method 3: Node.js / npm
```bash
cd BGita
npx http-server
```
Follow the URL shown in terminal

### Method 4: Alternative Node.js
```bash
cd BGita
npx serve
```

### Method 5: Live Server (VS Code)
1. Install "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

### Method 6: Direct Browser
Simply double-click `index.html` to open in browser
(Note: Some features work best with a web server)

---

## ✅ Verification Checklist

After starting the server, verify:

- [ ] Application loads without errors
- [ ] Sanskrit verses display in Devanagari script
- [ ] Translations load when changing language
- [ ] Previous/Next buttons navigate verses
- [ ] Play audio button works and reads verse
- [ ] Progress bar updates position
- [ ] Arrow keys navigate verses (Left ← / Right →)
- [ ] Spacebar plays/pauses audio
- [ ] Language preference persists on page reload
- [ ] Last verse index is remembered (same day)
- [ ] Auto-play checkbox enables automatic progression

---

## 🎯 Application URL Paths

When server is running:
- **Main App**: `http://localhost:8000/`
- **Index Page**: `http://localhost:8000/index.html`
- **Data**: Fetched dynamically from the Bhagavad Gita API at runtime
- **Styles**: `http://localhost:8000/assets/styles.css`
- **Script**: `http://localhost:8000/assets/script.js`

---

## 📊 Troubleshooting

### Issue: "Cannot load verses" or blank page
**Solution**: Use a web server (Python/Node) instead of opening directly

### Issue: Audio not working
**Solution**: 
- Check browser supports Web Speech API (all modern browsers do)
- Grant microphone/audio permissions if prompted
- Ensure speaker volume is not muted
- Try different browser if issue persists

### Issue: Keyboard shortcuts don't work
**Solution**: 
- Click on page first to ensure it has focus
- Try in different browser tab
- Disable browser extensions that intercept keyboard

### Issue: Translations not showing
**Solution**:
- Ensure the browser has network access
- Check browser console for API errors (F12)
- Confirm the API endpoint is reachable

### Issue: Styles not loading properly
**Solution**:
- Hard refresh page (Ctrl+Shift+R or Cmd+Shift+R)
- Clear browser cache
- Check file path is correct

---

## 🌐 Deployment Options

### Option 1: GitHub Pages (Recommended)
```bash
1. Push code to GitHub repository
2. Go to Settings → GitHub Pages
3. Select "main" branch and "/" directory
4. Your app is live at: https://username.github.io/BGita
```

### Option 2: Netlify
```bash
1. Drag and drop BGita folder to Netlify
2. Or connect GitHub repository
3. Auto-deploys on push
```

### Option 3: Vercel
```bash
1. Install Vercel CLI: npm install -g vercel
2. Run: vercel
3. Follow prompts to deploy
```

### Option 4: Heroku
```bash
1. Install Heroku CLI
2. Create Procfile with: web: python -m http.server $PORT
3. Run: git push heroku main
```

### Option 5: Traditional Hosting
1. Upload all files to your web host via FTP/SFTP
2. Ensure file permissions are correct
3. Access via your domain

---

## 📁 File Requirements

Ensure these files exist in root directory:

```
BGita/
├── index.html          ✓ Required
├── data/
│   └── verses.json     ✓ Required
└── assets/
    ├── styles.css      ✓ Required
    └── script.js       ✓ Required
```

**Without any of these files, the application will not work.**

---

## 🔒 Security Notes

- Application runs entirely client-side (no server backends needed)
- No data sent to external servers
- All data stored locally in browser
- Safe for offline use after first load

---

## 📝 Performance Tips

1. **Cache Optimization**: Browser automatically caches assets
2. **First Load**: ~500KB (including verses data)
3. **Subsequent Loads**: ~50KB (cached resources)
4. **Storage**: ~100KB localStorage for preferences and history

---

## 🎨 Customization After Setup

### Add More Verses
Edit `data/verses.json` and add new verse objects

### Change Colors
Edit CSS variables in `assets/styles.css` (line ~15):
```css
--primary-color: #d4a574;
--secondary-color: #2c1810;
```

### Add More Languages
1. Update `assets/script.js` language dropdown
2. Add translations to each verse in `data/verses.json`

### Modify Audio Settings
Edit `assets/script.js` around line 185:
```javascript
utterance.rate = 0.85;   // Change speech speed
```

---

## 📞 Need Help?

- Check console errors: Press F12 → Console tab
- Verify all files are present and accessible
- Try different method to serve application
- Check repository issues on GitHub
- Review README.md for full documentation

---

## 🎉 You're All Set!

The Daily Bhagavad Gita Reflection application is ready to use.

**Remember**: This is a personal reflection tool. Use it daily to connect with the eternal wisdom of the Gita.

🕉️ **Reflect deep, grow wise.** 🕉️
