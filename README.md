<div align="center">

# ⚡ Nishanth Periyasamy — Portfolio

### Electronics & Computer Engineering Student | Embedded Systems | Circuit Design

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/nishanth-periyasamy-831b44328/)
[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/nishanthperiyasamy)
[![Portfolio](https://img.shields.io/badge/Portfolio-00f5ff?style=for-the-badge&logo=vercel&logoColor=black)](https://github.com/nishanthperiyasamy/Nis_Portfolio)
[![Email](https://img.shields.io/badge/Gmail-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:nishanthperiyasamy2@gmail.com)

![Preview](https://img.shields.io/badge/Theme-Futuristic%20Dark%20Tech-00f5ff?style=flat-square)
![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat-square&logo=vite)
![TailwindCSS](https://img.shields.io/badge/Tailwind-3-38BDF8?style=flat-square&logo=tailwindcss)

</div>

---

## 📋 Overview

A **futuristic dark tech**-themed personal portfolio website built for Nishanth Periyasamy, a B.E. Electronics & Communication Engineering student at **Sona College of Engineering** (Batch 2024–2028). The portfolio showcases embedded systems projects, technical skills, education, achievements, and provides a direct contact channel.

---

## ✨ Features

- 🌑 **Futuristic Dark Theme** — Dark navy/black background with cyan & electric-blue glows
- 🕸️ **Animated Particle Canvas** — Interactive particle network in the hero section
- 🖱️ **Custom Cursor** — Glowing dot with smooth trailing ring
- ⌨️ **Typewriter Animation** — Rotating role titles in the hero section
- 📊 **Animated Skill Bars** — Triggered on scroll with smooth transitions
- 🗂️ **Filterable Projects** — Filter cards by category
- 📄 **Resume Preview** — In-page resume viewer with direct PDF download
- 📱 **Fully Responsive** — Mobile-first design with hamburger navigation
- 📧 **Working Contact Form** — Opens pre-filled email client on submit
- 🎞️ **Scroll-triggered Animations** — Sections fade in using IntersectionObserver
- 📈 **Scroll Progress Bar** — Cyan gradient bar at the top of the page
- 💫 **Loading Screen** — Animated boot sequence on first load

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | React 18 |
| **Build Tool** | Vite 5 |
| **Styling** | Tailwind CSS 3 |
| **Animations** | Framer Motion, CSS Keyframes |
| **Icons** | React Icons (Feather) |
| **Typewriter** | react-type-animation |
| **Fonts** | Orbitron · Inter · JetBrains Mono (Google Fonts) |
| **Deployment** | Netlify (recommended) |

---

## 🗂️ Project Structure

```
Nis_Portfolio/
├── public/
│   ├── favicon.svg
│   └── NISKY RESUME.pdf        # Resume PDF
├── src/
│   ├── components/
│   │   ├── Navbar.jsx           # Responsive navbar with active section detection
│   │   ├── HeroSection.jsx      # Particle canvas, typewriter, CTA
│   │   ├── AboutSection.jsx     # Bio, stats, education timeline, achievements
│   │   ├── SkillsSection.jsx    # Tabbed skill bars, domains, tools
│   │   ├── ProjectsSection.jsx  # Filterable project cards
│   │   ├── ResumeSection.jsx    # In-page resume + PDF download
│   │   ├── ContactSection.jsx   # Contact form with mailto integration
│   │   ├── Footer.jsx           # Footer with quick links
│   │   └── CustomCursor.jsx     # Custom animated cursor
│   ├── data/
│   │   └── portfolioData.js     # ⭐ All personal data — edit here!
│   ├── App.jsx                  # Root component + loading screen
│   ├── main.jsx                 # React entry point
│   └── index.css                # Global styles & cyber theme
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm 9+

### Installation & Development

```bash
# 1. Clone the repository
git clone https://github.com/nishanthperiyasamy/Nis_Portfolio.git
cd Nis_Portfolio

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

Open **http://localhost:5173** in your browser.

### Build for Production

```bash
npm run build
npm run preview   # Preview the production build locally
```

---

## ✏️ Customization

All personal information is centralized in **one file**:

```
src/data/portfolioData.js
```

Edit the following exports to personalize:

| Export | What it controls |
|---|---|
| `personalInfo` | Name, bio, email, phone, LinkedIn, GitHub, resume path |
| `skills` | Technical skills with levels, tools, domain cards |
| `projects` | Project cards with title, description, tech stack, links |
| `education` | College & school details |
| `achievements` | Achievement cards |

### Updating the Resume

1. Place your updated PDF in the `public/` folder
2. Update `resume` in `personalInfo` inside `portfolioData.js`:
   ```js
   resume: "/YOUR_RESUME.pdf",
   ```

---

## 🌐 Deploying to Netlify

1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com) → **Add new site** → **Import from Git**
3. Select your repository
4. Set build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. Click **Deploy** ✅

---

## 📬 Contact

| Channel | Details |
|---|---|
| 📧 Email | [nishanthperiyasamy2@gmail.com](mailto:nishanthperiyasamy2@gmail.com) |
| 📱 Phone | +91 9003744034 |
| 💼 LinkedIn | [nishanth-periyasamy-831b44328](https://www.linkedin.com/in/nishanth-periyasamy-831b44328/) |
| 🐙 GitHub | [nishanthperiyasamy](https://github.com/nishanthperiyasamy) |

---

<div align="center">

Made with ❤️ by **Nishanth Periyasamy**  
*B.E. ECE · Sona College of Engineering · Batch 2024–2028*

</div>
