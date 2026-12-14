import type { Dict } from "./en";

export const es: Dict = {
  layout: {
    homeTitle: "Venus RSS: lee y genera feeds RSS, Atom y JSON",
    homeDescription:
      "Librería tipada para JavaScript y TypeScript que lee, genera y descubre feeds RSS, Atom y JSON, con peticiones en lote y errores estables.",
    ogAlt: "Logo de Venus RSS, una esfera de alambre en cobre, con el texto: RSS, Atom and JSON feeds",
    keywords:
      "venus rss, parser rss, parser atom, json feed, generador rss, descubrir feeds, typescript, javascript, node",
  },

  header: {
    why: "¿Por qué otra librería?",
    docs: "Docs",
    venus: "Venus HTTP",
    github: "GitHub",
    language: "Idioma",
    langEn: "EN",
    langEs: "ES",
    install: "Instalar",
    copied: "¡Copiado!",
    copyTitle: "Copiar comando npm",
    copyFailed: "No se pudo copiar:",
  },

  footer: {
    tagline: "Feeds de siempre, una API pequeña y tipada.",
    project: "Proyecto",
    family: "Familia Venus",
    author: "Autor",
    docs: "Docs",
    venus: "Cliente HTTP Venus",
    built: "Hecho con Astro y cariño.",
  },

  hero: {
    badge: "Venus RSS 1.0, el RSS ya tiene casa propia",
    titleLine1: "Feeds,",
    titleLine2: "sin fricción.",
    lead: 'Lee, genera y descubre <span class="text-venus-200">feeds RSS, Atom y JSON</span> con una API pequeña y tipada. Todos los formatos llegan con la misma forma.',
    cta: "Empezar",
    copyTitle: "Copiar comando",
    copyFailed: "No se pudo copiar:",
  },

  codeExample: {
    title: "Una sola forma para todo feed",
    badge: "TypeScript",
    lead: "RSS 2.0, RDF, Atom o JSON Feed: todos se leen igual.",
    console: "Consola de salida",
    systemStatus: "Estado",
    ready: "Feed al día",
  },

  features: {
    title: "Qué hace",
    lead: "Solo feeds, y lo que normalmente terminas escribiendo alrededor de ellos.",
    cards: {
      read: { title: "Leer", body: "RSS 2.0, RSS 0.9x, RSS 1.0 (RDF), Atom 1.0 y JSON Feed, normalizados a una sola forma." },
      batch: { title: "En lote", body: "Muchos feeds en paralelo, con límite de concurrencia y unión opcional por fecha." },
      build: { title: "Generar", body: "RSS 2.0, Atom 1.0 y JSON Feed 1.1 a partir de los mismos datos." },
      discover: { title: "Descubrir", body: "Encuentra los feeds que declara una página web." },
      media: { title: "Multimedia", body: "Enclosures, Media RSS, etiquetas de podcast de iTunes y un item.image ya resuelto." },
      errors: { title: "Errores", body: "Una sola clase, FeedError, con códigos estables." },
    },
  },

  why: {
    kicker: "Venus y Venus RSS",
    title: "¿Por qué otra librería?",
    p1: "El soporte RSS vivía dentro de Venus, el cliente HTTP. Venus 3.0 lo quitó: un cliente HTTP no debería cargar un parser de XML a quien nunca lee un feed.",
    p2: "Ahora cada una hace un solo trabajo. Siguen funcionando juntas y ninguna depende de la otra.",
    signature: "Misma familia, otra órbita.",
    traits: [
      { title: "Venus sigue ligero", body: "El cliente HTTP se mantiene sin dependencias." },
      { title: "Instalas lo que usas", body: "Este paquete tiene una sola dependencia, fast-xml-parser, solo para quien necesita feeds." },
      { title: "Versiones propias", body: "Las mejoras de feeds salen sin esperar a una versión del cliente." },
      { title: "Se conectan", body: "venusFetcher() usa un cliente Venus para reintentos, hooks y cabeceras." },
    ],
    cta: "Ir a Venus",
  },

  faq: {
    title: "Preguntas frecuentes",
    lead: "Respuestas cortas antes de instalar.",
    items: [
      { q: "¿Necesito Venus para usar Venus RSS?", a: "No. Usa el <code>fetch</code> nativo. Venus es opcional, con <code>venusFetcher()</code>." },
      { q: "¿Es solo para RSS?", a: "No. También lee y genera Atom y JSON Feed. El nombre conserva “RSS” porque así llama casi todo el mundo a un feed." },
      { q: "¿Dónde funciona?", a: "Node.js 18 o superior y cualquier entorno con un <code>fetch</code> estándar. Se publica en ESM y CommonJS." },
      { q: "Usaba getRss de Venus 2.x. ¿Qué cambia?", a: "El import y los errores: ahora devuelve el feed y lanza un <code>FeedError</code>. En las docs hay una tabla de migración." },
      { q: "¿Es seguro mostrar el contenido de un feed?", a: "No. Trátalo como no confiable y sanea <code>content</code> y <code>description</code> antes." },
    ],
  },

  nav: {
    menu: "Menú de documentación",
    previous: "Anterior",
    next: "Siguiente",
    onThisPage: "En esta página",
    titleSuffix: "Docs de Venus RSS",
    introTitle: "Documentación de Venus RSS | Feeds en JavaScript",
    groups: { start: "Inicio", guides: "Guías", reference: "Referencia", project: "Proyecto" },
  },

  notFound: "Esta página no existe.",

  pages: {
    intro: {
      label: "Introducción",
      title: "Introducción",
      lead: "Instala Venus RSS y lee tu primer feed.",
      sections: [
        { id: "instalacion", heading: "Instalación", prose: "Ejecuta <code>npm install @braydev/venus-rss</code> (o <code>pnpm add</code>, <code>bun add</code>). Funciona con Node.js 18+ y cualquier entorno con un <code>fetch</code> estándar." },
        { id: "inicio-rapido", heading: "Inicio rápido", code: { snippet: "quickStart", file: "quick-start.ts" } },
        { id: "commonjs", heading: "CommonJS", prose: "Se publican ESM y CommonJS.", code: { snippet: "cjs", file: "index.js" } },
      ],
    },
    fetching: {
      label: "Obtener feeds",
      title: "Obtener feeds",
      lead: "Obtén uno o muchos feeds con getRss().",
      sections: [
        { id: "lote", heading: "Varios feeds a la vez", prose: "Pasa un array para pedir varios feeds en una llamada. Si uno falla, los demás siguen.", code: { snippet: "batch", file: "batch.ts" } },
        {
          id: "opciones",
          heading: "Opciones",
          table: {
            headers: ["Opción", "Por defecto", "Descripción"],
            rows: [
              ["timeout", "15000", "Milisegundos por petición. <code>0</code> lo desactiva"],
              ["signal", "", "<code>AbortSignal</code> para cancelar la petición"],
              ["headers", "", "Cabeceras adicionales"],
              ["fetcher", "fetch nativo", "Transporte propio, por ejemplo Venus"],
              ["mode", '"strict"', '<code>"lenient"</code> extrae lo que puede de XML no estándar'],
              ["includeRaw", "false", "Conserva los nodos sin procesar en <code>raw</code>"],
              ["concurrency", "5", "Peticiones en paralelo (solo arrays)"],
              ["merge", "false", "Devuelve todos los artículos ordenados por fecha en <code>items</code> (solo arrays)"],
            ],
          },
        },
      ],
    },
    parsing: {
      label: "Parsear",
      title: "Parsear",
      lead: "Usa parse() cuando ya tienes el XML o JSON en memoria.",
      sections: [
        { code: { snippet: "parse", file: "parse.ts" } },
        { id: "imagenes", heading: "Imágenes de los artículos", prose: "<code>item.image</code> toma la primera imagen que encuentre en: el enclosure, Media RSS (<code>media:thumbnail</code>, <code>media:content</code>), la imagen de iTunes, o un <code>&lt;img&gt;</code> del contenido o la descripción." },
        { id: "texto", heading: "Valores de texto", prose: "El texto nunca se convierte a número (un GUID como <code>007</code> sigue siendo <code>\"007\"</code>) y las entidades HTML se decodifican." },
      ],
    },
    building: {
      label: "Generar feeds",
      title: "Generar feeds",
      lead: "Describe el feed una vez y expórtalo como RSS, Atom o JSON Feed.",
      sections: [{ code: { snippet: "build", file: "build.ts" } }],
    },
    discovering: {
      label: "Descubrir feeds",
      title: "Descubrir feeds",
      lead: "discover() lee las etiquetas <link rel=\"alternate\"> de una página.",
      sections: [{ code: { snippet: "discover", file: "discover.ts" } }],
    },
    venus: {
      label: "Usar con Venus",
      title: "Usar con Venus",
      lead: "Conecta un cliente Venus para tener hooks, reintentos, cabeceras o métricas.",
      sections: [
        { prose: "La librería usa el <code>fetch</code> nativo. Con <code>venusFetcher()</code> usa <code>@braydev/venus</code> v3. El adaptador solo comprueba la forma del cliente, así que Venus <strong>no</strong> es una dependencia.", code: { snippet: "venus", file: "venus.ts" } },
        { id: "cliente", heading: "Con un cliente independiente", prose: "Usa <code>createClient()</code> en lugar de <code>venus</code>: Venus v3 no permite mezclar ambos en un mismo proceso.", code: { snippet: "venusClient", file: "client.ts" } },
        { id: "base-url", heading: "Sobre baseURL", prose: "Un scope de Venus con <code>baseURL</code> solo acepta rutas relativas. <code>getRss(\"/feed.xml\", { fetcher })</code> funciona, pero las URLs absolutas fallan, y también <code>discover()</code>, que necesita una URL absoluta para hacer la petición. Para esos casos usa un scope sin <code>baseURL</code>." },
      ],
    },
    security: {
      label: "Seguridad",
      title: "Notas de seguridad",
      lead: "Los feeds vienen de otras personas: trátalos así.",
      sections: [
        {
          points: [
            "El contenido de un feed no es confiable. <code>content</code> y <code>description</code> pueden traer cualquier HTML: sanéalo antes de mostrarlo.",
            "Si los usuarios dan las URLs y las pides desde un servidor, limita a qué hosts se puede llamar.",
            'Para reportar una vulnerabilidad, mira <a class="term" href="https://github.com/code-braydev/Venus-rss/blob/main/SECURITY.md">SECURITY.md</a>.',
          ],
        },
      ],
    },
    errors: {
      label: "Códigos de error",
      title: "Manejo de errores",
      lead: "Las peticiones individuales lanzan un FeedError. En lote, los errores quedan en errors y results.",
      sections: [
        { code: { snippet: "errors", file: "errors.ts" } },
        {
          id: "codigos",
          heading: "Códigos",
          table: {
            headers: ["Código", "Cuándo"],
            rows: [
              ["HTTP_ERROR", "Respuesta que no es 2xx (incluye <code>err.status</code>)"],
              ["TIMEOUT", "La petición superó el <code>timeout</code>"],
              ["ABORTED", "Se abortó el <code>signal</code> que pasaste"],
              ["NETWORK_ERROR", "Fallo de DNS o conexión, o no hay <code>fetch</code>"],
              ["EMPTY_BODY", "La respuesta no traía texto legible"],
              ["PARSE_ERROR", "No se pudo parsear el XML"],
              ["UNSUPPORTED_FORMAT", 'No es un feed RSS, Atom, RDF ni JSON (<code>mode: "strict"</code>)'],
            ],
          },
        },
      ],
    },
    migration: {
      label: "Migración",
      title: "Migrar desde Venus 2.x",
      lead: "El soporte RSS salió de @braydev/venus 3.0 y ahora vive aquí.",
      sections: [
        { code: { snippet: "migration", file: "migrate.diff", lang: "diff" } },
        {
          id: "cambios",
          heading: "Qué cambia",
          table: {
            headers: ["@braydev/venus 2.x", "@braydev/venus-rss"],
            rows: [
              ["{ ok, data, error }", "Devuelve el feed y <strong>lanza</strong> <code>FeedError</code>"],
              ['rssMode: "lenient"', '<code>mode: "lenient"</code>'],
              ["feed.sourceType", '<code>feed.type</code> (<code>"rss" | "atom" | "json"</code>)'],
              ["VenusRssFeed / VenusRssItem", "<code>FeedChannel</code> / <code>FeedItem</code>"],
              ["RSS 2.0 and Atom", "También RSS 1.0 (RDF) y JSON Feed, además de <code>build()</code> y <code>discover()</code>"],
            ],
          },
        },
      ],
    },
    changelog: {
      label: "Cambios",
      title: "Registro de cambios",
      lead: "El proyecto sigue el versionado semántico.",
      sections: [
        {
          id: "v1-0-0",
          heading: "1.0.0 (2026-12-14)",
          prose: "Primera versión. El soporte RSS y Atom que vivía en <code>@braydev/venus</code> ahora es un paquete aparte.",
          points: [
            "<code>getRss()</code> / <code>getMultipleRss()</code> con <code>concurrency</code> y <code>merge</code>.",
            "<code>parse()</code> para RSS 2.0, RSS 0.9x, RSS 1.0 (RDF), Atom 1.0 y JSON Feed, con Media RSS, enclosures y etiquetas de iTunes.",
            "<code>build()</code> para RSS 2.0, Atom 1.0 y JSON Feed 1.1.",
            "<code>discover()</code> / <code>discoverFromHtml()</code>.",
            "<code>FeedError</code> con códigos estables y <code>venusFetcher()</code>.",
            "Timeout por defecto de 15 s en las peticiones.",
          ],
        },
        { prose: 'Historial completo en <a class="term" href="https://github.com/code-braydev/Venus-rss/blob/main/CHANGELOG.md">CHANGELOG.md</a>. Licencia MIT.' },
      ],
    },
  },
};
