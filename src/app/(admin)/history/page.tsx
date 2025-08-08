// src/app/(admin)/history/page.tsx
import { getGameHistory } from '@/lib/actions';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { EditGameDialog } from '@/components/features/game/EditGameDialog'; // 【新增】: 引入编辑对局对话框

export const dynamic = 'force-dynamic';

function getMultiplierBadge(multiplier: number) {
    switch (multiplier) {
        case 2: return <Badge variant="default" className="bg-blue-500 hover:bg-blue-600">地和 x2</Badge>;
        case 3: return <Badge variant="default" className="bg-red-500 hover:bg-red-600">天和 x3</Badge>;
        default: return <Badge variant="secondary">普通 x1</Badge>;
    }
}

export default async function HistoryPage() {
  const games = await getGameHistory();

  return (
    <Card>
      <CardHeader>
        <CardTitle>对局历史</CardTitle>
      </CardHeader>
      <CardContent>
        {games.length === 0 ? (
          <p className="text-center text-gray-500">还没有任何对局记录。</p>
        ) : (
          <Accordion type="single" collapsible className="w-full">
            {games.map((game, index) => (
              <AccordionItem value={`item-${index}`} key={game.id}>
                <AccordionTrigger>
                  <div className="flex justify-between w-full pr-4 items-center">
                    <span>对局时间: {new Date(game.createdAt).toLocaleString()}</span>
                    {getMultiplierBadge(game.multiplier)}
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  {/* 【新增】: 在表格上方添加编辑按钮 */}
                  <div className="flex justify-end mb-4">
                    <EditGameDialog game={game} />
                  </div>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>排名</TableHead>
                        <TableHead>玩家</TableHead>
                        <TableHead className="text-right">得分</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {game.results.map(result => (
                        <TableRow key={result.id}>
                          <TableCell className="font-bold">{result.rank}</TableCell>
                          <TableCell>{result.player.name}</TableCell>
                          <TableCell className="text-right font-mono">{result.score * game.multiplier}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        )}
      </CardContent>
    </Card>
  );
}

