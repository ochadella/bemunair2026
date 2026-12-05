import nodeAdapter from '@sveltejs/adapter-node';
import vercelAdapter from '@sveltejs/adapter-vercel';

/** @type {import('@sveltejs/kit').Config} */
const config = {
  kit: {
    // Di Vercel pakai adapter-vercel, selain itu (Docker/VPS) tetap adapter-node
    adapter: process.env.VERCEL ? vercelAdapter() : nodeAdapter({ out: 'build' })
  }
};

export default config;
