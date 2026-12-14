import type { DocGroup, DocPageId } from "../docs/nav";
import type { SnippetId } from "../docs/snippets";

/** One block of a docs page, rendered in this order: heading, prose, list, table, code. */
export interface DocSection {
  id?: string;
  heading?: string;
  prose?: string;
  points?: string[];
  table?: { headers: string[]; rows: string[][] };
  code?: { snippet: SnippetId; file: string; lang?: string };
}

export interface DocPage {
  label: string;
  title: string;
  lead: string;
  sections: DocSection[];
}

export const en = {
  layout: {
    homeTitle: "Venus RSS: read and build RSS, Atom and JSON feeds",
    homeDescription:
      "Typed JavaScript and TypeScript library to read, build and discover RSS, Atom and JSON feeds, with batch fetching and stable errors.",
    ogAlt: "Venus RSS logo, a copper wireframe sphere, with the text: RSS, Atom and JSON feeds",
    keywords:
      "venus rss, rss parser, atom parser, json feed, rss generator, feed discovery, typescript, javascript, node",
  },

  header: {
    why: "Why a separate library?",
    docs: "Docs",
    venus: "Venus HTTP",
    github: "GitHub",
    language: "Language",
    langEn: "EN",
    langEs: "ES",
    install: "Install",
    copied: "Copied!",
    copyTitle: "Copy npm command",
    copyFailed: "Copy failed:",
  },

  footer: {
    tagline: "Old feeds, one small and typed API.",
    project: "Project",
    family: "Venus family",
    author: "Author",
    docs: "Docs",
    venus: "Venus HTTP client",
    built: "Built with Astro & Love.",
  },

  hero: {
    badge: "Venus RSS 1.0, RSS now has its own home",
    titleLine1: "Feeds,",
    titleLine2: "without the friction.",
    lead: 'Read, build and discover <span class="text-venus-200">RSS, Atom and JSON feeds</span> with one small, typed API. Every format comes back in the same shape.',
    cta: "Get Started",
    copyTitle: "Copy command",
    copyFailed: "Copy failed:",
  },

  codeExample: {
    title: "One shape for every feed",
    badge: "TypeScript",
    lead: "RSS 2.0, RDF, Atom or JSON Feed: you read them all the same way.",
    console: "Output Console",
    systemStatus: "System Status",
    ready: "Feed up to date",
  },

  features: {
    title: "What it does",
    lead: "Only feeds, and the things you usually end up writing around them.",
    cards: {
      read: { title: "Read", body: "RSS 2.0, RSS 0.9x, RSS 1.0 (RDF), Atom 1.0 and JSON Feed, normalized to one shape." },
      batch: { title: "Batch", body: "Many feeds in parallel, with a concurrency limit and optional merge by date." },
      build: { title: "Build", body: "RSS 2.0, Atom 1.0 and JSON Feed 1.1 from the same data." },
      discover: { title: "Discover", body: "Find the feeds a web page declares." },
      media: { title: "Media", body: "Enclosures, Media RSS, iTunes podcast tags and a resolved item.image." },
      errors: { title: "Errors", body: "One FeedError class with stable codes." },
    },
  },

  why: {
    kicker: "Venus and Venus RSS",
    title: "Why a separate library?",
    p1: "RSS support used to live inside Venus, the HTTP client. Venus 3.0 removed it: an HTTP client should not ship an XML parser to people who never read a feed.",
    p2: "Now each one does one job. They still work together, and neither depends on the other.",
    signature: "Same family, different orbit.",
    traits: [
      { title: "Venus stays light", body: "The HTTP client keeps its zero dependencies." },
      { title: "Install what you use", body: "This package has a single dependency, fast-xml-parser, only for those who need feeds." },
      { title: "Own versions", body: "Feed fixes and features ship without waiting for a client release." },
      { title: "Plug them together", body: "venusFetcher() uses a Venus client for retries, hooks and headers." },
    ],
    cta: "Go to Venus",
  },

  faq: {
    title: "Frequently asked questions",
    lead: "Short answers before you install.",
    items: [
      { q: "Do I need Venus to use Venus RSS?", a: "No. It uses the native <code>fetch</code>. Venus is optional, through <code>venusFetcher()</code>." },
      { q: "Is it only for RSS?", a: "No. It reads and writes Atom and JSON Feed too. The name keeps “RSS” because that is what most people call a feed." },
      { q: "Where does it run?", a: "Node.js 18 or newer and any runtime with a standard <code>fetch</code>. It ships ESM and CommonJS." },
      { q: "I used getRss from Venus 2.x. What changes?", a: "The import, and errors: it now returns the feed and throws a <code>FeedError</code>. The docs have a migration table." },
      { q: "Is feed content safe to render?", a: "No. Treat it as untrusted and sanitize <code>content</code> and <code>description</code> first." },
    ],
  },

  nav: {
    menu: "Documentation menu",
    previous: "Previous",
    next: "Next",
    onThisPage: "On this page",
    titleSuffix: "Venus RSS docs",
    introTitle: "Venus RSS documentation | Feeds for JavaScript",
    groups: {
      start: "Start",
      guides: "Guides",
      reference: "Reference",
      project: "Project",
    } as Record<DocGroup, string>,
  },

  notFound: "This page does not exist.",

  pages: {
    intro: {
      label: "Introduction",
      title: "Introduction",
      lead: "Install Venus RSS and read your first feed.",
      sections: [
        { id: "installation", heading: "Installation", prose: "Run <code>npm install @braydev/venus-rss</code> (or <code>pnpm add</code>, <code>bun add</code>). It works with Node.js 18+ and any runtime with a standard <code>fetch</code>." },
        { id: "quick-start", heading: "Quick start", code: { snippet: "quickStart", file: "quick-start.ts" } },
        { id: "commonjs", heading: "CommonJS", prose: "ESM and CommonJS are both published.", code: { snippet: "cjs", file: "index.js" } },
      ],
    },
    fetching: {
      label: "Fetching feeds",
      title: "Fetching feeds",
      lead: "Fetch one feed or many with getRss().",
      sections: [
        { id: "batch", heading: "Several feeds at once", prose: "Pass an array to fetch several feeds in one call. A failing feed does not break the others.", code: { snippet: "batch", file: "batch.ts" } },
        {
          id: "options",
          heading: "Options",
          table: {
            headers: ["Option", "Default", "Description"],
            rows: [
              ["timeout", "15000", "Milliseconds per request. <code>0</code> disables it"],
              ["signal", "", "<code>AbortSignal</code> to cancel the request"],
              ["headers", "", "Extra request headers"],
              ["fetcher", "native fetch", "Custom transport, for example Venus"],
              ["mode", '"strict"', '<code>"lenient"</code> extracts what it can from non-standard XML'],
              ["includeRaw", "false", "Keep the raw parsed nodes in <code>raw</code>"],
              ["concurrency", "5", "Parallel requests (arrays only)"],
              ["merge", "false", "Return all items sorted by date in <code>items</code> (arrays only)"],
            ],
          },
        },
      ],
    },
    parsing: {
      label: "Parsing",
      title: "Parsing",
      lead: "Use parse() when you already have the XML or JSON in memory.",
      sections: [
        { code: { snippet: "parse", file: "parse.ts" } },
        { id: "images", heading: "Item images", prose: "<code>item.image</code> is filled with the first image found in: the enclosure, Media RSS (<code>media:thumbnail</code>, <code>media:content</code>), the iTunes image, or an <code>&lt;img&gt;</code> in the content or description." },
        { id: "text", heading: "Text values", prose: "Text is never coerced to numbers (a GUID such as <code>007</code> stays <code>\"007\"</code>) and HTML entities are decoded." },
      ],
    },
    building: {
      label: "Building feeds",
      title: "Building feeds",
      lead: "Describe the feed once and export it as RSS, Atom or JSON Feed.",
      sections: [{ code: { snippet: "build", file: "build.ts" } }],
    },
    discovering: {
      label: "Discovering feeds",
      title: "Discovering feeds",
      lead: "discover() reads the <link rel=\"alternate\"> tags of a page.",
      sections: [{ code: { snippet: "discover", file: "discover.ts" } }],
    },
    venus: {
      label: "Using with Venus",
      title: "Using with Venus",
      lead: "Plug in a Venus client for hooks, retries, default headers or metrics.",
      sections: [
        { prose: "The library uses the native <code>fetch</code>. With <code>venusFetcher()</code> it uses <code>@braydev/venus</code> v3 instead. The adapter is duck-typed, so Venus is <strong>not</strong> a dependency.", code: { snippet: "venus", file: "venus.ts" } },
        { id: "client", heading: "With an independent client", prose: "Use <code>createClient()</code> instead of <code>venus</code>: Venus v3 does not allow mixing both in one process.", code: { snippet: "venusClient", file: "client.ts" } },
        { id: "base-url", heading: "About baseURL", prose: "A Venus scope with a <code>baseURL</code> only accepts relative paths. <code>getRss(\"/feed.xml\", { fetcher })</code> works with it, but absolute URLs fail, and so does <code>discover()</code>, which needs an absolute URL to make a request. Use a scope without <code>baseURL</code> for those." },
      ],
    },
    security: {
      label: "Security",
      title: "Security notes",
      lead: "Feeds come from someone else: treat them that way.",
      sections: [
        {
          points: [
            "Feed content is untrusted. <code>content</code> and <code>description</code> can contain any HTML, so sanitize it before rendering.",
            "If users provide the URLs and you fetch them on a server, restrict which hosts can be requested.",
            'To report a vulnerability, see <a class="term" href="https://github.com/code-braydev/Venus-rss/blob/main/SECURITY.md">SECURITY.md</a>.',
          ],
        },
      ],
    },
    errors: {
      label: "Error codes",
      title: "Error handling",
      lead: "Single requests throw a FeedError. In batch mode errors are collected in errors and results.",
      sections: [
        { code: { snippet: "errors", file: "errors.ts" } },
        {
          id: "codes",
          heading: "Codes",
          table: {
            headers: ["Code", "When"],
            rows: [
              ["HTTP_ERROR", "Non-2xx response (<code>err.status</code> is set)"],
              ["TIMEOUT", "The request exceeded <code>timeout</code>"],
              ["ABORTED", "The <code>signal</code> you passed was aborted"],
              ["NETWORK_ERROR", "DNS or connection failure, or no <code>fetch</code> available"],
              ["EMPTY_BODY", "The response had no readable text"],
              ["PARSE_ERROR", "The XML could not be parsed"],
              ["UNSUPPORTED_FORMAT", 'Not an RSS, Atom, RDF or JSON feed (<code>mode: "strict"</code>)'],
            ],
          },
        },
      ],
    },
    migration: {
      label: "Migration",
      title: "Migrating from Venus 2.x",
      lead: "RSS support was removed from @braydev/venus 3.0 and lives here now.",
      sections: [
        { code: { snippet: "migration", file: "migrate.diff", lang: "diff" } },
        {
          id: "changes",
          heading: "What changes",
          table: {
            headers: ["@braydev/venus 2.x", "@braydev/venus-rss"],
            rows: [
              ["{ ok, data, error }", "Returns the feed and <strong>throws</strong> <code>FeedError</code>"],
              ['rssMode: "lenient"', '<code>mode: "lenient"</code>'],
              ["feed.sourceType", '<code>feed.type</code> (<code>"rss" | "atom" | "json"</code>)'],
              ["VenusRssFeed / VenusRssItem", "<code>FeedChannel</code> / <code>FeedItem</code>"],
              ["RSS 2.0 and Atom", "Also RSS 1.0 (RDF) and JSON Feed, plus <code>build()</code> and <code>discover()</code>"],
            ],
          },
        },
      ],
    },
    changelog: {
      label: "Changelog",
      title: "Changelog",
      lead: "The project follows Semantic Versioning.",
      sections: [
        {
          id: "v1-0-0",
          heading: "1.0.0 (2026-12-14)",
          prose: "First release. The RSS and Atom support that used to live in <code>@braydev/venus</code> is now a standalone package.",
          points: [
            "<code>getRss()</code> / <code>getMultipleRss()</code> with <code>concurrency</code> and <code>merge</code>.",
            "<code>parse()</code> for RSS 2.0, RSS 0.9x, RSS 1.0 (RDF), Atom 1.0 and JSON Feed, with Media RSS, enclosures and iTunes tags.",
            "<code>build()</code> for RSS 2.0, Atom 1.0 and JSON Feed 1.1.",
            "<code>discover()</code> / <code>discoverFromHtml()</code>.",
            "<code>FeedError</code> with stable codes and <code>venusFetcher()</code>.",
            "A default request timeout of 15 s.",
          ],
        },
        { prose: 'Full history in <a class="term" href="https://github.com/code-braydev/Venus-rss/blob/main/CHANGELOG.md">CHANGELOG.md</a>. MIT License.' },
      ],
    },
  } as Record<DocPageId, DocPage>,
};

export type Dict = typeof en;
