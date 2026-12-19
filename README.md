# Shivam Swami portfolio

Use Node.js 22. Run `npm ci` and `npm run dev`, then open http://localhost:3000. The first build needs network access for the Google fonts. Next.js serves the downloaded fonts locally.

Run `npm run lint`, `npm run typecheck`, and `npm run build` before release. The production export goes into `out/`. For GitHub Pages, select GitHub Actions under Settings > Pages. The workflow deploys on pushes to master or on manual runs.

## Editing the site

- `app/layout.jsx` defines fonts, metadata and the no-script contact fallback.
- `app/page.jsx` renders the client portfolio. `app/portfolio.jsx` handles state, keyboard controls, the mail draft, assistant, terminal and case studies.
- `app/sections.jsx` contains the React sections. `app/globals.css` holds responsive styles and motion preferences.
- `app/experience.js` initializes the Three.js canvases, scroll story, input, audio and transitions on the client. The map and project models initialize as they approach the viewport.
- `app/data.js` holds portfolio content, assistant knowledge, terminal messages, map connections, images and links. The GitHub counts are a static snapshot from the reference.
- `public/Shivam_Swami_Resume.pdf` is the resume used by all download controls.

The contact form opens a prefilled draft in the visitor's mail app. The visitor sends it there. The assistant answers from the local knowledge base. Neither feature requires server credentials.

## Updating project links and images

The original portrait appears in About. Career and education details come from the supplied resume. The Fluid AI demo button opens the company booking page. Nykaa and Disney+ use archived previews because their previous deployments returned 404. Their code buttons open the original repositories. City weather is a new local implementation at /weather/ using Open-Meteo, with its React source available on the page.

Set these optional fields in app/data.js when assets become available. Empty links and images stay hidden.

- PhysioFlow uses links.physioDemo, links.physioSource and pictures.physioHero, pictures.anatomy, pictures.dashboard.
- Calisthenics Athlete OS uses links.athleteDemo, links.athleteSource and pictures.athleteHero, pictures.formCoach, pictures.planner.

Put images under public/media, use a path beginning with /media/ for each src and update its alt text. Project metadata shows focus areas because the resume gives no project years.
