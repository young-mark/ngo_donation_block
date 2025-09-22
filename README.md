# NGO寄付ブロック（Gutenberg/ブロックエディタ　プラグイン）

このプラグインは、NGO・慈善団体向けの寄付オプションを表示するための **Gutenberg ブロック**です。  
エディター内での設定に基づいて、各支払い方法の表示を切り替えることができます。

それぞれの支払い方法には、専用のリンクやアカウント情報を設定可能です。

---

## 主な機能

- 複数の支払い方法に対応（切り替え可能）：
  - 銀行振込
  - クレジットカード
  - モバイル決済 (PayPaay, PayPal, ApplePay)
- 各支払い方法に専用のアカウント情報やリンクを設定可能
- WordPress ブロックエディターから簡単に設定
- スタイル付きでレスポンシブ対応

---

## 今後の追加予定機能

- カスタマイズ可能な **銀行口座カスタム投稿タイプ**
- 独自の **デジタルウォレット支払い方法** の追加
- フロントエンド連携のための REST API 対応
- 多言語対応（i18n）

---

## 使い方について

1. このリポジトリをクローンまたはダウンロード：

   ```bash
   git clone https://github.com/young-mark/ngo-donation-block.git
   ```

2. ディレクトリに移動：

   ```bash
   cd ngo-donation-block
   ```

3. 環境変数の設定（.env ファイル）

   このプロジェクトでは、Docker および WordPress の設定に `.env` ファイルを使用します。  
   まずは、以下の手順で `.env` ファイルを準備してください：

   #### 1. `.env.example` をコピーして `.env` にリネーム

   ```bash
   cp .env.example .env
   ```

   #### 2. `.env` ファイルの内容を必要に応じて編集

   ```env
   # DB設定変数
   DB_HOST=mysql
   DB_NAME=wordpress_db
   DB_USER=user
   DB_PASS=password

   # WordPress debug mode（true または false）
   WP_DEBUG=false
   ```

   ※ 本番環境では、適切な強度のあるパスワードとユーザー名を設定してください。

   ---

   ### 補足

   - `.env.example` はサンプルファイルです。Git にコミットされています。
   - `.env` はあなた自身の環境用ファイルで、通常 `.gitignore` に含めてリポジトリに含めません。

4. Docker でローカル開発環境を起動：

   ```bash
   docker compose up
   ```

5. ブラウザで WordPress にアクセス：  
   `http://localhost:8080`（または `docker-compose.yml` に指定されたポート）

6. WordPress にログインし、新規投稿を作成

7. ブロックエディター内で **「Ngo Donation Block」** を追加

8. 寄付方法を設定し、公開！

---


## ブロック属性の概要

| 属性名             | タイプ     | 説明                                      |
|--------------------|------------|-------------------------------------------|
| `projectName`      | 文字列     | 寄付セクションのタイトル                  |
| `imageUrl`         | 文字列     | 表示されるイメージ画像のURL               |
| `accountsBank`     | 配列       | 銀行口座の情報リスト                      |
| `enablePayPal`     | 真偽値     | PayPal 支払いの有効／無効                 |
| `accountPayPal`    | 文字列     | PayPal アカウントまたはリンク             |
| ...                | ...        | その他の属性は `block.json` を参照         |

---

## 開発情報

このプラグインは、[@wordpress/create-block](https://developer.wordpress.org/block-editor/reference-guides/packages/packages-create-block/) ツールを使用してスキャフォールディングされています。

ビルドや開発モードで起動するには：

```bash
npm install
npm run start
```

---

## 🪪 ライセンス

MITライセンス — 商用・非商用問わず自由に使用・改変可能です。
