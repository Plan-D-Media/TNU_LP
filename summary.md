# The Neotia University (TNU) Admissions Landing Page — Project Context

## Overview & Constraints
- **Stack:** Pure static HTML5, CSS3, and vanilla ES6+ JavaScript ([index.html](index.html), [brochures.html](brochures.html), [style.css](style.css), [script.js](script.js)) — no build step, no frameworks, and **intentionally no backend or third-party JS/analytics/CAPTCHA dependencies** (leads are validated client-side only; nothing is transmitted externally).
- **Hosting Configs:** Static security headers configured for Vercel ([vercel.json](vercel.json)) and Netlify/Cloudflare Pages ([_headers](_headers)).
- **Live Deployment:** [https://tnu-website.vercel.app/](https://tnu-website.vercel.app/) | [Brochures Page](https://tnu-website.vercel.app/brochures.html)

## File Structure
- [index.html](index.html) (1,339 lines): Main TNU Admissions 2027–28 landing page across 9 `<section>` blocks + header, footer, sticky action bar, and brochure modal.
- [brochures.html](brochures.html) (141 lines): Dedicated brochure library page rendering 15 downloadable PDF brochures from [assets/brochure/](assets/brochure/) with category filters and keyword search.
- [style.css](style.css) (3,778 lines): Complete responsive styling, design tokens, animations, WCAG AA contrast fixes, and tablet/mobile breakpoints.
- [script.js](script.js) (1,566 lines): All UI data, form validation, cascade auto-fill, auto-sliding carousels, FAQ accordion, modal focus-trap, and brochures grid renderer.
- [logo/](logo/): [logo.svg](logo/logo.svg), [UGC_India_Logo.svg](logo/UGC_India_Logo.svg), [tnu-mark.png](logo/tnu-mark.png) (cropped red/black brand mark used as favicon + apple-touch-icon), and [logo/Recruiters_logo/](logo/Recruiters_logo/) (`22` SVG logos).
- [assets/](assets/):
  - [Section.svg](assets/Section.svg) (`1920×628` desktop hero banner), [Placement hero.svg](assets/Placement%20hero.svg) (`390×261` mobile/tablet `<= 1024px` hero banner), [TNU Engineering Students in Modern Lab 1.svg](assets/TNU%20Engineering%20Students%20in%20Modern%20Lab%201.svg) (`1158×652`).
  - [assets/accreditations/](assets/accreditations/) (recognition logo images + [campus-watermark.png](assets/accreditations/campus-watermark.png)).
  - [assets/Videos/tnu-campus-aerial-view.mp4](assets/Videos/tnu-campus-aerial-view.mp4) (`<video>` below Programme Finder).
  - [assets/Practical learning and Research Facilities/](assets/Practical%20learning%20and%20Research%20Facilities/) (6 lab photos: [Computer_lab.jpg](assets/Practical%20learning%20and%20Research%20Facilities/Computer_lab.jpg), [Marine.JPG](assets/Practical%20learning%20and%20Research%20Facilities/Marine.JPG), [Nautical_ScienceJPG.JPG](assets/Practical%20learning%20and%20Research%20Facilities/Nautical_ScienceJPG.JPG), [Agriculture_lab.jpg.jpeg](assets/Practical%20learning%20and%20Research%20Facilities/Agriculture_lab.jpg.jpeg), [Fisheries.jpg](assets/Practical%20learning%20and%20Research%20Facilities/Fisheries.jpg), [Chenmistry_lab.JPG.jpeg](assets/Practical%20learning%20and%20Research%20Facilities/Chenmistry_lab.JPG.jpeg), plus [ResearchFacilitiesSection.svg](assets/Practical%20learning%20and%20Research%20Facilities/ResearchFacilitiesSection.svg)).
  - [assets/brochure/](assets/brochure/) (15 official TNU PDF brochures).

## Page Sections & Interactive Behavior ([index.html](index.html) + [script.js](script.js))
1. **Top Utility Bar & Header (`<header id="top">`):** Phone (`+91 70444 66900`), email ([admission@tnu.in](mailto:admission@tnu.in)), TNU logo, `UGC Approved` badge, `23+ Years of Campus Age`, and helpline links (`704444 6888` / `704444 6999`). Consistent header markup shared with [brochures.html](brochures.html).
2. **Hero & Admissions Lead Form (`#admissionsFormSection`, `#admissionForm`):**
   - Responsive `<picture>` banner swaps [assets/Section.svg](assets/Section.svg) (`> 1024px`) and [assets/Placement hero.svg](assets/Placement%20hero.svg) (`<= 1024px`).
   - 12 TNU disciplines -> Programme -> Stream cascading dropdowns powered by `ACADEMIC_DATA` ([script.js](script.js#L2-L165)).
   - Validates name (`2–100` chars), email (`<= 150` chars), 10-digit numeric phone mask, required selects, unchecked-by-default explicit consent checkbox (`#admissionConsent`), `.sr-only` honeypot (`#admissionWebsite`), and 2000ms double-submit cooldown.
3. **Accreditation & Approvals (`#accreditation`):** Red section with 15 recognition cards inside an infinite CSS marquee (`#accreditationTrack`, cloned once via `cloneMarqueeTrack`), showing ~2 compact cards side-by-side on mobile (`<= 640px`).
4. **University Key Metrics (`#metrics`):** Dark `#292929` band titled `UNIVERSITY STATISTICS` (`#fcd34d`), featuring 6 metrics with `IntersectionObserver` count-up animations (`5000+`, `80+`, `280+`, `4000+`, `134+`, `50+ Acres`).
5. **Placements / Recruiters (`#placements`, `LIFE AFTER TNU`):** `#eaedf2` band contrasting cleanly against the white section below, displaying 22 recruiter SVGs inside an elevated white marquee (`#recruitersTrack`, 2 logos visible side-by-side on mobile).
6. **Why Choose TNU (`#why-tnu`):** Crisp white section separated by `border-top` from `#placements`; desktop places photo on right with gradient fade, while `<= 960px` stacks **Header → Rounded Lab Photo → Feature Items** (left-aligned horizontal icon+text rows on `<= 640px`).
7. **Programme Finder & Campus Video (`#programmeFinderSection`):**
   - Two tabs (`#tabFindCourse` 3-step `DISCIPLINE → PROGRAMME → STREAM` cascade; `#tabSearchCourse` live keyword search across all streams).
   - `applyAcademicSelectionToForm()` / `syncAdmissionFormFromFinder()` pre-fills `#admissionForm` above and `#finderResultCard` `Apply Now` scrolls smoothly to `#admissionsFormSection`.
   - Below the finder sits `.campus-aerial-showcase` overlapping the dark-to-white seam with `<video>` ([assets/Videos/tnu-campus-aerial-view.mp4](assets/Videos/tnu-campus-aerial-view.mp4), `autoplay muted loop playsinline controls`).
8. **Testimonials Carousel (`#studentsSpeakSection`, `STORIES FROM TNU`):**
   - Built dynamically from `TESTIMONIALS_DATA` (9 student/alumni stories) via shared `createStepSlider()` (`holdMs: 3000`, `slideMs: 650`, 3 cards desktop / 2 tablet `<= 1024px` / 1 mobile `<= 640px`). Auto-slides with seamless cloning, touch swipe, and interactive dots (`::after` expanded hit area). Prev/next buttons were intentionally removed.
9. **Practical Learning & Research Facilities (`#researchFacilitiesSection`):**
   - Built dynamically from `RESEARCH_LABS_DATA` (6 labs: Computer Science & Engineering, Marine Engineering, Nautical Science, Agriculture, Fishery Science, Chemistry) via `createStepSlider()` (`holdMs: 3500`), paired with pill tabs (`#labsTabs`) and indicator dots (`#labsDots`). Stacks image-on-top / red-card-below on `<= 900px`.
10. **FAQ Accordion (`#faqSection`, `Your Questions, Answered`):** 8 expandable FAQ items (`#faqAccordion`) with single-open toggle and `aria-expanded` sync.
11. **Footer (`#footer`):** Two-column desktop layout (`GET IN TOUCH` with `Campus`, `Head Office`, `Contact Us`, and `IMPORTANT LINKS` pointing strictly to on-page sections + `#brochureModal` trigger on `Course Brochures`). `QUICK LINKS` was intentionally removed.
12. **Sticky Quick Actions & Brochure Flow (`#stickyActions`, `#brochureModal`):**
    - `Download Brochure` (`#stickyBrochureBtn` + footer `[data-open-brochure-modal="true"]`) opens `#brochureModal`; `Apply Now` (`#stickyApplyBtn`) scrolls to `#admissionsFormSection`.
    - Vertical right-edge tabs on desktop (`>= 1025px`, with `padding-right` gutter clearance at `1025px–1760px`), switching to a full-width bottom sticky bar on `<= 1024px`.
    - Submitting `#brochureForm` validates fields + honeypot (`#brochureWebsite`) + 2000ms cooldown and redirects **in the same tab** (`window.location.href = "brochures.html"` — intentionally no `window.open` / no new tab).

## Security, Responsiveness & Accessibility Highlights
- **XSS / DOM Safety:** Zero `.innerHTML`, `.outerHTML`, `document.write`, `insertAdjacentHTML`, or `eval()` calls in [script.js](script.js) (uses `.replaceChildren()`, `.textContent`, and `document.createElementNS`). No PII is stored in `sessionStorage`/`localStorage`.
- **Headers & Metadata:** CSP (`default-src 'self'`, Google Fonts allowlisted, `media-src 'self'`, `object-src 'none'`), `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Strict-Transport-Security`, plus favicon ([tnu-mark.png](logo/tnu-mark.png)), `<meta name="description">`, `theme-color`, Open Graph (`og:image` pointing to [Fisheries.jpg](assets/Practical%20learning%20and%20Research%20Facilities/Fisheries.jpg)), and Twitter Card tags in both [index.html](index.html) and [brochures.html](brochures.html).
- **Accessibility & Contrast:** `:root` `--color-primary` darkened to `#c92a2a` (`5.46:1` with white), accessible muted grays (`>= 4.85:1`), `.skip-link` to `#mainContent`, global `:focus-visible` outlines (`#1d4ed8` light / `#fcd34d` dark), `Tab` focus trap & focus restoration inside `#brochureModal`, `>= 16px` mobile inputs (`<= 1024px`), `>= 44px` mobile touch targets, `56ch–68ch` paragraph measures, and explicit `width`/`height` + below-the-fold `loading="lazy"` across all images.

## Quick Links
- **Live Site:** [https://tnu-website.vercel.app/](https://tnu-website.vercel.app/)
- **Live Brochures Page:** [https://tnu-website.vercel.app/brochures.html](https://tnu-website.vercel.app/brochures.html)
- **Workspace Files:** [index.html](index.html) · [brochures.html](brochures.html) · [style.css](style.css) · [script.js](script.js) · [_headers](_headers) · [vercel.json](vercel.json)
- **TNU Social & WhatsApp Links (from footer):** [WhatsApp](https://wa.me/917605016970) · [Facebook](https://www.facebook.com/neotiauniversity) · [Instagram](https://www.instagram.com/theneotiauniversity/) · [LinkedIn](https://www.linkedin.com/company/the-neotia-university/posts/?feedView=all) · [X](https://x.com/TnuEdu) · [YouTube](https://www.youtube.com/c/TheNeotiaUniversity)
