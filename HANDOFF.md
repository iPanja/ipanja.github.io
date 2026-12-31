# Site handoff

## Start here — winter railway iteration

Open [studies/railway.html](studies/railway.html) directly in a browser. This is Fletcher’s preferred iteration and the place to continue design work. The root homepage and projects page are unchanged. [studies/index.html](studies/index.html) contains three earlier comparison layouts kept for reference. Both study pages have `noindex`, but they will still be accessible by URL if published.

Keep the existing résumé sheet and lead with professional experience. Use concrete examples to show technical range. Fletcher prefers a simple name and title, with the playful visuals confined to the banner and selected projects. Avoid marketing introductions, technology inventories in the home lab description and emulator test scores as headlines.

- `studies/railway.js` draws the career train and station signs. The shared theme switch selects snowy industrial ruins by day and an eclipsed citadel by night. Keep the LO49 marker, pause control and reduced-motion behavior. Update the `stops` array separately when roles change.
- `studies/extras.css` and `studies/extras.js` provide the study styles and interactions. The eight hardware descriptions are in `railway.html`. The snow owl is the only editable tile. The statement about building without AI applies to Fletcher’s Rust emulator and debugger. Link to the [whole project](https://github.com/iPanja/gameboy-rust) and debugger screenshots.
- The home lab connects the self-hosted library to reading Spanish on a Kindle, making Anki cards and backing up decks with Borg. LE Tryouts follows it, with five older projects in a collapsed list.
- The professional YAML remediation tool is private to Capital One. The local `goyaml-modifier` repository is a separate project.

Above 600px with a mouse, the bars inside the résumé sheet’s left padding jump to the top and the four résumé sections. Hover or focus a bar to reveal its label. On phones and touch screens, the shortcuts sit at the top of the sheet and scroll away with it. The railway animation is independent. Hover or focus the banner controls to reveal Stations (always visible on touch devices). Selecting a stop pauses the train at its sign. Play resumes from that point. Keep the anchors in `studies/railway.html` aligned with the section IDs.

The Railway study uses spacing between roles and fine rules beside section headings. Keep each featured project readable with its details closed. The three small illustrations are local SVGs in `studies/`. The emulator hardware and owl editor share one disclosure, and the home lab setup has its own. The study’s experience and skills copy is condensed independently of the root résumé.

### Verification and eventual rollout

No build or package installation is required. Check desktop and narrow mobile widths, including 320px. Toggle the theme, reload to verify persistence, pause and resume the train, and check that reduced motion starts paused. Try each hardware button, flip a bit, edit a pixel and reset the owl. Expand the project archive and check mobile navigation and horizontal overflow.

If promoting this study to the homepage, update its relative CSS, JavaScript, résumé and Home links, remove the study’s `noindex` directive and check the Projects destination. The study links to an inline section while the root site uses `projects.html`. Reconcile any intervening résumé edits before replacing the root page.

## Root site structure

This repository is a lightweight static personal website for Fletcher Henneman. It has no build system or JavaScript framework.

- `index.html` is the resume-style home page.
- `projects.html` lists featured projects.
- `css/main.css` contains shared responsive styling, including light and dark palettes.
- `js/script.js` controls the mobile navigation and remembers the theme choice in `localStorage`.
- `Resume.pdf` is a separate resume document; its content can drift from the HTML pages.

## Design direction

The design uses a quiet resume-sheet layout with a light page background, white content surface, navy text, and blue accents based on the supplied `si.mil` palette. Dark mode uses the near-black palette and is available from a split light/dark pill switch. Roboto is hosted locally. The pages do not use an icon library or icon CDN: navigation uses a Unicode menu glyph, and project metadata and GitHub links use plain text.

## Navigation behavior

The desktop navigation shows the site name, Home, Projects, Contact, and the theme switch in one row. At widths up to 600px it collapses to the site name and menu button. Opening the button reveals Home, Projects, Contact, and the split light/dark theme switch. The button updates its accessible label and expanded state as it opens or closes. The current page is marked with a thin blue underline. Keep the expanded-menu `display: block` rule in sync with the collapsed rule that hides links after the brand.

The nav toggle is `responsiveNav()` in `js/script.js`; its `responsive` class controls the expanded mobile layout. Theme preference is stored under the `theme` localStorage key and applied to the root element's `data-theme` attribute.

## Content maintenance

Resume and project content is maintained directly in HTML and is duplicated in places. The primary Experience and Education entries on the home page reflect `/home/fletcher/Documents/Resumes/FH_USA_Resume.tex`. The Skills section extends that resume with additional frameworks and confirmed Linux, Docker networking, DevContainer, and homelab experience. Earlier Cerberus Capital Management and MT Soccer Club experience is kept in a native collapsed disclosure below the current resume entries. The old Achievements section was removed; only add recognition again if it becomes current and relevant. Project entries are repeated between the home and projects pages, so keep those copies aligned when editing them.

The repository's `Resume.pdf` has been replaced with `/home/fletcher/Documents/Resumes/FH_USA_Resume.pdf`. The PDF's header still uses old comcast email, while the website uses `contact@lo49.dev`.

## Project image sizing and caching

Project thumbnails render at 76 × 76 px in `css/main.css`. The six referenced images larger than 152 × 152 have been downscaled in place with ImageMagick, preserving their formats; `Soccerball.png` remains 64 × 64 because it is already smaller than the 2× display target. The seven distinct project thumbnails now total about 41 KB, down from about 962 KB. If replacing an image, keep the 152 × 152 target for retina clarity and rerun `convert`; avoid upscaling smaller source images.

GitHub Pages does not expose a repository setting for custom `Cache-Control` headers. A Cloudflare Cache Rule can set Edge TTL and Browser TTL for `/images/` if `lo49.dev` is proxied through Cloudflare. DNS proxy status has not been checked. Prefer versioned filenames when setting long browser TTLs so visitors can get updated images after replacements.

## Suggested follow-up

- **Align contact details if desired.** The updated PDF has old comcast email; the website uses `contact@lo49.dev`.
- **Check image caching at Cloudflare.** Confirm whether `lo49.dev` uses the Cloudflare proxy, then consider an image-only Cache Rule and verify the response headers before setting a long browser TTL.

Prefer concise role and accomplishment descriptions over a company-logo strip. Logos use space without explaining Fletcher's contribution, while the text treatment fits the lightweight resume layout.
