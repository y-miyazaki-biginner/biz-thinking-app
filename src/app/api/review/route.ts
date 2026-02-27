import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { apiKey, model, systemPrompt, userPrompt } = await request.json();

    if (!apiKey) {
      return NextResponse.json({ error: 'APIキーが設定されていません' }, { status: 400 });
    }

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: model || 'gpt-4o-mini',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        temperature: 0.3,
        max_tokens: 1500,
        response_format: { type: 'json_object' },
      }),
    });

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      if (response.status === 401) {
        return NextResponse.json({ error: 'APIキーが正しくありません' }, { status: 401 });
      }
      if (response.status === 429) {
        return NextResponse.json({ error: 'リクエスト制限に達しました。しばらくお待ちください' }, { status: 429 });
      }
      return NextResponse.json(
        { error: err.error?.message || '評価の生成に失敗しました' },
        { status: response.status }
      );
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;

    if (!content) {
      return NextResponse.json({ error: '評価結果が空でした' }, { status: 500 });
    }

    const parsed = JSON.parse(content);
    return NextResponse.json(parsed);
  } catch {
    return NextResponse.json({ error: '評価の生成中にエラーが発生しました' }, { status: 500 });
  }
}
