/** Code samples of the site. Only the comments change with the language. */
export function getSnippets(locale: "en" | "es") {
  const t = (en: string, es: string) => (locale === "es" ? es : en);

  return {
    hero: `import { getRss } from "@braydev/venus-rss";

const feed = await getRss("https://news.ycombinator.com/rss");

console.log(feed.title);
for (const item of feed.items) {
  console.log(item.title, item.link);
}`,

    quickStart: `import { getRss } from "@braydev/venus-rss";

const feed = await getRss("https://news.ycombinator.com/rss");

console.log(feed.title);
for (const item of feed.items) {
  console.log(\`- \${item.title} (\${item.link})\`);
}`,

    cjs: `const { getRss } = require("@braydev/venus-rss");`,

    batch: `import { getRss } from "@braydev/venus-rss";

const batch = await getRss(
  ["https://blog.rust-lang.org/feed.xml", "https://v8.dev/blog.atom"],
  { concurrency: 5, merge: true },
);

// ${t("All items from the successful feeds, newest first.", "Todos los artículos de los feeds correctos, del más nuevo al más antiguo.")}
for (const item of batch.items ?? []) {
  console.log(item.pubDate, item.title);
}

// ${t("Outcome of each URL.", "Resultado de cada URL.")}
for (const result of batch.results) {
  console.log(result.url, result.ok ? result.data?.title : result.error?.message);
}`,

    parse: `import { parse } from "@braydev/venus-rss";

const feed = parse(\`<?xml version="1.0"?>
<rss version="2.0">
  <channel>
    <title>My Feed</title>
    <item>
      <title>Article 1</title>
      <link>https://example.com/1</link>
    </item>
  </channel>
</rss>\`);

console.log(feed.type); // "rss"
console.log(feed.items[0].title); // "Article 1"`,

    build: `import { build } from "@braydev/venus-rss";

const feed = build({
  title: "My Tech Blog",
  link: "https://example.com",
  description: "Web development and systems",
  language: "en-US",
  feedLinks: {
    rss: "https://example.com/rss.xml",
    atom: "https://example.com/atom.xml",
    json: "https://example.com/feed.json",
  },
  author: { name: "Jane Doe", email: "jane@example.com" },
});

feed.addItem({
  title: "Hello, feeds",
  link: "https://example.com/posts/hello-feeds",
  description: "A first post",
  content: "<p>Hello <b>world</b></p>",
  pubDate: new Date(),
  categories: ["TypeScript"],
});

const rss = feed.toRss(); // RSS 2.0
const atom = feed.toAtom(); // Atom 1.0
const json = feed.toJson(); // JSON Feed 1.1`,

    discover: `import { discover, discoverFromHtml } from "@braydev/venus-rss";

// ${t("From a URL (makes a request).", "Desde una URL (hace una petición).")}
const feeds = await discover("https://example.com/blog");
// [{ title: "Posts", url: "https://example.com/rss.xml", type: "rss" }]

// ${t("From HTML you already have (no request).", "Desde un HTML que ya tienes (sin petición).")}
const html = \`<link rel="alternate" type="application/atom+xml" href="/atom.xml">\`;
const local = discoverFromHtml(html, "https://example.com");`,

    errors: `import { FeedError, getRss } from "@braydev/venus-rss";

try {
  await getRss("https://example.com/feed.xml", { timeout: 5000 });
} catch (err) {
  if (err instanceof FeedError) {
    console.error(err.code, err.status, err.url);
  }
}`,

    venus: `import { discover, getRss, venusFetcher } from "@braydev/venus-rss";
import { venus } from "@braydev/venus";

const fetcher = venusFetcher(venus);

const feed = await getRss("https://example.com/feed.xml", { fetcher });
const feeds = await discover("https://example.com", { fetcher });`,

    venusClient: `import { getRss, venusFetcher } from "@braydev/venus-rss";
import { createClient } from "@braydev/venus";

const api = createClient({ headers: { Authorization: "Bearer token" }, retry: 2 });
const feed = await getRss("https://example.com/feed.xml", { fetcher: venusFetcher(api) });`,

    migration: `- import { getRss } from "@braydev/venus";
+ import { getRss } from "@braydev/venus-rss";

- const { data, ok } = await getRss("https://example.com/rss.xml");
- if (ok) console.log(data.items);
+ const feed = await getRss("https://example.com/rss.xml");
+ console.log(feed.items);`,
  };
}

export type SnippetId = keyof ReturnType<typeof getSnippets>;
