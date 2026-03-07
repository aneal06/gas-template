---
name: gas-init
description: Google Apps Scriptプロジェクトの環境構築・初期化を行います。claspのログイン、プロジェクトの作成・紐付け、依存関係のセットアップを支援します。
---

# GAS 環境構築 (GAS Initialization)

## 概要

このスキルは、`clasp` と `yarn` を使用した Google Apps Script 開発環境のセットアップ手順をガイドします。

## ワークフロー

### 1. 依存関係の確認 (Dependency Check)

まず、必要なパッケージがインストールされているか確認します。

```bash
yarn install
```

### 2. 認証 (Authentication)

`clasp` の認証状態を確認し、未認証の場合はログインを促します。

```bash
yarn login
```

### 3. プロジェクトセットアップ (Project Setup)

ユーザーに **新規プロジェクト作成** か **既存プロジェクトのクローン** かを確認してください。

#### パターン A: 新規プロジェクト作成

プロジェクト名をユーザーに尋ね、作成コマンドを実行します。

```bash
yarn create --title "プロジェクト名" --type standalone
```

*補足: ユーザーの希望に応じて `--type` は `sheets`, `docs`, `slides`, `forms` に変更可能です。*

#### パターン B: 既存プロジェクトのクローン

スクリプトIDをユーザーに尋ね、クローンコマンドを実行します。

```bash
yarn clone <SCRIPT_ID>
```

### 4. 設定確認 (Configuration Check)

`.clasp.json` が正しく生成されたか確認します。
また、`.gitignore` に以下の重要なファイルが含まれているか確認し、不足していれば追加を提案してください。

- `node_modules/`
- `.DS_Store`
- `.clasp.json` (個人利用の場合は除外推奨、チーム開発の場合は管理方針をユーザーに確認)

## 検証 (Validation)

セットアップ完了後、正しく接続できているか検証します。

```bash
yarn pull
```

エラーが出なければ、環境構築は完了です。
