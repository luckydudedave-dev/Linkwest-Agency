# FredLott.dev — Personal Portfolio Website

A modern, dark-themed, SEO-optimized personal portfolio for **Fred Lott**, full stack web developer based in Nigeria.

---

## 📁 File Structure

```
/FredLott.dev
  index.html          → Homepage (Hero section)
  about.html          → About page + Skills section
  projects.html       → Projects portfolio grid
  contact.html        → Contact form with EmailJS

  /css
    hero.css          → Homepage styles
    about.css         → About page styles
    skills.css        → Skills section styles
    projects.css      → Projects page styles
    contact.css       → Contact page styles

  /js
    main.js           → Shared JS (nav toggle, scroll effects, animations)
    contact.js        → Form validation + EmailJS integration

  /images
    README.txt        → Instructions for adding images
```

---

## 🚀 Getting Started

1. **Open in browser** — Just open `index.html` in any browser. No build step needed.

2. **Add your images** — Place your photos in `/images/`:
   - `profile.jpg` — Your profile photo
   - `project1.jpg` through `project6.jpg` — Project screenshots

3. **Set up EmailJS** (for the contact form):
   - Create an account at https://www.emailjs.com
   - Add an Email Service and Template
   - In `js/contact.js`, replace:
     ```js
     const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY';
     const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID';
     const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
     ```

4. **Customize content** — Update names, bio text, project details, and email in the HTML files.

---

## 🎨 Design

- **Theme:** Dark (#0a0a0f background)
- **Accent:** Blue (#4f8ef7)
- **Fonts:** Syne (headings) + DM Sans (body)
- **Effects:** Glassmorphism navbar, scroll animations, hover states, floating tags

---

## 🔍 SEO Features

- Unique `<title>` and `<meta description>` on every page
- Semantic HTML5 (`<header>`, `<main>`, `<section>`, `<footer>`, `<article>`)
- Proper heading hierarchy (`<h1>` once per page, `<h2>` for sections)
- Alt text on all images
- Location-based keywords ("Nigeria", "Lagos", "Abuja")
- Canonical URLs
- Open Graph meta tags

---

## 📱 Responsive

Fully responsive across mobile, tablet, and desktop. Mobile nav included.

---

Built with pure HTML, CSS, and JavaScript — no frameworks required.
