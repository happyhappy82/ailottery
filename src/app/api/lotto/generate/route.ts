import { NextRequest, NextResponse } from 'next/server';
import { generateLottoSets } from '@/lib/number-generator';
import type { GenerateRequest, GenerateResponse } from '@/lib/types';

export async function POST(request: NextRequest) {
  try {
    const body: GenerateRequest = await request.json();

    if (!body.cards || body.cards.length === 0) {
      return NextResponse.json(
        { error: '최소 1장의 카드를 선택해주세요.' },
        { status: 400 }
      );
    }

    if (body.cards.length > 5) {
      return NextResponse.json(
        { error: '카드는 최대 5장까지 선택 가능합니다.' },
        { status: 400 }
      );
    }

    const count = Math.min(Math.max(body.count || 5, 1), 10);
    const sets = generateLottoSets(body.cards, count);

    const response: GenerateResponse = {
      sets,
      generatedAt: new Date().toISOString(),
    };

    return NextResponse.json(response);
  } catch {
    return NextResponse.json({ error: '번호 생성 오류' }, { status: 500 });
  }
}
