// src/app/(main)/scoreboard/page.tsx
import { getScoreboardData } from '@/lib/actions';
import { ScoreboardClient } from '@/components/features/scoreboard/ScoreboardClient';

export const dynamic = 'force-dynamic';

export default async function ScoreboardPage() {
  // Pre-fetch initial data on the server for fast first load
  const initialData = await getScoreboardData('all');

  return (
    <div className="p-4 md:p-8 lg:p-12 min-h-screen flex flex-col">
      <ScoreboardClient initialData={initialData} />
      {/* 【修改】: 文本翻译 */}
      <footer className="text-center text-gray-600 mt-8">
        <p>Manage players and games by visiting <code className="bg-gray-800 px-2 py-1 rounded">/manage-players</code> on your phone.</p>
      </footer>
    </div>
  );
}

