// src/app/(admin)/manage-players/page.tsx
import { getPlayers, createPlayer, deletePlayer } from '@/lib/actions';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { PlayerForm } from '@/components/features/player/PlayerForm';
import { DeletePlayerButton } from '@/components/features/player/DeletePlayerButton';
import { EditPlayerDialog } from '@/components/features/player/EditPlayerDialog'; // 【新增】: 引入编辑对话框

export const dynamic = 'force-dynamic';

export default async function ManagePlayersPage() {
  const players = await getPlayers();

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>添加新玩家</CardTitle>
        </CardHeader>
        <CardContent>
          <PlayerForm createPlayer={createPlayer} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>玩家列表</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>姓名</TableHead>
                <TableHead>加入时间</TableHead>
                <TableHead className="text-right">操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {players.map((player) => (
                <TableRow key={player.id}>
                  <TableCell className="font-medium">{player.name}</TableCell>
                  <TableCell>{new Date(player.createdAt).toLocaleDateString()}</TableCell>
                  {/* 【修改】: 将单个按钮替换为包含编辑和删除的容器 */}
                  <TableCell className="text-right">
                    <div className="flex gap-2 justify-end">
                      <EditPlayerDialog player={player} />
                      <DeletePlayerButton id={player.id} deletePlayer={deletePlayer} />
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

