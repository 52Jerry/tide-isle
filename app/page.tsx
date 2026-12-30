import { redirect } from 'next/navigation';

type HomeSearch = Record<string, string | string[] | undefined>;

export default async function Home({ searchParams }: { searchParams: Promise<HomeSearch> }) {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(await searchParams)) {
    if (value !== undefined) {
      for (const entry of Array.isArray(value) ? value : [value]) query.append(key, entry);
    }
  }
  const previousIsland = query.has('puzzle') || query.has('content') || query.has('hall') || query.get('from') === 'hall';
  const path = previousIsland ? '/explore.html' : '/pet-island.html';
  redirect(query.size ? `${path}?${query}` : path);
}
