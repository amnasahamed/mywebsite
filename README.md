# Amnas Ahamed — Quiet Founder personal portfolio

Personal portfolio at https://amnasahamed.com/. React + Vite.

## Development

```sh
npm ci
npm run dev
npm run lint
npm run build
```

## Update the public portfolio

`src/content/portfolio.json` is the shared source for the homepage's current work, project gallery, ventures and journey. Edit the relevant record rather than rewriting the interface. Update `updated` when publishing a verified refresh. Keep public links, distinguish live products from experiments, and attribute any organization metrics. Do not include confidential information, customer records, private plans, contact details not already public, credentials or internal operational data.

The existing authenticated GitHub MCP is sufficient for remote editorial updates: read the latest version of this file on main, update the intended fields, create a normal commit (or a review branch and pull request), and verify the build before publishing. No new anonymous or public write endpoint, GitHub token embedded in frontend code, or visitor-side write permission is necessary. Keep GitHub authentication in the MCP client. The site itself reads the statically bundled content.

The Quiet Founder homepage reads from the same portfolio source. Its navigation anchors work on mobile and desktop; scratchpad notes stay in the visitor's browser. Contact continues to use the existing form provider. Existing product subpages and assets are retained.

## Homepage layout

The default is the compact, reading-first Quiet Founder design selected by Amnas. It prioritizes the project index, a short bio, ventures, writing, and the existing contact form. The alternate editorial preview remains available with `?layout=archive`. Both layouts use the same portfolio content and self-hosted, OFL-licensed fonts under `public/editorial/fonts`. No motion framework or external image service is required for the homepage.
