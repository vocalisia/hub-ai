// Generated from the Next.js GEO helper (app/_geo/html-to-markdown.ts). Do not edit by hand.
// GEO: minimal dependency-free HTML -> Markdown converter so LLM crawlers
// (ChatGPT, Claude, Perplexity, Gemini) can read a clean text version of each page.
const DROP_BLOCKS = [
    "script",
    "style",
    "noscript",
    "svg",
    "iframe",
    "template",
    "form",
    "nav",
    "header",
    "footer",
    "aside",
    "button",
    "select",
    "dialog",
];
const ENTITIES = {
    amp: "&",
    lt: "<",
    gt: ">",
    quot: '"',
    apos: "'",
    nbsp: " ",
    rsquo: "’",
    lsquo: "‘",
    rdquo: "”",
    ldquo: "“",
    hellip: "…",
    mdash: "—",
    ndash: "–",
    eacute: "é",
    egrave: "è",
    agrave: "à",
    ccedil: "ç",
    euro: "€",
    laquo: "«",
    raquo: "»",
};
const BLOCK_INSIDE_LINK = /<(h[1-6]|p|div|article|section|ul|ol|li)\b/i;
export function decodeEntities(input) {
    return input.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (match, code) => {
        if (code[0] === "#") {
            const isHex = code[1] === "x" || code[1] === "X";
            const value = parseInt(code.slice(isHex ? 2 : 1), isHex ? 16 : 10);
            return Number.isFinite(value) && value > 0 && value < 0x110000 ? String.fromCodePoint(value) : match;
        }
        return ENTITIES[code.toLowerCase()] ?? match;
    });
}
function stripTags(input) {
    return decodeEntities(input.replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();
}
function attr(tag, name) {
    const match = tag.match(new RegExp(`\\b${name}\\s*=\\s*("([^"]*)"|'([^']*)')`, "i"));
    return match ? decodeEntities(match[2] ?? match[3] ?? "") : "";
}
function metaContent(html, key) {
    const tags = html.match(/<meta\b[^>]*>/gi) ?? [];
    for (const tag of tags) {
        const id = (attr(tag, "name") || attr(tag, "property")).toLowerCase();
        if (id === key)
            return attr(tag, "content").trim();
    }
    return "";
}
export function extractMeta(html, fallbackUrl) {
    const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    const canonicalTag = (html.match(/<link\b[^>]*rel=["']canonical["'][^>]*>/i) ?? [""])[0];
    const htmlTag = (html.match(/<html\b[^>]*>/i) ?? [""])[0];
    return {
        title: titleMatch ? stripTags(titleMatch[1]) : metaContent(html, "og:title"),
        description: metaContent(html, "description") || metaContent(html, "og:description"),
        canonical: (canonicalTag && attr(canonicalTag, "href")) || fallbackUrl,
        lang: attr(htmlTag, "lang"),
    };
}
function pickMainHtml(html) {
    const main = html.match(/<main\b[^>]*>([\s\S]*)<\/main>/i);
    if (main)
        return main[1];
    const article = html.match(/<article\b[^>]*>([\s\S]*)<\/article>/i);
    if (article)
        return article[1];
    const body = html.match(/<body\b[^>]*>([\s\S]*)<\/body>/i);
    return body ? body[1] : html;
}
function absolutize(href, baseUrl) {
    try {
        return new URL(href, baseUrl).toString();
    }
    catch {
        return href;
    }
}
function convertTables(html) {
    return html.replace(/<table\b[^>]*>([\s\S]*?)<\/table>/gi, (_m, inner) => {
        const rows = inner.match(/<tr\b[^>]*>[\s\S]*?<\/tr>/gi) ?? [];
        const lines = rows.map((row) => {
            const cells = row.match(/<t[hd]\b[^>]*>[\s\S]*?<\/t[hd]>/gi) ?? [];
            return `| ${cells.map((c) => stripTags(c).replace(/\|/g, "\\|")).join(" | ")} |`;
        });
        if (lines.length === 0)
            return "";
        const width = (lines[0].match(/ \| /g) ?? []).length + 1;
        const separator = `|${" --- |".repeat(width)}`;
        return `\n\n${[lines[0], separator, ...lines.slice(1)].join("\n")}\n\n`;
    });
}
export function htmlToMarkdown(html, baseUrl) {
    let out = pickMainHtml(html);
    out = out.replace(/<!--[\s\S]*?-->/g, "");
    for (const tag of DROP_BLOCKS) {
        out = out.replace(new RegExp(`<${tag}\\b[\\s\\S]*?<\\/${tag}>`, "gi"), "");
    }
    out = out.replace(/<(input|img|source|meta|link)\b[^>]*>/gi, (tag) => {
        if (!/^<img/i.test(tag))
            return "";
        const alt = attr(tag, "alt");
        return alt ? ` ${alt} ` : "";
    });
    out = out.replace(/<pre\b[^>]*>([\s\S]*?)<\/pre>/gi, (_m, code) => {
        return `\n\n\`\`\`\n${decodeEntities(code.replace(/<[^>]+>/g, "")).trim()}\n\`\`\`\n\n`;
    });
    out = convertTables(out);
    out = out.replace(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi, (_m, attrs, text) => {
        const href = attr(`<a ${attrs}>`, "href");
        const isLink = href && !href.startsWith("#") && !/^javascript:/i.test(href);
        // Card links wrap whole blocks: keep the block, then add one readable link line.
        if (BLOCK_INSIDE_LINK.test(text)) {
            if (!isLink)
                return text;
            const heading = text.match(/<h[1-6]\b[^>]*>([\s\S]*?)<\/h[1-6]>/i);
            const label = stripTags(heading ? heading[1] : text).slice(0, 90);
            return label ? `\n\n${text}\n\n[${label}](${absolutize(href, baseUrl)})\n\n` : text;
        }
        const label = stripTags(text);
        if (!label)
            return "";
        return isLink ? `[${label}](${absolutize(href, baseUrl)})` : label;
    });
    out = out.replace(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi, (_m, level, text) => {
        const clean = stripTags(text);
        return clean ? `\n\n${"#".repeat(Number(level))} ${clean}\n\n` : "";
    });
    out = out.replace(/<(strong|b)\b[^>]*>([\s\S]*?)<\/\1>/gi, (_m, _t, text) => {
        const clean = stripTags(text);
        return clean ? `**${clean}**` : "";
    });
    out = out.replace(/<(em|i)\b[^>]*>([\s\S]*?)<\/\1>/gi, (_m, _t, text) => {
        const clean = stripTags(text);
        return clean ? `*${clean}*` : "";
    });
    out = out.replace(/<code\b[^>]*>([\s\S]*?)<\/code>/gi, (_m, text) => `\`${stripTags(text)}\``);
    out = out.replace(/<li\b[^>]*>/gi, "\n- ");
    out = out.replace(/<blockquote\b[^>]*>([\s\S]*?)<\/blockquote>/gi, (_m, text) => {
        return `\n\n> ${stripTags(text)}\n\n`;
    });
    out = out.replace(/<br\s*\/?>/gi, "\n");
    out = out.replace(/<\/(p|div|section|ul|ol|li|dl|dd|dt|figure|figcaption|summary|details)>/gi, "\n\n");
    out = out.replace(/<[^>]+>/g, "");
    out = decodeEntities(out);
    return out
        .split("\n")
        .map((line) => line.replace(/[ \t ]+/g, " ").trim())
        .join("\n")
        .replace(/\n- *\n/g, "\n")
        .replace(/\n{3,}/g, "\n\n")
        .trim();
}
