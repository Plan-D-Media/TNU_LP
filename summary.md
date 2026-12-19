# The Neotia University (TNU) Admissions Landing Page — Project Context

## Overview & Constraints
- **Stack:** Pure static HTML5, CSS3, and vanilla ES6+ JavaScript ([index.html](index.html), [brochures.html](brochures.html), [thank-you.html](thank-you.html), [style.css](style.css), [script.js](script.js)) — no build step and no frameworks.
- **Third-party code (added Dec 2026):** Google tag (`AW-389754102`) and Meta Pixel (`971220255584916`) on every page; the university's Meritto / NoPaperForms admission widget on [index.html](index.html) only. We still run no backend of our own — leads go to the university's Meritto CRM, which owns the form fields, validation and submission.
- **Hosting Configs:** Static security headers configured for Vercel ([vercel.json](vercel.json)) and Netlify/Cloudflare Pages ([_headers](_headers)).
- **Live Deployment:** [https://tnu-website.vercel.app/](https://tnu-website.vercel.app/) | [Brochures Page](https://tnu-website.vercel.app/brochures.html)

## File Structure
- [index.html](index.html) (1,779 lines): Main TNU Admissions 2027–28 landing page across 9 `<section>` blocks + header, footer, sticky action bar, and brochure modal.
- [brochures.html](brochures.html) (166 lines): Dedicated brochure library page rendering 15 downloadable PDF brochures from [assets/brochure/](assets/brochure/) with category filters and keyword search.
- [style.css](style.css) (4,784 lines): Complete responsive styling, design tokens, animations, WCAG AA contrast fixes, and tablet/mobile breakpoints.
- [script.js](script.js) (1,308 lines): All UI data, the Programme Finder cascade and keyword search, auto-sliding carousels, FAQ accordion, and the brochures grid renderer. The lead-form code was removed when the Meritto widget replaced our form.
- [thank-you.html](thank-you.html) (350 lines): Post-submission page carrying the Google Ads conversion event (`AW-389754102/fQrCCKvNkcwdEPbZ7LkB`). Reached only once the university sets the widget's redirect to `https://apply.tnu.in/thank-you.html` inside Meritto — nothing on our side navigates here.
- [logo/](logo/): [logo.svg](logo/logo.svg), [UGC_India_Logo.svg](logo/UGC_India_Logo.svg), [tnu-mark.png](logo/tnu-mark.png) (cropped red/black brand mark used as favicon + apple-touch-icon), and [logo/Recruiters_logo/](logo/Recruiters_logo/) (`22` SVG logos).
- [assets/](assets/):
  - [Section.svg](assets/Section.svg) (`1920×628` desktop hero banner), [Placement hero.svg](assets/Placement%20hero.svg) (`390×261` mobile/tablet `<= 1024px` hero banner), [TNU Engineering Students in Modern Lab 1.svg](assets/TNU%20Engineering%20Students%20in%20Modern%20Lab%201.svg) (`1158×652`).
  - [assets/accreditations/](assets/accreditations/) (recognition logo images + [campus-watermark.png](assets/accreditations/campus-watermark.png)).
  - [assets/Videos/tnu-campus-aerial-view.mp4](assets/Videos/tnu-campus-aerial-view.mp4) (`<video>` below Programme Finder).
  - [assets/Practical learning and Research Facilities/](assets/Practical%20learning%20and%20Research%20Facilities/) (6 lab photos: [Computer_lab.jpg](assets/Practical%20learning%20and%20Research%20Facilities/Computer_lab.jpg), [Marine.JPG](assets/Practical%20learning%20and%20Research%20Facilities/Marine.JPG), [Nautical_ScienceJPG.JPG](assets/Practical%20learning%20and%20Research%20Facilities/Nautical_ScienceJPG.JPG), [Agriculture_lab.jpg.jpeg](assets/Practical%20learning%20and%20Research%20Facilities/Agriculture_lab.jpg.jpeg), [Fisheries.jpg](assets/Practical%20learning%20and%20Research%20Facilities/Fisheries.jpg), [Chenmistry_lab.JPG.jpeg](assets/Practical%20learning%20and%20Research%20Facilities/Chenmistry_lab.JPG.jpeg), plus [ResearchFacilitiesSection.svg](assets/Practical%20learning%20and%20Research%20Facilities/ResearchFacilitiesSection.svg)).
  - [assets/brochure/](assets/brochure/) (15 official TNU PDF brochures).

## Page Sections & Interactive Behavior ([index.html](index.html) + [script.js](script.js))
1. **Top Utility Bar & Header (`<header id="top">`):** Phone (`+91 70444 66900`), email ([admission@tnu.in](mailto:admission@tnu.in)), TNU logo, `UGC Approved` badge, `23+ Years of Campus Age`, and helpline links (`704444 6888` / `704444 6999`). Consistent header markup shared with [brochures.html](brochures.html).
2. **Hero & Meritto Admission Widget (`#admissionsFormSection`):**
   - Responsive `<picture>` banner swaps [assets/Section.svg](assets/Section.svg) (`> 1024px`) and [assets/Placement hero.svg](assets/Placement%20hero.svg) (`<= 1024px`).
   - The card keeps our heading (`TNU ADMISSIONS 2027–28` / `Begin your TNU application`); below it sits the university's container `<div class="npf_wgts" data-height="400px" data-w="…">`, with the loader (`vemwgts.js`) just before `</body>`. Do not change `data-w`, the script URL or the loader.
   - The loader injects a sandboxed `<iframe>` pointing at `…nopaperforms.com/register?…`. Meritto owns the fields, validation and submission, so there is nothing here to pre-fill, focus or validate, and the loader exposes no success event to our page.
   - The widget renders only on the registered domain (`apply.tnu.in`); anywhere else the iframe returns `403 Forbidden`. That is expected on localhost and on Vercel previews.
   - `.hero-form-card` is `align-self: flex-start`: the 400px widget makes the card ~75px taller than the old form, and centred its bottom edge landed on the alumni strip's badge row at 1920.
3. **Accreditation & Approvals (`#accreditation`):** Red section with 15 recognition cards inside an infinite CSS marquee (`#accreditationTrack`, cloned once via `cloneMarqueeTrack`), showing ~2 compact cards side-by-side on mobile (`<= 640px`).
4. **University Key Metrics (`#metrics`):** Dark `#292929` band titled `UNIVERSITY STATISTICS` (`#fcd34d`), featuring 6 metrics with `IntersectionObserver` count-up animations (`5000+`, `80+`, `280+`, `4000+`, `134+`, `50+ Acres`).
5. **Placements / Recruiters (`#placements`, `LIFE AFTER TNU`):** `#eaedf2` band contrasting cleanly against the white section below, displaying 22 recruiter SVGs inside an elevated white marquee (`#recruitersTrack`, 2 logos visible side-by-side on mobile).
6. **Why Choose TNU (`#why-tnu`):** Crisp white section separated by `border-top` from `#placements`; desktop places photo on right with gradient fade, while `<= 960px` stacks **Header → Rounded Lab Photo → Feature Items** (left-aligned horizontal icon+text rows on `<= 640px`).
7. **Programme Finder & Campus Video (`#programmeFinderSection`):**
   - Two tabs (`#tabFindCourse` 3-step `DISCIPLINE → PROGRAMME → STREAM` cascade; `#tabSearchCourse` live keyword search across all streams).
   - `#finderResultCard` `Apply Now` scrolls smoothly to `#admissionsFormSection`. Pre-fill was removed with our form — nothing can be written into the Meritto iframe.
   - Below the finder sits `.campus-aerial-showcase` overlapping the dark-to-white seam with `<video>` ([assets/Videos/tnu-campus-aerial-view.mp4](assets/Videos/tnu-campus-aerial-view.mp4), `autoplay muted loop playsinline controls`).
8. **Testimonials Carousel (`#studentsSpeakSection`, `STORIES FROM TNU`):**
   - Built dynamically from `TESTIMONIALS_DATA` (9 student/alumni stories) via shared `createStepSlider()` (`holdMs: 3000`, `slideMs: 650`, 3 cards desktop / 2 tablet `<= 1024px` / 1 mobile `<= 640px`). Auto-slides with seamless cloning, touch swipe, and interactive dots (`::after` expanded hit area). Prev/next buttons were intentionally removed.
9. **Practical Learning & Research Facilities (`#researchFacilitiesSection`):**
   - Built dynamically from `RESEARCH_LABS_DATA` (6 labs: Computer Science & Engineering, Marine Engineering, Nautical Science, Agriculture, Fishery Science, Chemistry) via `createStepSlider()` (`holdMs: 3500`), paired with pill tabs (`#labsTabs`) and indicator dots (`#labsDots`). Stacks image-on-top / red-card-below on `<= 900px`.
10. **FAQ Accordion (`#faqSection`, `Your Questions, Answered`):** 8 expandable FAQ items (`#faqAccordion`) with single-open toggle and `aria-expanded` sync.
11. **Footer (`#footer`):** Two-column desktop layout (`GET IN TOUCH` with `Campus`, `Head Office`, `Contact Us`, and `IMPORTANT LINKS` pointing strictly to on-page sections; `Admissions 2027–28` and `Apply Now` both target `#admissionsFormSection`, i.e. the widget card). `QUICK LINKS` and the `Course Brochures` modal trigger were removed.
12. **Sticky Quick Actions (`#stickyActions`):**
    - A single `Apply Now` tab (`#stickyApplyBtn`) scrolls to `#admissionsFormSection`. It only scrolls — it cannot focus a field inside the Meritto iframe.
    - Vertical right-edge tab on desktop (`>= 1025px`, with `padding-right` gutter clearance at `1025px–1760px`), switching to a full-width bottom sticky bar on `<= 1024px`.
    - `Download Brochure`, `#brochureModal` and `#brochureForm` were removed; [brochures.html](brochures.html) is still reachable directly.

## Security, Responsiveness & Accessibility Highlights
- **XSS / DOM Safety:** Zero `.innerHTML`, `.outerHTML`, `document.write`, `insertAdjacentHTML`, or `eval()` calls in [script.js](script.js) (uses `.replaceChildren()`, `.textContent`, and `document.createElementNS`). No PII is stored in `sessionStorage`/`localStorage`.
- **Headers & Metadata:** CSP (`default-src 'self'`, Google Fonts allowlisted, `media-src 'self'`, `object-src 'none'`) — extended for the tracking tags and, on [index.html](index.html), for the widget host `https://jnq9ro19dw.in1.widgets.nopaperforms.com` in `script-src` (the loader) and `frame-src` (the iframe), kept in step across the meta tags, [_headers](_headers) and [vercel.json](vercel.json), `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Strict-Transport-Security`, plus favicon ([tnu-mark.png](logo/tnu-mark.png)), `<meta name="description">`, `theme-color`, Open Graph (`og:image` pointing to [Fisheries.jpg](assets/Practical%20learning%20and%20Research%20Facilities/Fisheries.jpg)), and Twitter Card tags in both [index.html](index.html) and [brochures.html](brochures.html).
- **Accessibility & Contrast:** `:root` `--color-primary` darkened to `#c92a2a` (`5.46:1` with white), accessible muted grays (`>= 4.85:1`), `.skip-link` to `#mainContent`, global `:focus-visible` outlines (`#1d4ed8` light / `#fcd34d` dark), `>= 16px` mobile inputs (`<= 1024px`), `>= 44px` mobile touch targets, `56ch–68ch` paragraph measures, and explicit `width`/`height` + below-the-fold `loading="lazy"` across all images.

## Quick Links
- **Live Site:** [https://tnu-website.vercel.app/](https://tnu-website.vercel.app/)
- **Live Brochures Page:** [https://tnu-website.vercel.app/brochures.html](https://tnu-website.vercel.app/brochures.html)
- **Workspace Files:** [index.html](index.html) · [brochures.html](brochures.html) · [thank-you.html](thank-you.html) · [style.css](style.css) · [script.js](script.js) · [_headers](_headers) · [vercel.json](vercel.json)
- **TNU Social & WhatsApp Links (from footer):** [WhatsApp](https://wa.me/917605016970) · [Facebook](https://www.facebook.com/neotiauniversity) · [Instagram](https://www.instagram.com/theneotiauniversity/) · [LinkedIn](https://www.linkedin.com/company/the-neotia-university/posts/?feedView=all) · [X](https://x.com/TnuEdu) · [YouTube](https://www.youtube.com/c/TheNeotiaUniversity)
