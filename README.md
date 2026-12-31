# Antiparty site

- `/` is the link page
- `/dev` shows projects and live usage
- `/dev/blog` lists posts

## Changing things

- **Links, buttons, project list, saved numbers:** `src/data/site.ts`
- **Profile picture:** `public/avatar.png`
- **New post:** copy `src/content/posts/example-post.md`, rename it and remove the `draft` line.
- **Colours:** the top of `src/styles/global.css`.

## Running it

    npm install
    npm run dev      # local preview
    npm run build    # finished site in dist/

Pushing to `master` publishes to GitHub Pages, and it republishes daily to refresh the SpawnTracker count. When you have a domain, set `site` in `astro.config.mjs`.
