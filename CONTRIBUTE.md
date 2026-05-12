# 🙏 Contributing to BGita

Thank you for your interest in contributing to BGita! This document provides guidelines and instructions for contributing.

## Code of Conduct

Please be respectful, inclusive, and helpful to all contributors and community members. We are committed to providing a welcoming and inspiring community.

## Ways to Contribute

### 1. Report Bugs
Found a bug? Please report it!

**How to Report:**
1. Check if issue already exists on GitHub
2. Create new issue with title and description
3. Include:
   - Browser and OS information
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots if applicable

**Issue Template:**
```
**Description**: Brief description of the bug

**Steps to Reproduce**:
1. ...
2. ...
3. ...

**Expected Behavior**: What should happen

**Actual Behavior**: What actually happens

**Environment**:
- Browser: Chrome 95
- OS: Windows 11
```

### 2. Suggest Features
Have an idea? We'd love to hear it!

**How to Suggest:**
1. Check if feature already requested
2. Create issue with "Feature Request" label
3. Describe:
   - Use case for the feature
   - How it benefits users
   - Possible implementation approach

**Feature Template:**
```
**Feature**: Clear title

**Description**: What you want and why

**Use Case**: Specific scenario where this helps

**Possible Implementation**: Optional suggestions
```

### 3. Improve Documentation
Documentation improvements are always welcome!

**Areas to Improve**:
- Clarify existing documentation
- Fix typos and grammar
- Add more examples
- Translate documentation (PRs welcome!)
- Create tutorials

### 4. Add Verses
Help expand the verse database!

**How to Add Verses**:
1. Fork repository
2. Edit `data/verses.json`
3. Add new verse with all 8 translations
4. Verify JSON syntax
5. Submit pull request

**Verse Template**:
```json
{
  "id": 11,
  "chapter": 1,
  "verse": 1,
  "sanskrit": "धर्मक्षेत्रे कुरुक्षेत्रे समवेता युयुत्सवः।",
  "translations": {
    "en": "English translation...",
    "hi": "हिंदी अनुवाद...",
    "ta": "தமிழ் மொழிபெயர்ப்பு...",
    "te": "తెలుగు అనువాదం...",
    "bn": "বাংলা অনুবাদ...",
    "fr": "Traduction française...",
    "es": "Traducción española...",
    "de": "Deutsche Übersetzung..."
  },
  "theme": "Theme Name"
}
```

### 5. Add Translations
Help translate verses to more languages!

**Current Languages**:
- English, Hindi, Tamil, Telugu, Bengali, French, Spanish, German

**Interested in Adding**:
- Portuguese, Italian, Chinese, Japanese, etc.

**Process**:
1. Fork the repository
2. Add language to HTML dropdown
3. Add translations to all verses
4. Test thoroughly
5. Submit pull request

### 6. Improve Code
Code improvements and bug fixes are very welcome!

**Example Contributions**:
- Performance optimization
- Code refactoring
- Bug fixes
- Adding comments/documentation
- Improving accessibility

### 7. Create Themes/Modes
Design new themes or dark mode!

**Ideas**:
- Dark theme
- High contrast theme
- Colorblind-friendly themes
- Different visual styles

## Getting Started with Development

### Prerequisites
- Git
- A text editor (VS Code recommended)
- Node.js (optional, for development tools)
- Python or another simple web server

### Setting Up Development Environment

1. **Fork the Repository**
```bash
Visit: https://github.com/surajcv/BGita
Click "Fork" button
```

2. **Clone Your Fork**
```bash
git clone https://github.com/YOUR_USERNAME/BGita.git
cd BGita
```

3. **Create a Branch**
```bash
git checkout -b feature/your-feature-name
# or
git checkout -b fix/bug-name
```

4. **Make Your Changes**
- Edit files as needed
- Test your changes thoroughly
- Keep commits focused and atomic

5. **Test Locally**
```bash
python3 -m http.server 8000 --directory .
# Open http://localhost:8000
```

### Code Style Guidelines

#### JavaScript
```javascript
// Use modern ES6+ syntax
const calculateVerse = (day) => {
  return (day - 1) % totalVerses;
};

// Use meaningful variable names
// Add comments for complex logic
// Follow camelCase convention
```

#### CSS
```css
/* Use CSS variables */
/* Group related selectors */
/* Mobile-first approach */
/* Clear class names */

.button-group {
  display: flex;
  gap: 15px;
}

@media (max-width: 768px) {
  .button-group { /* changes */ }
}
```

#### HTML
```html
<!-- Use semantic tags -->
<!-- Add IDs for JavaScript -->
<!-- Use classes for styling -->
<!-- Proper indentation -->
```

### Commit Messages

