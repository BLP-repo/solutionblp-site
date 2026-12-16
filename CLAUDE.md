# solutionblp.com (BLP Solutions / Solutions BLP)

BLP's public website. Plain static HTML, CSS and JS, no framework, no npm install.

## Going live

Push to `main` and it is live on solutionblp.com about a minute later (GitHub Pages through the "Publish site" workflow in `.github/workflows/pages.yml`, repo `BLP-repo/solutionblp-site`). The main address is `www.solutionblp.com`; `solutionblp.com` redirects to it. That's set in the repo's Settings → Pages, which is what counts with this workflow (the `CNAME` file just matches it). The workflow publishes only `index.html`, `CNAME`, `css/`, `js/`, `img/`, `en/` and `fr/`: a new top-level folder or page must be added to its copy line. There is no staging site: check locally first.

## Changing the site

- **All the words, both languages, live in `build.mjs`** (the `T.en` and `T.fr` objects), along with the page layout.
- After any change to `build.mjs`, run `node build.mjs`. It rewrites `en/index.html` and `fr/index.html`. Never edit those two files by hand; the next build overwrites them.
- Commit `build.mjs` and the rebuilt `en/` and `fr/` pages together.
- Look and motion: `css/site.css` and `js/site.js` (edit directly, no build step).
- Preview: `python3 -m http.server 8765`, then open http://localhost:8765/en/ and /fr/.
- `COPY.md` is the copy sheet Kurtis writes on (every line of text with its French). When he changes it, carry the changes into `build.mjs`. If the two disagree, ask which one is right.

## How it works

- `/` sends visitors to `/en/`. French business cards and QR codes should point at `solutionblp.com/fr/`.
- The look is the day sky (`body.day`). `?sky=night` on the URL still shows the old night version, for comparing only.
- Contact form: sends to the BLP Client Hub first (`https://hub.solutionblp.com/api/lead`, a new lead in the hub). If the hub does not answer, it falls back to FormSubmit email (to agenceblp1 with a copy to info@bottomline.marketing). Code at the bottom of `js/site.js`; form fields in `build.mjs`.
- Case study cards ("Our work"): PM Boss, SOS Maison Ops Center, Presto Polish. PM Boss and Presto Polish still show "Screenshot coming soon": add the image to `img/` and set `img:` on that case in both languages.
- Sky photos: Unsplash (free for commercial use), credits at the top of `css/site.css`.

## Rules

- This repo is public. Never put passwords, tokens, client data or prices in it.
- Writing style: plain full sentences, little copy, no clipped two-word slogans.
- Both Emrique and Kurtis work here: `git pull` before you start, and push when you are done.
