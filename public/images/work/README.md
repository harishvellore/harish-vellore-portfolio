# Placeholder images

Every project cover image in this folder is a generated placeholder SVG (title + gradient),
so the site renders correctly before you add real screenshots.

To swap in your real work:

1. Export a screenshot or cover image for each case study (recommend 1200×900 or similar 4:3 / 16:9 crop, JPG or PNG).
2. Name it to match the slug used in `lib/projects.ts`, e.g. `my-att.jpg`.
3. Update the `image` field for that project in `lib/projects.ts` to point at the new file.
4. Delete the matching placeholder `.svg` once replaced (optional).
