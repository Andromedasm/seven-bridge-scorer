// src/lib/actions.ts
'use server';

import { z } from 'zod';
import prisma from './db';
import { revalidatePath } from 'next/cache';
// 【修改】: 'redirect' 不再被 recordGameResult 使用，但其他地方可能需要，暂时保留
import { redirect } from 'next/navigation';

// --- Helper Functions ---

const getScoreForRank = (rank: number) => {
  switch (rank) {
    case 1: return 3;
    case 2: return 1;
    case 3: return -1;
    case 4: return -3;
    default: return 0;
  }
};


// --- Player Actions ---

const PlayerSchema = z.object({
  name: z.string().min(1, { message: '玩家姓名不能为空' }),
});

export async function createPlayer(prevState: any, formData: FormData) {
  const validatedFields = PlayerSchema.safeParse({
    name: formData.get('name'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    await prisma.player.create({
      data: {
        name: validatedFields.data.name,
      },
    });
    revalidatePath('/manage-players');
    return { message: '玩家创建成功' };
  } catch (e) {
    return { errors: { _form: ['该玩家已存在'] } };
  }
}

export async function getPlayers() {
  return await prisma.player.findMany({
    orderBy: { createdAt: 'desc' },
  });
}

export async function deletePlayer(id: string) {
  try {
    await prisma.player.delete({ where: { id } });
    revalidatePath('/manage-players');
    return { success: true, message: '玩家已删除' };
  } catch (error) {
    return { success: false, message: '删除失败' };
  }
}

// 【新增】: 修改玩家姓名的 Schema 和 Action
const UpdatePlayerSchema = z.object({
  id: z.string().cuid(),
  name: z.string().min(1, { message: '玩家姓名不能为空' }),
});

export async function updatePlayerName(prevState: any, formData: FormData) {
  const validatedFields = UpdatePlayerSchema.safeParse({
    id: formData.get('id'),
    name: formData.get('name'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }
  
  const { id, name } = validatedFields.data;

  try {
    await prisma.player.update({
      where: { id },
      data: { name },
    });
    revalidatePath('/manage-players');
    revalidatePath('/scoreboard'); // Revalidate scoreboard in case name is displayed
    revalidatePath('/history'); // Revalidate history as well
    return { success: true, message: '玩家姓名更新成功' };
  } catch (e) {
    // Handle unique constraint violation
    return { errors: { _form: ['该名称已被其他玩家使用'] } };
  }
}


// --- Game & Score Actions ---

const GameResultSchema = z.object({
  multiplier: z.coerce.number().min(1).max(3),
  player1: z.string().cuid(),
  player2: z.string().cuid(),
  player3: z.string().cuid(),
  player4: z.string().cuid(),
});

export async function recordGameResult(prevState: any, formData: FormData) {
  const rawData = {
    multiplier: formData.get('multiplier'),
    player1: formData.get('player1'),
    player2: formData.get('player2'),
    player3: formData.get('player3'),
    player4: formData.get('player4'),
  };

  const validatedFields = GameResultSchema.safeParse(rawData);

  if (!validatedFields.success) {
    return { errors: { _form: ['数据无效，请检查输入'] } };
  }

  const { multiplier, player1, player2, player3, player4 } = validatedFields.data;
  const players = [player1, player2, player3, player4];

  if (new Set(players).size !== 4) {
    return { errors: { _form: ['不能选择重复的玩家'] } };
  }

  try {
    await prisma.$transaction(async (tx) => {
      const game = await tx.game.create({
        data: { multiplier },
      });

      await tx.gameResult.createMany({
        data: [
          { gameId: game.id, playerId: player1, rank: 1, score: getScoreForRank(1) },
          { gameId: game.id, playerId: player2, rank: 2, score: getScoreForRank(2) },
          { gameId: game.id, playerId: player3, rank: 3, score: getScoreForRank(3) },
          { gameId: game.id, playerId: player4, rank: 4, score: getScoreForRank(4) },
        ],
      });
    });
  } catch (error) {
    console.error(error);
    return { errors: { _form: ['记录对局失败，请重试'] } };
  }

  revalidatePath('/scoreboard');
  revalidatePath('/history');
  
  // 【修改】: 移除 redirect，返回成功消息
  return { success: true, message: '对局记录成功！' };
}

// 【新增】: 修改对局历史的 Schema 和 Action
const UpdateGameSchema = z.object({
  gameId: z.string().cuid(),
  player1: z.string().cuid(),
  player2: z.string().cuid(),
  player3: z.string().cuid(),
  player4: z.string().cuid(),
});

export async function updateGameRanks(prevState: any, formData: FormData) {
  const validatedFields = UpdateGameSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    return { errors: { _form: ['提交的数据无效。'] } };
  }

  const { gameId, player1, player2, player3, player4 } = validatedFields.data;
  const players = [player1, player2, player3, player4];

  if (new Set(players).size !== 4) {
    return { errors: { _form: ['排名中的玩家不能重复。'] } };
  }

  try {
    await prisma.$transaction(async (tx) => {
      // Delete old results for this game
      await tx.gameResult.deleteMany({ where: { gameId } });

      // Create new results
      await tx.gameResult.createMany({
        data: [
          { gameId, playerId: player1, rank: 1, score: getScoreForRank(1) },
          { gameId, playerId: player2, rank: 2, score: getScoreForRank(2) },
          { gameId, playerId: player3, rank: 3, score: getScoreForRank(3) },
          { gameId, playerId: player4, rank: 4, score: getScoreForRank(4) },
        ],
      });
    });

    revalidatePath('/history');
    revalidatePath('/scoreboard');
    return { success: true, message: '对局排名更新成功！' };
  } catch (error) {
    console.error(error);
    return { errors: { _form: ['更新失败，请重试。'] } };
  }
}


// --- Data Fetching Functions ---

// 【修改】: 此函数已在你的旧文件中更新，保持不变
export async function getScoreboardData(period: 'all' | 'today' = 'all') {
  let dateFilter = {};
  if (period === 'today') {
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);
    dateFilter = { game: { createdAt: { gte: startOfToday } } };
  }

  const players = await prisma.player.findMany({
    include: {
      results: {
        where: dateFilter,
        include: {
          game: true,
        },
      },
    },
  });

  const scoreboard = players
    .map(player => {
      const totalScore = player.results.reduce((sum, result) => {
        return sum + (result.score * result.game.multiplier);
      }, 0);
      return {
        id: player.id,
        name: player.name,
        totalScore,
        gamesPlayed: player.results.length,
      };
    })
    .filter(p => p.gamesPlayed > 0 || period === 'all') 
    .sort((a, b) => b.totalScore - a.totalScore);

  return scoreboard;
}

export async function getGameHistory() {
    return await prisma.game.findMany({
        orderBy: { createdAt: 'desc' },
        include: {
            results: {
                orderBy: { rank: 'asc' },
                include: {
                    player: true,
                }
            }
        }
    });
}

