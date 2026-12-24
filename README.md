# Happy New Year 2027 — SaklinCodes Gifts

A soft, cute, emotional, and interactive **4-screen Happy New Year 2027 digital wish template** crafted with pure HTML5, CSS3, and Vanilla JavaScript for **[SaklinCodes Gifts](https://github.com/saklincodes)**.

Designed to feel like a handcrafted pastel keepsake — combining adorable anime couple memories, authentic WhatsApp-style funny chat screenshots, a wax-seal love letter, word-by-word animated New Year wishes, and pastel-twilight fireworks — while staying **timezone-free**, **zero-dependency**, and **buttery smooth on low-end mobile devices**.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Dependencies](https://img.shields.io/badge/Dependencies-Zero-ff7eb2?style=flat-square)
![Mobile](https://img.shields.io/badge/Low--End%20Mobile-Optimized-5ee6a8?style=flat-square)

---

## Experience Flow (4 Screens)

| Screen | Name | Highlights & Unique Animation |
| --- | --- | --- |
| **1** | **Handmade Keepsake Postcard** | Soft blush-milk postcard with striped washi tape, `AIR MAIL` stamp, postmark ring, tucked peeking photos, and pendulum `for you ♥` charm. *Animation: air-mail glide, tape unroll, ink stamp thump, pendulum swing, ink wipe.* |
| **2** | **Cute Photos & Funny Chats** | Tab switcher uniting an **asymmetrical Bento scrapbook** of 5 memories (click to zoom in modal) and 3 dark-mode **WhatsApp chat screenshots** with emoji reactions. *Animation: 3D book-hinge heading, 5-edge pinboard entries, camera shutter iris, 3D phone flip & sequential chat pops.* |
| **3** | **Soft Blush Love Letter** | Pastel envelope with golden heart wax seal and personalized `To / From` address. *Animation: letter-spacing settle, 3D table lay-down, stamp peel, crease-unfold paragraphs, fountain-pen signature glide.* |
| **4** | **2027 Pastel-Twilight Finale** | Shifts smoothly into a soft starry twilight sky with crescent moon, floating side memories, pastel fireworks, confetti ribbons, hug counter, and `watch again from start`. *Animation: staggered pop-in + word-by-word text reveal.* |

---

## Key Features

- **100% Timezone-Free & Evergreen** — No region-locked countdown timer, so generated links work identically for customers in India, the US, UK, UAE, Bangladesh, and worldwide.
- **URL Personalization Built In** — Ready for link generators with strict XSS-safe (`textContent`) rendering and URL sanitization.
- **Low-End Device & WebView Optimization** — Auto-detects budget hardware (`deviceMemory <= 3`, `hardwareConcurrency <= 4`, or `saveData`), caps canvas DPR to `1.0`, paces frames to ~30 fps, removes GPU-heavy blur layers, disables idle decorative animations, lazy-loads non-hero images, and pauses canvas & audio when the tab is hidden.
- **Cute Pastel Stationery Background** — Lightweight vector SVG clouds, gingham/polka paper washes, ribbon bow, hearts, and scalloped bottom lace border (Screens 1–3 only; Finale stays clean starry twilight).
- **Interactive Background Music** — Attempts immediate autoplay on open, gracefully unlocks on the first user touch/click where browsers block autoplay, includes a floating `Play Song / Playing` pill with smooth fade-in, and auto-pauses when minimized.
- **Accessible & Reduced-Motion Friendly** — Respects `prefers-reduced-motion`, includes keyboard `Escape` support for the photo modal, semantic ARIA roles/labels, and `<noscript>` fallback.

---

## URL Personalization (Link Generator Ready)

Customize any shared link directly via query parameters (no code edits needed):

```text
https://your-domain.com/?to=Priya&from=Saklin&msg=Wishing%20you%20the%20sweetest%202027!
```

| Parameter | Description | Safety & Limit |
| --- | --- | --- |
| `to` | Recipient name (updates Cover, Letter, WhatsApp header, Finale & tab `<title>`) | Max 50 chars, `textContent` only |
| `from` | Sender name (updates Cover & Letter signature) | Max 50 chars, `textContent` only |
| `msg` | Optional custom message on Cover & Finale | Max 240 chars, `textContent` only |
| `letter` | Optional custom letter paragraphs (URL-encoded newline `\n` separated) | Max 900 chars, `textContent` only |
| `photo` | Optional custom cover photo URL | Allows `https://`, `http://`, or `assets/...` only; auto-falls back to `assets/cover.jpg` on error |

---

## Project Structure

```text
Happy-New-Year/
├── index.html          # Semantic 4-screen markup, inline pastel SVGs, photo modal & audio
├── style.css           # Pastel stationery theme, unique per-screen animations & low-end mode
├── script.js           # Safe URL parser, adaptive canvas FX, tabs, modal, envelope & audio
├── config.js           # Easy default names, photos, WhatsApp chats, letter & finale copy
├── assets/
│   ├── cover.jpg               # Hero portrait (585x780, ~71 KB)
│   ├── memory-coffee.jpg       # Bento Card 1 (~99 KB)
│   ├── memory-sunset.jpg       # Bento Card 2 (~79 KB)
│   ├── silly-food.jpg          # Bento Card 3 (~125 KB)
│   ├── memory-stars.jpg        # Bento Card 4 & Finale left (~90 KB)
│   ├── memory-celebration.jpg  # Bento Card 5 & Finale right (~111 KB)
│   └── until I found you.mp3   # Background soundtrack
└── .gitignore
```

---

## Customization

Edit **[config.js](config.js)** to change:
- `brand` and `music` track path
- `defaultTo` and `defaultFrom` names
- `cover` photo, caption, headline, and subtext
- `memories` array (dates, tags, titles, notes, and photo paths)
- `chats` array (authentic WhatsApp incoming/outgoing messages, system dividers, voice calls, and emoji reactions)
- `letter` paragraphs and closing line
- `finale` wish message

---

## Running Locally

No build tools or package installation required.

1. Clone the repository:
   ```bash
   git clone https://github.com/saklincodes/Happy-New-Year.git
   cd Happy-New-Year
   ```
2. Open `index.html` directly in your browser — **or** serve locally (recommended for smooth testing):
   ```bash
   npx serve .
   ```

Deploy effortlessly on **GitHub Pages**, **Vercel**, **Netlify**, or any static host.

---

## Performance Summary

- **Compressed image bundle**: ~**574 KB** total across all 6 anime illustrations (reduced by ~87% from 4.4 MB for fast 3G/4G loading).
- **Zero external JS/CSS frameworks**: Lightweight vanilla codebase with `fetchpriority="high"` + `preload` for the hero image and `loading="lazy" decoding="async"` for secondary photos.
- **No GPU blur bottlenecks**: Pre-softened radial gradients replace heavy `filter: blur()` layers.
- **Safe capped particle systems**: Hearts and firework sparks stay bounded to prevent frame drops on low-RAM devices.

---

## Audio Note

If deploying this template publicly for commercial resale, please make sure to use a royalty-free / properly licensed audio file in `assets/` (and update `music:` in `config.js` accordingly). Consider encoding background tracks at `96–128 kbps` for fastest loading on mobile networks.

---

<p align="center">
  Made with love by <strong>SaklinCodes Gifts</strong>
</p>