Write clear, descriptive commit messages:

```
Good: Add dark mode toggle button
Good: Fix audio playback on Firefox
Good: Improve mobile responsiveness

Avoid: Fixed stuff
Avoid: Working on things
Avoid: asdf
```

Format:
```
<type>: <subject>

<optional description>

<optional footer>
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Code style
- `refactor`: Code refactoring
- `test`: Tests
- `chore`: Build, dependencies

Examples:
```
feat: add verse search functionality

Add search box to filter verses by content
Implement case-insensitive search
Add keyboard shortcut (Ctrl+F)

Closes #123
```

## Submitting Changes

### Pull Request Process

1. **Ensure Your Fork is Up-to-Date**
```bash
git remote add upstream https://github.com/surajcv/BGita.git
git fetch upstream
git rebase upstream/main
```

2. **Commit Your Changes**
```bash
git add .
git commit -m "feat: describe your feature"
```

3. **Push to Your Fork**
```bash
git push origin feature/your-feature-name
```

4. **Create Pull Request**
- Go to GitHub
- Click "Compare & pull request" button
- Fill out PR template (see below)
- Submit!

### Pull Request Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] New feature
- [ ] Bug fix
- [ ] Documentation update
- [ ] Performance improvement

## How Has This Been Tested?
- Tested in Chrome
- Tested on mobile
- Testing on Firefox
- [ ] All browsers

## Checklist
- [ ] My code follows code style guidelines
- [ ] I have tested my changes locally
- [ ] I have updated documentation
- [ ] No new warnings/errors introduced
- [ ] Tests pass (if applicable)

## Related Issues
Closes #123
Relates to #456
```

## Review Process

### What Happens After PR Submission

1. **Automated Checks**
   - Code is tested automatically
   - Errors/warnings are reported

2. **Manual Review**
   - Maintainer reviews code
   - May request changes
   - Will provide feedback

3. **Revisions**
   - Make requested changes
   - Push updates (auto-updated in PR)
   - Re-request review

4. **Approval & Merge**
   - PR approved
   - Changes merged to main
   - Your contribution is live!

## Common Contributions

### Adding a Verse

**File**: `data/verses.json`

**Steps**:
1. Open file
2. Find the `"verses"` array
3. Add new object at the end
4. Fill all fields with data
5. Ensure all 8 languages are included

### Fixing a Typo

**Steps**:
1. Find file with typo
2. Fix the typo
3. Commit with message: `fix: typo in filename`
4. Submit PR

### Improving Documentation

**Files to Edit**:
- `README.md` - User guide
- `FEATURES.md` - Features list
- `DEVELOPER.md` - Developer guide
- `SETUP.md` - Setup instructions

### Translating Verses

**Steps**:
1. Pick language to add
2. Translate verse-by-verse
3. Update JSON file
4. Add language to dropdown
5. Test thoroughly

## Questions?

### Getting Help

- **Check Documentation**: README.md, FEATURES.md, DEVELOPER.md
- **Search Issues**: Maybe someone asked before
- **Create New Issue**: Ask your question
- **GitHub Discussions**: For general Q&A

### Common Questions

**Q: How do I run the app?**
A: See SETUP.md for detailed instructions

**Q: Can I add a new language?**
A: Yes! See "Add Translations" section above

**Q: How do I add more verses?**
A: Edit data/verses.json and add new verse object

**Q: Can I modify the design?**
A: Yes! Check DEVELOPER.md for customization

## Contributor License Agreement

By submitting code to BGita, you agree that:
- You have the right to license the code
- Your code is released under MIT License
- You understand the code will be open source

## Recognition

Contributors will be:
- Listed in CONTRIBUTORS.md (coming soon)
- Mentioned in release notes
- Credited in documentation
- Appreciated in README

## Resources

- [GitHub Flow Guide](https://guides.github.com/introduction/flow/)
- [How to Write Good Commit Messages](https://chris.beams.io/posts/git-commit/)
- [Open Source Contributing Guide](https://opensource.guide/how-to-contribute/)

## Code of Conduct Violations

If you witness or experience inappropriate behavior:
- Report privately to maintainer
- No public complaints without private discussion
- We take all reports seriously
- Confidentiality respected

## License

By contributing, you agree your contribution is licensed under MIT License.

## Thank You! 🙏

Your contributions make BGita better for everyone. Whether you fix a typo, add a feature, or improve documentation, your work is valued and appreciated.

Together, we're spreading the eternal wisdom of the Bhagavad Gita! 🕉️

---

**Happy contributing!**

For more information, see:
- [Developer Guide](DEVELOPER.md)
- [Features](FEATURES.md)
- [Setup Guide](SETUP.md)
- [README](README.md)
