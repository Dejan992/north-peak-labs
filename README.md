# North Peak Labs

[North Peak Labs](https://northpeaklabs.studio/) shows how an AI assistant could compare an installed package with a security advisory and bring the evidence to a human reviewer. The demo uses fictional data and runs entirely in the browser.

## Deploy

GitHub Pages serves this repository with **no build step**.

- Source: branch `main`, folder `/` (repository root)
- Custom domain: `northpeaklabs.studio`, from the `CNAME` file. HTTPS is enforced in the Pages settings.
- `.nojekyll` is present so Pages does not run Jekyll or ignore files that start with an underscore.
- Do not add a bundler or a `package.json` build unless the Pages source is changed to a GitHub Action that publishes the built files. A build that only exists locally will not run on the current host.

Pushing to `main` publishes the site. Pull requests do not.

### Local preview

From the repository root:

```bash
python3 -m http.server 8765
```

Open `http://127.0.0.1:8765/`. Fonts, the mark, and the favicon are same-origin files. The page does not call a third party.

## Production domain

The production domain is **https://northpeaklabs.studio/**. It is already set in `CNAME`, the canonical URL, Open Graph and Twitter tags, `sitemap.xml`, `robots.txt`, and the JSON-LD. Change those together if the domain ever moves.

The Google Search Console verification meta tag on the home page stays as it is.

## Contact

“Join the pilot”, “Discuss a pilot” and the footer email link open a message to `hello@northpeaklabs.studio` in the visitor’s email app.

## What is on the site

- `index.html` — interactive advisory demo. The home page uses `home.css` and `home.js` for the layout, demo and mountain graphic.
- `consulting/index.html` — public-sector cloud and AI advisory services, styled with `home.css` and `consulting/consulting.css`.
- `self-hosting-llms-kubernetes/index.html` — decision checklist for a per-token LLM API versus self-hosting on Kubernetes. Linked from the home page footer as “Writing”.
- `404.html` — branded not-found page, `noindex`.
- `assets/` — portrait from the previous home page, kept in the repository and not linked.
- `fonts/` — self-hosted Newsreader and Inter (SIL Open Font License). License texts are in that folder.
- `mark.png`, `favicon.ico`, `favicon-32.png`, `apple-touch-icon.png` — North Peak mark.
- `og-image.png` — social preview, 1200×630.
- `robots.txt`, `sitemap.xml`, `llms.txt`.

The home page uses a dark theme. The Writing page still uses `styles.css` and stores the visitor’s theme choice in `localStorage` under `npl-theme`.
