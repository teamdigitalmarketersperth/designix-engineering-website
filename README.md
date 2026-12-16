# Designix Engineering website

A static site in plain HTML, CSS and JavaScript. `public/` is the complete, deployable website.

## Structure

| Path | What it is |
|---|---|
| `public/` | The website. Upload this folder as-is to any static host. |
| `public/css/site.css` | All styles (hand-written). |
| `public/js/main.js` | Menu, services preview, Brief to Build stage, FAQ links, enquiry form. |
| `public/js/config.js` | **Form endpoint and contact details. Edit before launch.** |
| `public/js/hero-part.js` + `part-scene.js` | The live 3D hero part (three.js, built by `tools/bundle.mjs`). |
| `tools/content.mjs` | All page copy: services, packages, FAQs, process. Edit copy here. |
| `tools/build.mjs` | Builds every HTML page, plus `sitemap.xml` and `robots.txt`, from the content. |
| `tools/glyphs.mjs` | The eight service line drawings. |
| `tools/sheet.svg` | The illustrative AS 1100 drawing sheet (from Phase 2 Concept A). |

## Commands

```sh
node tools/build.mjs             # rebuild all pages (production: index, follow)
node tools/build.mjs --noindex   # staging build: noindex on every page, robots.txt disallows all
node tools/bundle.mjs            # rebuild the 3D hero (only after editing tools/hero-part.src.js or part-scene.src.js)
python -m http.server 4400 --directory public   # preview at http://127.0.0.1:4400/
```

The build needs Node 22 and no packages. The 3D bundle uses `rolldown` and `three` from `../phase-2/prototypes/node_modules`.

## Before launch

1. **Enquiry delivery.** Set `FORM_ENDPOINT` in `public/js/config.js`. It receives `multipart/form-data` (the fields plus `files`) by POST. Until it is set, the form validates but sends nothing, and tells the visitor to call or email instead.
2. **Email.** `designixengineering@outlook.com` still needs client confirmation for public use (`tools/content.mjs`, `public/js/config.js`).
3. **Domain.** Canonicals, sitemap and structured data use `https://designix.com.au` (`site.origin` in `tools/content.mjs`).
4. **Privacy and Terms.** The pages are short drafts marked "awaiting review". The client must approve or supply the wording.
5. **Logo.** It is the provisional D-mark recreated as SVG.
6. **Hosting.** Serve `404.html` for missing pages, enable Brotli or gzip, and give `/fonts`, `/img` and `/js/vendor` long cache lifetimes.

## Content rules

- Every part, drawing and project is an illustrative example and is labelled as one.
- There are no testimonials, client logos, statistics or certifications.
- The drafting-not-certification boundary appears on the homepage, the About page, every service page and the FAQ.
- `build.mjs` warns if service previews, process steps or FAQ answers drift outside the brief's length guidelines.
