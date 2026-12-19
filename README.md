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

## Content checklist

Edit `app/data.js`. Repeated placeholder text may need distinct values for different projects.

- [ ] In About and the terminal messages, replace [START] for Fluid AI and [END] for freelance work. Fill in both education years, [YOUR DEGREE] and [YOUR COLLEGE].
- [ ] Replace [YOUR ROLE] and [YEAR] separately for PhysioFlow and Calisthenics Athlete OS.
- [ ] Write Challenges & learnings for each featured project. Keep confidential Fluid AI details out of the FluidGPT notes.
- [ ] Put images under `public/`, set the seven `pictures` paths beginning with / and update alt text. The slots are portrait, physioHero, anatomy, dashboard, athleteHero, formCoach and planner.
- [ ] Replace profile links for GitHub, LinkedIn, Instagram and X / Twitter.
- [ ] Add demo and source URLs for PhysioFlow and Athlete OS. Add demo and case study URLs for FluidGPT.
- [ ] Add demo and code URLs for Nykaa clone, Hypergro video player, City weather forecast, Agriculture Farm, Disney+ clone and Destin clone.

The 22 URL fields in `links` feed 28 placements. Each placeholder remains # until a destination is provided.
