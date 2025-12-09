// src/components/features/scoreboard/ScoreboardClient.tsx
'use client';

import { useState } from 'react';
import useSWR from 'swr';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

function getRankBadge(rank: number) {
  const medals = ['🥇', '🥈', '🥉', '🤡'];
  if (rank < 4) {
    // 【修改】: 增大奖牌尺寸
    return <span className="text-4xl md:text-5xl">{medals[rank]}</span>;
  }
  // This part is for more than 4 players, but we'll keep it for robustness
  return <span className="text-2xl md:text-3xl text-gray-500">{rank + 1}</span>;
}

function getRowClass(rank: number) {
  switch (rank) {
    case 0: return 'bg-yellow-500/20 hover:bg-yellow-500/30';
    case 1: return 'bg-gray-400/20 hover:bg-gray-400/30';
    case 2: return 'bg-orange-600/20 hover:bg-orange-600/30';
    default: return 'hover:bg-gray-700/50';
  }
}

type ScoreboardData = {
  id: string;
  name: string;
  totalScore: number;
  gamesPlayed: number;
}[];

export function ScoreboardClient({ initialData }: { initialData: ScoreboardData }) {
  const [period, setPeriod] = useState<'all' | 'today'>('all');
  const { data: scoreboard, error } = useSWR<ScoreboardData>(
    `/api/scoreboard?period=${period}`,
    fetcher,
    { 
      refreshInterval: 5000,
      fallbackData: period === 'all' ? initialData : undefined
    }
  );

  const lastUpdated = new Date();

  return (
    <>
      <header className="text-center mb-8">
        {/* 【修改】: 文本翻译 */}
        <h1 className="text-5xl md:text-7xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 via-gray-300 to-orange-500">
          Seven Bridge Scoreboard
        </h1>
        <div className="flex justify-center gap-4 my-4">
          {/* 【修改】: 文本翻译 */}
          <Button onClick={() => setPeriod('all')} variant={period === 'all' ? 'default' : 'outline'}>All-Time</Button>
          <Button onClick={() => setPeriod('today')} variant={period === 'today' ? 'default' : 'outline'}>Today's Ranking</Button>
        </div>
        <p className="text-gray-400 mt-2">
          {/* 【修改】: 文本翻译 */}
          Last Updated: {lastUpdated.toLocaleTimeString()}
        </p>
      </header>

      <div className="flex-grow">
        {/* 【修改】: 文本翻译 */}
        {error && <p className="text-center text-red-500">Failed to load data...</p>}
        {!scoreboard ? (
          <p className="text-center text-gray-400">Loading...</p>
        ) : scoreboard.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <p className="text-2xl text-gray-500">
              {period === 'today' ? 'No games recorded today.' : 'No player data available.'}
            </p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="border-gray-700 hover:bg-gray-800">
                {/* 【修改】: 文本翻译和样式调整 */}
                <TableHead className="w-[100px] text-xl text-gray-300">Rank</TableHead>
                <TableHead className="text-xl text-gray-300">Player</TableHead>
                <TableHead className="text-xl text-gray-300 text-center">Games</TableHead>
                <TableHead className="text-xl text-gray-300 text-right">Total Score</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {scoreboard.map((player, index) => (
                <TableRow key={player.id} className={cn("border-gray-800 transition-colors", getRowClass(index))}>
                  {/* 【修改】: 增加垂直内边距以提高行高 */}
                  <TableCell className="font-bold py-6">{getRankBadge(index)}</TableCell>
                  {/* 【修改】: 增加垂直内边距和字体大小 */}
                  <TableCell className="text-4xl md:text-5xl font-semibold text-white py-6">{player.name}</TableCell>
                  {/* 【修改】: 增加垂直内边距和字体大小 */}
                  <TableCell className="text-2xl md:text-3xl text-center font-mono text-gray-300 py-6">{player.gamesPlayed}</TableCell>
                  {/* 【修改】: 增加垂直内边距和字体大小 */}
                  <TableCell className="text-5xl md:text-6xl text-right font-bold font-mono py-6" style={{ color: player.totalScore > 0 ? '#4ade80' : player.totalScore < 0 ? '#f87171' : '#9ca3af' }}>
                    {player.totalScore > 0 ? `+${player.totalScore}` : player.totalScore}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>
    </>
  );
}

