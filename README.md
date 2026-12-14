<div align="center">

<img src="public/og-image.jpg" alt="Venus RSS" width="720" />

# Venus RSS website

Landing page and documentation of [`@braydev/venus-rss`](https://github.com/code-braydev/Venus-rss), in English and Spanish.

**[venusrss.braydev.xyz](https://venusrss.braydev.xyz)** · **[Library](https://github.com/code-braydev/Venus-rss)** · **[npm](https://www.npmjs.com/package/@braydev/venus-rss)** · **[Venus HTTP client](https://venus.braydev.xyz)**

[![CI](https://github.com/code-braydev/Venus-rss-Web/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/code-braydev/Venus-rss-Web/actions/workflows/ci.yml)
[![license](https://img.shields.io/github/license/code-braydev/Venus-rss-Web)](LICENSE)

</div>

## Stack

[Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com), fully static. It shares the design of the Venus website, in aged copper.

## Development

Requires Node.js 22.22 or newer.

```bash
npm ci
npm run dev      # local server
npm run build    # static site in dist/
npm run preview  # serve the build
```

## Where things live

| Path | Content |
| --- | --- |
| `src/i18n/en.ts`, `es.ts` | Every text, including the documentation pages |
| `src/docs/snippets.ts` | Code samples |
| `src/docs/nav.ts` | Order and grouping of the docs |
| `src/styles/global.css` | Color palette (`@theme` block) |
| `scripts/brand.mjs` | Regenerates icons and share card: `node scripts/brand.mjs <venus-512.png>` |

## Contributing

Work happens on `dev`. `main` is protected: changes arrive through a pull request with a passing `ci` check.

## License

MIT © [BrayDev](https://github.com/code-braydev)
