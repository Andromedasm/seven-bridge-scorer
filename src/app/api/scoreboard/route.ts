// src/app/api/scoreboard/route.ts
import { getScoreboardData } from '@/lib/actions';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const period = searchParams.get('period') || 'all'; // 'all' or 'today'
    
    const data = await getScoreboardData(period as 'all' | 'today');
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch scoreboard data' }, { status: 500 });
  }
}

