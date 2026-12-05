import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [tailwindcss(), sveltekit()],
  // gsap perlu ikut dibundel untuk SSR (gagal dimuat langsung di Vercel)
  ssr: { noExternal: ['gsap'] }
});
