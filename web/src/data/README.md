# Content data

`towns.json` feeds the `/property-maintenance-<slug>/` pages and `posts.json` feeds the guides under `/blog/`.
Edit the JSON, run `npm run build`, and the new page appears (a new town also appears on the Areas hub and in the sitemap).

Rules for town entries (this keeps the pages out of "doorway page" territory):

- `housing`, `issues`, `landlord` and `q`/`a` must say something specific and TRUE about that place.
- Never claim a local office, local team, local reviews or a local address we don't have.
- Avoid facts that change often (exact licensing scheme dates, prices, statistics).
- Use typographic apostrophes (’) in visible text, as the rest of the site does.

A guide's `body` is HTML we write ourselves; it is rendered as-is, so never paste in untrusted markup.
