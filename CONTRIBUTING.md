# Contributing

Contributions to the viewer, catalogue structure, and descriptions are welcome.

## Ground rules

- Skill files are welcome only when their license permits redistribution and the upstream source is recorded. Every skill folder must contain a `SOURCE.md` and a matching row in `PROVENANCE.md`.
- Do not add content with no detected license, an unavailable source, or unclear provenance.
- When a skill is adapted, mark it `adapted` in `PROVENANCE.md` and keep the upstream copyright notice in `THIRD_PARTY_LICENSES.md`.
- Descriptions in the catalogue must be original summaries. Do not copy upstream text into `skill-shelf/data.js`.
- Keep identifiers lowercase kebab-case and unique.
- No emojis, no tracking, no analytics, no external requests beyond the documented CDNs.

## Local checks

Run the validator before opening a pull request:

```sh
node scripts/validate-data.js
```

Open `skill-shelf/index.html` directly in a browser and confirm the page renders all cards with no console errors.

## Security

Do not commit API keys, tokens, credentials, `.env` files, client data, or private URLs. If a secret is committed accidentally, rotate it and rewrite the history before publishing.
