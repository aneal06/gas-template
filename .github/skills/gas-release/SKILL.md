---
name: gas-release
description: Google Apps Scriptプロジェクトのバージョン作成とデプロイを行います。claspを利用したバージョン管理、デプロイメントの作成を支援します。
---

# GAS リリース管理 (GAS Release Management)

## 概要

このスキルは、`clasp` を使用した Google Apps Script プロジェクトのリリースプロセス（バージョン作成、デプロイ）をガイドします。

## ワークフロー

### 1. コードの準備

最新のコードがGASにプッシュされているか確認してください。

```bash
yarn push
```

### 2. バージョン作成 (Create Version)

変更内容に名前を付けて、新しいバージョンを作成します。

```bash
yarn version "バージョン名/変更概要"
```

### 3. デプロイメントの確認 (Check Deployments)

現在のデプロイ状況を確認します。

```bash
yarn deploy --list
```

### 4. デプロイ (Deploy)

特定のDeployment IDに対して、新しいバージョンを適用するか、新規デプロイメントを作成します。

#### パターン A: 新規デプロイ

```bash
yarn deploy --description "デプロイ説明"
```

#### パターン B: 既存デプロイメントの更新

特定のDeployment IDを指定して更新します。

```bash
yarn deploy --deploymentId <DEPLOYMENT_ID> --versionNumber <VERSION_NUMBER> --description "デプロイ説明"
```

## 参考

- `yarn versions`: 作成済みのバージョン一覧を表示します。
- `yarn undeploy`: デプロイメントを削除します。
