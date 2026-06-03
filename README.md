# Community Engagement Bot 🤖

GitHub DiscussionsやIssuesでの質問対応・FAQ自動返信を行うボットです。

## 特徴
- 💬 **FAQ自動応答**: 定義されたキーワードに基づいて自動で回答を返信
- 📊 **アクティビティレポート**: 未回答の質問や活発なスレッドのウィークリーサマリーを生成
- 🤗 **ウェルカムメッセージ**: 初回コントリビューターへの自動挨拶

## 使い方

```yaml
name: Community Bot
on:
  discussion:
    types: [created, edited]
  issue_comment:
    types: [created]

jobs:
  engage:
    runs-on: ubuntu-latest
    steps:
      - uses: hihutuka/community-engagement-bot@v1
        with:
          github-token: ${{ secrets.GITHUB_TOKEN }}
          faq-path: '.github/faq.yml'
```

## ライセンス
MIT License
