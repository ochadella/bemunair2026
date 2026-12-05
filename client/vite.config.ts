import path from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    tailwindcss(),
    sveltekit(),
    {
      // Versi portofolio di Vercel: jsdom (dipakai isomorphic-dompurify) tidak bisa jalan
      // di server Vercel, jadi saat render server pakai pembersih sederhana.
      name: 'portfolio-purify-ssr',
      enforce: 'pre',
      resolveId(id, _importer, opts) {
        const ssr = opts?.ssr || (this as { environment?: { name?: string } }).environment?.name === 'ssr';
        if (process.env.VERCEL && ssr && id === 'isomorphic-dompurify') return path.resolve('src/lib/server/purify-ssr.ts');
      }
    }
  ],
  // gsap perlu ikut dibundel untuk SSR (gagal dimuat langsung di Vercel)
  ssr: { noExternal: ['gsap'] }
});
