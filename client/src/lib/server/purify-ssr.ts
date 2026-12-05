// Pengganti isomorphic-dompurify khusus saat render di server Vercel
// (jsdom tidak bisa jalan di sana). Browser tetap memakai DOMPurify asli.
const clean = (html: string) =>
  String(html ?? '')
    .replace(/<(script|style|iframe|object|embed)[\s\S]*?<\/\1>/gi, '')
    .replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/(href|src)\s*=\s*(["'])\s*javascript:[^"']*\2/gi, '$1="#"');

export default { sanitize: (html: string, _opts?: unknown) => clean(html) };
