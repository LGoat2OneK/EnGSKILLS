# Contributing

Contributions to the viewer, catalogue structure, and descriptions are welcome.

## Ground rules

- Do not add third-party skill files to this repository. The catalogue describes skills; it does not redistribute them.
- Every new catalogue entry must record its upstream source and license in the pull request.
- Only add content whose license permits redistribution. Content with no detected license, an unavailable source, or unclear provenance is rejected.
- Descriptions must be original summaries. Do not copy upstream text.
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
