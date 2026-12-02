# Aneesh Pajimannu · Portfolio

A static portfolio site built with [Astro](https://astro.build). Everything you see on the page comes from the `content/` folder, so updating the site never means touching code.

## How to update

**Easiest: the editor.** Go to [app.pagescms.org](https://app.pagescms.org), sign in with GitHub, and open this repository. You get three areas:

- **Site details**: your name, the facts under it, portrait, and contact links.
- **Sections**: one per block on the page (About Me, Projects, Certifications, Hobbies, Frames).
- **Entries**: the items inside sections (a project, a certification, a hobby, a photo).

Saving commits to GitHub and the live site rebuilds within about a minute.

**Or edit files directly** on GitHub or on your computer:

| To do this | Do this |
|---|---|
| Add a project / certification / hobby | Add a `.md` file in `content/entries/` with `section: projects` (or `certifications`, `hobbies`) |
| Add a photo | Put the image in `public/photos/`, then add an entry with `section: frames` and `image: /photos/your-file.jpg` |
| Add a new section | Add a `.md` file in `content/sections/`. Its file name is the section id that entries point to. Pick a `layout`: `text`, `list`, `cards`, or `gallery` |
| Update your résumé | In Pages CMS: Sections > About Me > Résumé file, upload the new PDF, Save. Or replace the file in `public/files/` and update `button_link` in `content/sections/about.md` |
| Reorder sections | Change `order` in each section file (lower comes first) |
| Hide something without deleting it | Set `hidden: true` |

## Project pages

Any entry with `page: true` gets its own page at `/work/<file-name>/`, and its row in Projects becomes clickable. On that page:

- `status`, `concepts`, `demo`, `repo`, `cloud`, and `cover` fill the header and the sidebar.
- The text below the `---` is the write-up. Use `## Headings`, images (`![caption](/photos/x.png)`), and diagrams written as text:

  ````md
  ```mermaid
  flowchart LR
    User --> API --> Model --> Dashboard
  ```
  ````

When a project is rebuilt on the cloud, change `status` (e.g. "Live on AWS") and add the `cloud` link.

## Run locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```
