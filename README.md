# 📘 Code Compendium

**Code Compendium** is a sleek, interactive web app that showcases foundational and modern web technologies through a dynamic modal system. Built with HTML, CSS, and JavaScript, it offers offline access, smooth animations, and a responsive design — all wrapped in a Progressive Web App (PWA) experience.

![Status](https://img.shields.io/badge/status-active-brightgreen)
![License](https://img.shields.io/badge/license-MIT-blue)
![Made with](https://img.shields.io/badge/made%20with-HTML%2C%20CSS%2C%20JavaScript-orange)

---

## 🚀 Features

- 🧠 **Interactive Modal System** — Clickable cards reveal detailed information about each technology.
- 🎨 **Responsive Design** — Optimized for desktop and mobile screens.
- ⚡ **Smooth Animations** — Subtle transitions and hover effects enhance UX.
- 📦 **DRY Architecture** — Single modal template powered by dynamic JavaScript rendering.
- 📱 **Progressive Web App** — Offline access, installable on mobile, and fast load times.
- 🌐 **Semantic & Accessible HTML** — Built with clarity and structure in mind.

---

## 🛠 Technologies Used

- **HTML5** — Semantic structure and accessibility
- **CSS3** — Responsive layout, animations, and custom properties
- **JavaScript (ES6+)** — Dynamic modal rendering and event handling
- **Font Awesome** — Iconography
- **PWA Setup** — Service Worker + Web Manifest

---

## 📦 Installation

Clone the repository and open `index.html` in your browser:

```bash
git clone https://github.com/your-username/code-compendium.git
cd code-compendium
```
## 📱 PWA Support

This project includes full Progressive Web App support:

✅ Offline access via Service Worker

✅ Installable on Android and iOS

✅ Custom splash screen and theme color

✅ Fallback page for offline navigation

To test offline mode:

Open the app in your browser.

Disconnect from the internet.

Refresh — the app should still load and function.

## 📁 File Structure

code-compendium/
├── index.html
├── style.css
├── script.js
├── manifest.webmanifest
├── service-worker.js
├── offline.html
└── assets/
    ├── html-icon.svg
    ├── css-icon.svg
    ├── js-icon.svg
    └── ...other icons

## 🧪 Development Notes

- Modal content is stored in a JavaScript object (modalData) for scalability.

- Each card uses a data-language attribute to trigger the correct modal.

- The modal and overlay are reused across all cards for performance and maintainability.

## 📄 License

This project is licensed under the `MIT License`. Feel free to use, modify, and share.

## 🙌 Acknowledgments

Built with passion by NEXSUS in Oyo State, Nigeria 🇳🇬 Inspired by the need for fast, accessible developer reference tools.

## ✨ Future Enhancements

- 🔍 Search/filter functionality

- 🎯 Tag-based categorization

- 🌙 Dark mode toggle

- 📚 Expandable content sections