// =====================================================================
//  Versi portofolio: data dibekukan (snapshot) supaya website tetap tampil
//  tanpa server Go + MySQL. Aktif hanya kalau env API_SNAPSHOT=1 (Vercel).
//  Datanya ada di snapshot.json (dibuat sekali lewat perintah pengambil data).
// =====================================================================
import type { ApiEnvelope, Meta } from '$lib/types';

const files = import.meta.glob('./snapshot.json', { eager: true, import: 'default' }) as Record<string, Record<string, unknown>>;
const data = (Object.values(files)[0] ?? {}) as Record<string, unknown>;

export const hasSnapshot = Object.keys(data).length > 0;

type Item = { title?: string; excerpt?: string; summary?: string };

export function snapshotRequest<T>(path: string): ApiEnvelope<T> | null {
  const url = new URL(path, 'http://snapshot.local');

  // Daftar berita: halaman & pencarian dihitung dari daftar lengkap
  if (url.pathname === '/articles') {
    const all = (data.__articles ?? []) as Item[];
    const page = Math.max(1, Number(url.searchParams.get('page')) || 1);
    const perPage = Math.max(1, Number(url.searchParams.get('per_page')) || 10);
    const q = (url.searchParams.get('search') ?? '').trim().toLowerCase();
    const list = q ? all.filter((a) => [a.title, a.excerpt, a.summary].join(' ').toLowerCase().includes(q)) : all;
    const meta: Meta = { page, per_page: perPage, total: list.length, total_pages: Math.ceil(list.length / perPage) };
    return { status: true, message: 'OK', data: list.slice((page - 1) * perPage, page * perPage) as T, meta };
  }

  const hit = data[path] ?? data[url.pathname + url.search] ?? data[url.pathname];
  return (hit ?? null) as ApiEnvelope<T> | null;
}
