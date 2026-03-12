# 🎓 CGPA Calculator

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Vanilla JS](https://img.shields.io/badge/Vanilla-HTML_CSS_JS-blue.svg)](https://developer.mozilla.org/en-US/docs/Web)

A **simple, elegant, and responsive** CGPA calculator built with pure HTML, CSS, and JavaScript. No frameworks, no setup – just open and calculate!

## ✨ Features
- ✅ **Dynamic Subjects** – Add unlimited subjects with one click
- ✅ **Smart Grading** – Auto-converts grades (O=10, A+=9, A=8, ..., U=0) to points
- ✅ **Instant CGPA** – Calculates weighted average (Σ(Grade Points × Credits) / Total Credits)
- ✅ **Beautiful UI** – Pink gradient theme with smooth animations & hover effects
- ✅ **Fully Responsive** – Perfect on desktop, tablet, and mobile
- ✅ **Zero Dependencies** – Works offline in any modern browser

## 📱 Live Demo
Double-click `index.html` to launch!

<details>
<summary>📸 Screenshot</summary>
<img src="9523901.png" alt="CGPA Calculator Screenshot" width="100%">
</details>

## 🚀 Quick Start
```
1. Download/Clone this repo
2. Double-click index.html
3. Add subjects → Select grades → Enter credits → Calculate!
```

**That's it!** No `npm install`, no build step.

## 📂 Project Structure
| File | Description |
|------|-------------|
| `index.html` | Main app UI |
| `script.js` | Core logic (add subjects, calculate CGPA) |
| `style.css` | Responsive pink theme with animations |
| `9523901.png` | App screenshot |
| `README.md` | You're reading it! |

## 🔢 How It Works
```
CGPA = Σ(Grade Points × Credits) / Σ(Credits)
```
**Grade Points Table:**
| Grade | Points |
|-------|--------|
| O     | 10     |
| A+    | 9      |
| A     | 8      |
| B+    | 7      |
| B     | 6      |
| C     | 5      |
| U     | 0      |

## 🎨 Design Highlights
- **Theme**: Modern pink gradient (`#ffe4ec` to `#fdf2f8`)
- **Effects**: Hover transforms, focus glows, fade-in animations
- **Mobile**: Inputs stack vertically below 420px

## ✏️ Customization
- **Colors**: Edit `style.css` gradients & `--primary: #ec4899`
- **Grades**: Modify `script.js` select options
- **More fields**: Extend `.row` template in `addSubject()`

## 📱 Responsive Breakpoints
```
• Desktop: Flex row layout
• Mobile (<420px): Stacked inputs
```

## 🤝 Contributing
1. Fork the repo
2. Create feature branch (`git checkout -b feature/amazing`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push & open PR!

## 📄 License
This project is [MIT licensed](LICENSE) – use freely! 🎉

---

**Built with ❤️ using vanilla web technologies** | Made for students ✨
