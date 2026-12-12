# Elites Electro Engineers — Website (Version 3)

Static, pre-rendered corporate website. 10 pages + Privacy Policy.
React 19 · Vite · Tailwind CSS 4 · React Router 6 · GSAP + ScrollTrigger · Lenis · Framer Motion (menus only) · Lucide · vite-react-ssg.

## 1. Run it
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # -> dist/   (pre-rendered, upload this)
npm run preview
```
Node 20+.

## 2. Settings (copy `.env.example` to `.env`)
| Variable | Meaning |
|---|---|
| `VITE_SITE_URL` | Final domain, e.g. `https://your-domain`. **The domain is not decided yet, so leave it empty.** While empty, no canonical/og:url tags and no sitemap.xml are generated and robots.txt has no Sitemap line. Set it and rebuild when the domain is final. |
| `VITE_FORMSPREE_ID` | Formspree form ID. **Not set yet — see section 4.** |

## 3. Deploy to the company hosting
Upload everything inside `dist/` to `public_html`. Every page is a real folder with `index.html`, so refresh and direct links work with no rewrite rules. `.htaccess` (Apache) adds caching/compression; enable the HTTPS redirect lines once SSL is active.

## 4. Enquiry form — current status
- Built: validation, honeypot spam trap, loading / success / error states, pre-selected service from the Services page, WhatsApp and email buttons.
- **Not yet delivering email.** `VITE_FORMSPREE_ID` is empty. Until it is set, the form opens the visitor's email app (mailto) as a fallback.
- **Not tested end-to-end** because there is no Formspree account/endpoint yet. Enquiries should go to `elite.electricale@gmail.com` (set as the primary email). Then: create a form at formspree.io, put its ID in `.env`, rebuild, and send one real test enquiry.

## 5. Where to edit
| What | File |
|---|---|
| Phones, emails, offices, WhatsApp, menu | `src/config/site.js` |
| Services, industries, process, standards, FAQ, credentials, clients | `src/data/content.js` |
| Colours / fonts | `src/styles/global.css` |
| Pages | `src/pages/*.jsx` |
| Images | `public/images/{company,services,industries,process,technology,client-logos}` (same file name = drop-in replacement). After adding or replacing images run `python3 scripts/gen-image-sizes.py` (needs Pillow) to refresh width/height attributes. |
| Client logo list | `CLIENT_LOGOS` at the end of `src/data/content.js` |

## 6. Assets, image sources and labels
Every image carries a small label: **Company profile** = cropped from the supplied company profile PDF (note: these profile visuals are themselves rendered/illustrative scenes, not photos of completed projects), **Illustrative** = original vector illustration drawn for this site (`design-source/gen_visuals.py`, navy palette). No image is presented as a completed project.

| Folder | Contents |
|---|---|
| `company/` | Hero sprinkler (PDF p1), riser pipes (p2), sprinkler spray (p8), certificate visual (p9), engineer with drawings (p12) |
| `services/` | Pump room (p13), sprinkler hall (p3), six service illustrations |
| `industries/` | Eight sector photographs cropped from PDF p3 (small in the PDF, so shown as a card band at ~2x upscale) |
| `process/`, `technology/` | Survey/risk illustrations; BIM model (p10) and codes/NBC visual (p11); AutoCAD/Revit illustrations |
| `client-logos/` | **20 logos**, each cropped individually from PDF pages 6 and 7 (original artwork, not redrawn). They are flat images on white (the PDF has no transparency/vector), so they are shown on white tiles. |

The PDF pages are flat 1536 px images, so no crop can exceed that resolution. Replace any file with a higher-resolution original when the company supplies one.

Known differences from the V3 brief (kept as in the profile): service 5 is **HVWS & MVWS Systems** (brief said HVAC/MEP); the process has **eight** stages (brief said seven); **Pernod Ricard is not shown** because it does not appear in the profile PDF.

## 7. Client information checklist
- [ ] Confirm which phone is correct: card 91129 21854, profile 94053 63136 (site uses the card).
- [ ] Confirm second email `sales.elitepvtld@gmail.com` (card only).
- [ ] Email that receives form enquiries.
- [ ] Final domain.
- [ ] Confirm "Mangonest" vs "Mango Nest" spelling (site uses "Mango Nest").
- [ ] Google Maps pins: the maps search by address text. **Not verified** — confirm both pins on the live site.
- [ ] Wording review of: process Input/Activity/Output, service deliverables, industry challenges, FAQ, privacy policy (all drafted from the profile; no claims about specific projects).
- [ ] **IS 15301** description — company to verify (flagged in dev mode).
- [ ] Certificate numbers `FSAI/0134/FSIAP/24` and `FMG/FSAI/MUM0324-10` checked against originals.

## 8. Placeholders still awaiting company material
Company history (About) · consultant portrait and biography · team photos · real project photos · project case studies (template on Clients & Projects) · written permission to display client logos · certificate scans · AutoCAD, hydraulic report and Revit screenshots (Design & Technology) · membership number (optional).

## 9. Verification performed (Version 3)
- Production build succeeded; 11 pages pre-rendered.
- All 11 routes at 1440, 1024, 820 and 390 px: no JS errors, no failed requests, no broken images, no horizontal overflow (a timeline overflow at 1024 px was found and fixed).
- Logo wall: 40 logo images rendered (20 + the duplicate set), none broken, none distorted; the duplicate set contains no focusable elements; loop distance is exactly half the track (no jump); pauses on hover; animation is off with `prefers-reduced-motion`.
- Gallery category filter, form validation (5 messages on empty submit), tel/mailto/WhatsApp links, mobile menu: checked.
- `dist/` contains no `example.com`.
- Not verifiable here: Google Maps embeds (blocked in the sandbox), real Formspree delivery, real iOS/Android devices, Safari/Firefox.
- Dependencies unchanged. `npm audit` still reports react-router 6.x advisories (required by vite-react-ssg); `npm audit fix --force` was deliberately NOT run because it would break the build.

## 10. Animation notes
Lenis driven by GSAP's ticker. Data-attribute animations (`data-split, data-reveal, data-stagger, data-clip, data-parallax, data-count, data-timeline, data-magnetic`) live in `src/animations/reveal.js`. Parallax and magnetic hover are desktop-only; all scroll animation is off with reduced motion. 
