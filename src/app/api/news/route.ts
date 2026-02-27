import { NextResponse } from 'next/server';
import { fetchArticles } from '@/lib/rss';
import { NewsCategory } from '@/lib/types';

export const revalidate = 3600;

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const categoriesParam = searchParams.get('categories') || 'business';
  const categories = categoriesParam.split(',') as NewsCategory[];

  try {
    const articles = await fetchArticles(categories);
    return NextResponse.json({ articles });
  } catch {
    return NextResponse.json(
      { error: 'ニュースの取得に失敗しました', articles: [] },
      { status: 500 }
    );
  }
}
