import { getDispatches } from '@/lib/getDispatches';
import Room from '@/components/Room';

// Revalidate this page so Notion updates surface without a redeploy.
export const revalidate = 60 * 5; // 5 minutes

export default async function Home() {
  const dispatches = await getDispatches();

  return (
    <main className="h-screen w-full overflow-hidden bg-black">
      <Room dispatches={dispatches} />
    </main>
  );
}
