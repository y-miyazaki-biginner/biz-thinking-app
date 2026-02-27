import { NewsArticle, TrainingAnswers, ReviewResult } from './types';

const SYSTEM_PROMPT = `あなたはビジネス思考力を鍛えるトレーニングアプリの評価AIです。
ユーザーがニュース記事を読み、3つの質問に回答しました。
以下の3つの観点でユーザーの回答を評価してください。

## 評価軸（各1〜5点）

### 1. 要点把握力
- 記事の核心を正確に捉えているか
- 表面的な情報ではなく、本質的な問題を理解しているか
- 1点: 的外れ / 2点: 表面的 / 3点: 概ね正確 / 4点: 核心を捉えている / 5点: 深い洞察がある

### 2. 論理性
- 因果関係が明確か
- 根拠に基づいた論理展開ができているか
- 飛躍や矛盾がないか
- 1点: 論理破綻 / 2点: 飛躍あり / 3点: 概ね論理的 / 4点: 一貫した論理 / 5点: 緻密な論理構成

### 3. ビジネス視点
- 経営者・意思決定者の視点で考えられているか
- 市場、競合、顧客、収益などのビジネス要素を考慮しているか
- 実行可能性のある提案か
- 1点: ビジネス観点なし / 2点: 一面的 / 3点: 基本的な視点あり / 4点: 多角的 / 5点: 戦略的思考

## 出力形式
必ず以下のJSON形式で回答してください。日本語で記述してください。

{
  "keyPointComprehension": {
    "score": <1-5の整数>,
    "feedback": "<具体的なフィードバック。良い点と改善点を含める>"
  },
  "logicalThinking": {
    "score": <1-5の整数>,
    "feedback": "<具体的なフィードバック>"
  },
  "businessPerspective": {
    "score": <1-5の整数>,
    "feedback": "<具体的なフィードバック>"
  },
  "missedPerspectives": [
    "<ユーザーが見落としている視点1>",
    "<ユーザーが見落としている視点2>"
  ],
  "encouragement": "<ポジティブな締めのメッセージ>"
}`;

function buildUserPrompt(article: NewsArticle, answers: TrainingAnswers): string {
  return `## 記事情報
タイトル: ${article.title}
概要: ${article.description}
出典: ${article.source}

## ユーザーの回答

### Q1: この記事の要点は？
${answers.keyPoint}

### Q2: So What? ビジネスへの影響は？
${answers.businessImpact}

### Q3: あなたが意思決定者ならどうする？理由は？
${answers.decision}

上記の評価基準に従い、JSON形式で評価結果を出力してください。`;
}

export async function getReview(
  apiKey: string,
  article: NewsArticle,
  answers: TrainingAnswers,
  model: string = 'gpt-4o-mini'
): Promise<ReviewResult> {
  const response = await fetch('/api/review', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      apiKey,
      model,
      systemPrompt: SYSTEM_PROMPT,
      userPrompt: buildUserPrompt(article, answers),
    }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.error || 'レビューの取得に失敗しました');
  }

  const data = await response.json();

  const overallScore = Math.round(
    ((data.keyPointComprehension?.score || 1) +
      (data.logicalThinking?.score || 1) +
      (data.businessPerspective?.score || 1)) / 3 * 10
  ) / 10;

  return {
    keyPointComprehension: data.keyPointComprehension,
    logicalThinking: data.logicalThinking,
    businessPerspective: data.businessPerspective,
    overallScore,
    missedPerspectives: data.missedPerspectives || [],
    encouragement: data.encouragement || '',
  };
}
