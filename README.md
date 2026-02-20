# Google Apps Script Git 管理テンプレート

clasp（Google Apps Script CLI）を使って GAS プロジェクトをローカルで Git 管理するためのテンプレートリポジトリです。

## 必要なもの

- [Node.js](https://nodejs.org/) (npm が使える環境)
- Googleアカウント

## 初期セットアップ

### 1. clasp のインストール

```sh
npm install -g @google/clasp
```

### 2. Google アカウントでログイン

```sh
clasp login
```

ブラウザが開き、Google アカウントでの認証を求められます。

### 3. 新しい GAS プロジェクトを作成

```sh
clasp create --type standalone --title "プロジェクト名"
```

実行すると、`.clasp.json` に `scriptId` が自動的に設定されます。

> **既存プロジェクトに紐付ける場合**
> `.clasp.json` の `scriptId` を既存の GAS プロジェクトの ID に書き換えてください。

### 4. コードをプッシュ

```sh
clasp push
```

### 5. ブラウザで GAS エディタを開く

```sh
clasp open
```

## 開発ワークフロー

| 操作 | コマンド |
|------|---------|
| ローカル → GAS へ反映 | `clasp push` |
| GAS → ローカルへ反映 | `clasp pull` |
| ログを確認 | `clasp logs` |

## スクリプトプロパティの設定

API キーや URL などの秘匿情報はスクリプトプロパティで管理します。

1. GAS エディタ左サイドバーの「プロジェクトの設定」(歯車アイコン) をクリック
2. 「スクリプト プロパティ」セクションでキーと値を追加

スクリプト内では以下のように取得できます:

```js
const value = PropertiesService.getScriptProperties().getProperty('KEY_NAME');
```

## リポジトリ構成

```
.
├── appsscript.json       # GAS プロジェクト設定
├── .clasp.json           # clasp 設定 (scriptId を含む / .gitignore 推奨)
├── JapaneseHoliday.gs    # サンプル: 日本の祝日取得
└── README.md             # このファイル
```

> サンプルスクリプトの詳細は各ファイルのコメントを参照してください。
> Redash 連携スクリプトの詳細は [README_REDASH.md](README_REDASH.md) を参照してください。

## 参考リンク

- [clasp - Google Apps Script CLI](https://github.com/google/clasp)
- [Google Apps Script ドキュメント](https://developers.google.com/apps-script)
