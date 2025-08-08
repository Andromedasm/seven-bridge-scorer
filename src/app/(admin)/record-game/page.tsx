// src/app/(admin)/record-game/page.tsx
'use client';

import { useState, useEffect, useCallback } from 'react'; // 【修改】: 引入 useCallback
import { getPlayers, recordGameResult } from '@/lib/actions';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { GameResultForm } from '@/components/features/game/GameResultForm';
import { Player } from '@prisma/client';

export default function RecordGamePage() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [loading, setLoading] = useState(true);
  const [formKey, setFormKey] = useState(Date.now()); // 【修改】: 使用时间戳作为初始 key

  // 【修改】: 将数据获取逻辑封装到一个可重用的函数中
  const fetchPlayers = useCallback(async () => {
    setLoading(true);
    try {
      const fetchedPlayers = await getPlayers();
      setPlayers(fetchedPlayers);
    } catch (error) {
      console.error("Failed to fetch players:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  // 在组件首次加载时获取数据
  useEffect(() => {
    fetchPlayers();
  }, [fetchPlayers]);

  // 【修改】: 重新设计成功回调
  const handleFormSuccess = useCallback(() => {
    // 1. 强制重置表单组件
    setFormKey(Date.now()); // 使用当前时间戳确保 key 总是唯一的

    // 2. (可选但推荐) 重新获取玩家列表，以防有变动
    // fetchPlayers(); 
    // 注意：如果玩家列表不经常变动，可以注释掉上面这行以减少不必要的请求。
    // 但保留它可以确保数据的一致性。
  }, []); // 【修改】: 移除 fetchPlayers 依赖，因为它已用 useCallback 包装

  if (loading && players.length === 0) { // 【修改】: 优化 loading 条件
    return (
      <Card>
        <CardHeader>
          <CardTitle>记录新对局</CardTitle>
        </CardHeader>
        <CardContent>
          <p>正在加载玩家列表...</p>
        </CardContent>
      </Card>
    );
  }

  if (!loading && players.length < 4) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>无法记录对局</CardTitle>
        </CardHeader>
        <CardContent>
          <p>玩家数量不足4人，请先在“玩家管理”页面添加更多玩家。</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>记录新对局</CardTitle>
      </CardHeader>
      <CardContent>
        <GameResultForm
          key={formKey}
          players={players}
          recordGameResult={recordGameResult}
          onSuccess={handleFormSuccess}
        />
      </CardContent>
    </Card>
  );
}

