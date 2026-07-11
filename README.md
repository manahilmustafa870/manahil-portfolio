# Manahil Mustafa — n8n Automation Portfolio

A premium dark-neon futuristic portfolio with a **real 3D hero scene**, built with **Three.js**, GSAP, and CSS.

## 🚀 Features

- **Real 3D n8n icosahedron** in hero — wireframe core, orbiting satellites, pulsing vertex glow, mouse-reactive rotation
- **Minimal 3D background** — 4 slow-floating wireframe shapes (icosahedron, octahedron, torus, dodecahedron) + sparse ambient dots
- **Portrait about section** — 4:5 portrait frame with neon gradient border, corner markers, orbiting tech icons
- **Custom neon cursor** (dot + trailing ring, hides on touch devices)
- **CSS-driven hero entry animations** — always visible, no JS dependency for critical UI
- **Projects slider** with big neon prev/next arrows, dot indicators, touch swipe
- **Stat counters** that count up on scroll
- **Mobile menu** with animated burger, backdrop blur
- **Reduced-motion respected**

## 📁 Folder structure

```
manahil-portfolio/
├── index.html                ← main portfolio page
├── style.css                 ← main page styles
├── script.js                 ← main page scripts (Three.js, GSAP, cursor, tilt)
├── project.css               ← shared styles for project detail pages
├── project.js                ← shared reading-progress script
├── README.md
├── pages/
│   ├── whatsapp-agent.html
│   ├── food-ordering.html
│   ├── fb-post-automation.html
│   ├── linkedin-post-automation.html
│   ├── lead-generation-automation.html
│   ├── certificate-automation.html
│   └── chatbot.html
└── assets/
    └── images/
        ├── profile/
        │   └── profile-1.png
        └── projects/
            ├── whatsapp-appointment-agent.png
            ├── whatsapp-appointment-agent2.png
            ├── whatsapp-support-agent-simple.png
            ├── Golden-crumb-bakery.png
            ├── food-ordering-1.png
            ├── food-ordering-2.jpg
            ├── food-ordering-3.jpg
            ├── food-ordering-4.jpg
            ├── food-ordering-5.jpg
            ├── food-ordering-6.jpg
            ├── FB-post-automation.png
            ├── FB-post-auto-2.png
            ├── FB-post-auto-3.png
            ├── FB-whatsapp-post-1.png
            ├── linkedin-post-automation.png
            ├── linkedin-automation-POST-1.png
            ├── linekdin-post-2.png            ← note original filename spelling
            ├── linkedin-post-3.png
            ├── lead-generation-automation.png
            ├── lead-genration-auto-1.png       ← note original filename spelling
            ├── lead-generation-auto-2.png
            ├── lead-generation-auto-3.png
            ├── Cetification-featured.png       ← note original filename spelling
            ├── Certificate-automation-1.png
            ├── Certificate-automation-2.png
            ├── Certificate-automation-3.png
            ├── simple-chatbot-agent.png
            ├── chatbot-1.png
            └── chatbot-2.png
```

## 🖼️ Adding your images

All image filenames are preserved **exactly** from your original portfolio, so:

1. Take your existing `assets/images/` folder from your old portfolio
2. Drop it into `manahil-portfolio/assets/images/`
3. Done — every reference already matches

## 🌐 Deploying to GitHub Pages

1. Create a new GitHub repo (e.g. `manahil-portfolio` or `manahilmustafa.github.io` for a root-domain site)
2. From this folder, run:
   ```bash
   git init
   git add .
   git commit -m "Initial commit — neon portfolio"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
   git push -u origin main
   ```
3. On GitHub → repo → **Settings → Pages**
4. Under **Source**, select `main` branch, `/ (root)` folder → **Save**
5. Your site will be live at `https://YOUR-USERNAME.github.io/YOUR-REPO/` in ~1 minute

For a personal root domain, name the repo exactly `YOUR-USERNAME.github.io` and it'll live at `https://YOUR-USERNAME.github.io/`.

## ⚡ Local preview

Because the site uses ES modules and CDN scripts, best to serve via a local server:

```bash
# Python (already installed on most machines)
python3 -m http.server 8000
# then visit http://localhost:8000

# or with Node
npx serve
```

## 🎨 Colors used

| Token          | Hex        | Where |
|----------------|------------|-------|
| `--neon-cyan`    | `#00F0FF` | primary accent, borders, glows |
| `--neon-magenta` | `#FF2E9A` | gradient partner, hover glow |
| `--neon-violet`  | `#7B61FF` | tertiary accent (kept from your brand) |
| `--neon-amber`   | `#FFD54A` | Gemini highlight |
| `--bg-void`      | `#06060F` | main background |

## 🛠 Built with

- Vanilla HTML/CSS/JS
- [Three.js r128](https://threejs.org/) — particle nebula
- [GSAP 3.12.5](https://gsap.com/) — animations + ScrollTrigger
- Google Fonts — Space Grotesk, Inter, JetBrains Mono

---

**© 2026 Manahil Mustafa** · n8n Automation Engineer
