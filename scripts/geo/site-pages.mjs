// Generated from the Next.js GEO helper (app/_geo/site-pages.ts). Do not edit by hand.
// GEO: fetch helpers shared by /md/[...path] and /llms-full.txt.
// Pages are always fetched from the request's own origin, never from user-supplied hosts.
const FETCH_TIMEOUT_MS = 6000;
const MAX_HTML_BYTES = 2_000_000;
const MAX_SITEMAPS = 20;
const SKIPPED_PATH = /^\/(api|_next|md|admin|dashboard)(\/|$)|\.(xml|txt|json|pdf|png|jpe?g|webp|gif|svg|ico|zip)$/i;
export const GEO_FETCH_HEADER = "x-geo-md";
/** Mount point of the Markdown mirror route (app/<MD_BASE>/[...path]/route.ts). */
export const MD_BASE = "/md";
export function isFetchablePath(pathname) {
    return !SKIPPED_PATH.test(pathname);
}
export async function fetchHtml(url) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
    try {
        const res = await fetch(url, {
            headers: { accept: "text/html", [GEO_FETCH_HEADER]: "1", "user-agent": "GEO-Markdown/1.0" },
            redirect: "follow",
            signal: controller.signal,
            cache: "no-store",
        });
        const type = res.headers.get("content-type") ?? "";
        if (!res.ok || !type.includes("text/html"))
            return null;
        const html = await res.text();
        return html.length > MAX_HTML_BYTES ? null : { url: res.url || url, html };
    }
    catch {
        return null;
    }
    finally {
        clearTimeout(timer);
    }
}
async function fetchText(url) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
    try {
        const res = await fetch(url, { signal: controller.signal, cache: "no-store" });
        return res.ok ? await res.text() : "";
    }
    catch {
        return "";
    }
    finally {
        clearTimeout(timer);
    }
}
function locs(xml) {
    return Array.from(xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/gi), (m) => m[1].replace(/&amp;/g, "&"));
}
/**
 * Collects canonical page URLs from <origin>/sitemap.xml (and nested indexes).
 * Only URLs on the sitemap's own canonical host are kept; nested sitemaps are always
 * read through `origin`, so this also works on preview and local deployments.
 */
export async function readSitemapUrls(origin, limit) {
    let host = "";
    const queue = [`${origin}/sitemap.xml`];
    const seenSitemaps = new Set();
    const pages = new Set();
    while (queue.length > 0 && seenSitemaps.size < MAX_SITEMAPS && pages.size < limit) {
        const sitemapUrl = queue.shift();
        if (seenSitemaps.has(sitemapUrl))
            continue;
        seenSitemaps.add(sitemapUrl);
        const xml = await fetchText(sitemapUrl);
        const isIndex = /<sitemapindex\b/i.test(xml);
        for (const loc of locs(xml)) {
            let parsed;
            try {
                parsed = new URL(loc);
            }
            catch {
                continue;
            }
            const locHost = parsed.host.replace(/^www\./, "");
            host = host || locHost;
            if (locHost !== host)
                continue;
            if (isIndex || /\.xml$/i.test(parsed.pathname)) {
                queue.push(`${origin}${parsed.pathname}${parsed.search}`);
            }
            else if (isFetchablePath(parsed.pathname) && pages.size < limit) {
                pages.add(`${parsed.origin}${parsed.pathname}`);
            }
        }
    }
    return Array.from(pages);
}
/** Runs `task` over `items` with bounded concurrency, preserving input order. */
export async function mapWithConcurrency(items, concurrency, task) {
    const results = new Array(items.length);
    let next = 0;
    const workers = Array.from({ length: Math.min(concurrency, items.length) }, async () => {
        while (next < items.length) {
            const index = next++;
            results[index] = await task(items[index]);
        }
    });
    await Promise.all(workers);
    return results;
}
/** "/" -> "<MD_BASE>/index.md", "/fr/guide" -> "<MD_BASE>/fr/guide.md" */
export function markdownPathFor(pathname) {
    const clean = pathname.replace(/\/+$/, "");
    return `${MD_BASE}${clean === "" ? "/index" : clean}.md`;
}
/** Inverse of markdownPathFor: "<MD_BASE>/fr/guide.md" -> "/fr/guide". */
export function pagePathFromMarkdown(pathname) {
    const withoutBase = pathname.startsWith(MD_BASE) ? pathname.slice(MD_BASE.length) : pathname;
    return withoutBase.replace(/\.md$/i, "").replace(/\/index$/i, "") || "/";
}
