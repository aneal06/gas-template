---
name: gas-quality
description: Google Apps Scriptプロジェクトのコード品質をチェック・修正します。ESLintによる静的解析、Prettierによるフォーマット、テストの実行を支援します。
---

# GAS コード品質管理 (GAS Quality Control)

## 概要

このスキルは、Google Apps Script プロジェクトのコード品質を維持するためのツール（ESLint, Prettier）の実行をガイドします。

## ワークフロー

### 1. 静的解析 (Linting)

コードの潜在的な問題や、GAS固有のグローバル変数の誤用をチェックします。

```bash
yarn lint
```

### 2. 自動修正 (Auto-Fix)

Lintで検出された問題のうち、自動修正可能なものを修正します。

```bash
yarn lint:fix
```

### 3. コードフォーマット (Formatting)

Prettierを使用してコードスタイルを統一します。

```bash
yarn format
```

## 設定確認

もし `ESLint` や `Prettier` の設定を変更したい場合は、以下のファイルを編集してください。

- `eslint.config.mjs`: ESLint 設定 (GASプラグインの設定など)
- `.prettierrc` (もし存在すれば): Prettier 設定

## トラブルシューティング

- **`GoogleAppsScript is not defined` エラー**: `eslint-plugin-googleappsscript` が正しく設定されているか確認してください。
- **解析対象外ファイル**: `.eslintignore` または `eslint.config.mjs` の `ignores` 設定を確認してください。
