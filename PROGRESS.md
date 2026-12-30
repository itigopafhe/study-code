# 制作進捗管理・小分け執筆計画・通しテスト手順

本ドキュメントは、『ソフトウェア開発総合技術教科書』全7巻・全51章の執筆ステータス、小分け執筆セッションの計画、および最初に行う最小単位の通しテスト（`V1-C01`）の検証項目を管理します。

---

## 1. 全体サマリーとステータス定義

### ステータス定義
- **未着手**：設計完了（`curriculum-and-roadmap.md` 確定済）。執筆・事前調査はこれから。
- **調査中**：公式仕様書・最新動向（2026年12月以降の差分含む）の事前調査を実施中。
- **執筆中**：`guidelines.md` のステップ式フォーマットに基づき本文および図解を作成中。
- **検証済**：執筆後品質チェックリスト（技術的正確性・コード・整合性・HTML/PDF表示）を通過。
- **完了**：GitHub 原本へ反映・HTMLビルドおよび必要に応じたPDF出力・Drive同期まで完了。

### 現在の進捗サマリー（第0工程 完了時点）
- **第0工程（設計基盤4ファイル）**：完了（`README.md`, `curriculum-and-roadmap.md`, `guidelines.md`, `PROGRESS.md`）
- **本文全51章（うち既存Git統合ハブ1章）**：未着手 49 / 調査中 0 / 執筆中 0 / 検証済 2 / 完了 0

---

## 2. 全巻・全章の進捗管理テーブル（全51章）

※「事前調査」欄の `必須` は、`guidelines.md` セクション5で指定した「執筆直前の最新仕様調査が必要な領域」に該当する章を示します。

### 第0巻：全体ロードマップ・学習体系・開発の全体像（3章）

| 章番号 | ファイル名 | 章タイトル | 重要度 | 難易度 | 事前調査 | フェーズ | ステータス | 備考 |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **V0-C01** | `vol00-overview/ch01-how-software-works.md` | ソフトウェア開発の全体像（アイデアから本番運用まで） | 必須 | 初級 | 標準 | Phase 2 | 未着手 | 全巻導入 |
| **V0-C02** | `vol00-overview/ch02-learning-strategy-and-ai.md` | AI時代における技術学習法と本書の使い方 | 必須 | 初級 | 標準 | Phase 2 | 未着手 | |
| **V0-C03** | `vol00-overview/ch03-platform-landscape.md` | プラットフォーム選定の基礎（Web・モバイル・デスクトップの特性比較） | 重要 | 初級 | 標準 | Phase 2 | 未着手 | |

### 第1巻：コンピュータとOS・ネットワーク・プログラミング基礎（8章）

| 章番号 | ファイル名 | 章タイトル | 重要度 | 難易度 | 事前調査 | フェーズ | ステータス | 備考 |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **V1-C01** | `src/content/docs/learn/vol01/ch01-computer-architecture.md` | コンピュータの仕組み（CPU・メモリ・ストレージ・データ表現） | 必須 | 初級 | 標準 | **Phase 1** | 検証済 | **最小単位の通しテスト対象（実機表示・PDF確認待ち）** |
| **V1-C02** | `vol01-fundamentals/ch02-os-and-process.md` | OSの基礎（プロセス・スレッド・仮想メモリ・ファイルシステム） | 必須 | 中級 | 標準 | Phase 3 | 未着手 | |
| **V1-C03** | `vol01-fundamentals/ch03-network-basics.md` | インターネットとネットワークの基礎（階層モデル・IP・TCP/UDP・DNS） | 必須 | 初級 | 標準 | Phase 3 | 未着手 | |
| **V1-C04** | `vol01-fundamentals/ch04-http-and-tls.md` | Webを支えるプロトコル（HTTP/1.1〜HTTP/3・TLS/暗号化・WebSocket） | 必須 | 中級 | **必須** | Phase 4 | 未着手 | HTTP/3・WebTransport確認 |
| **V1-C05** | `vol01-fundamentals/ch05-programming-basics.md` | プログラミングの普遍的原理（変数・制御構造・関数・スコープ・実行モデル） | 必須 | 初級 | 標準 | Phase 4 | 未着手 | |
| **V1-C06** | `vol01-fundamentals/ch06-data-structures-algorithms.md` | データ構造とアルゴリズムの基礎（計算量・配列・ハッシュ・木・探索とソート） | 重要 | 中級 | 標準 | Phase 5 | 未着手 | |
| **V1-C07** | `vol01-fundamentals/ch07-paradigms-and-types.md` | プログラミングパラダイムと型システム（手続き型・OOP・関数型・静的型付け） | 重要 | 中級 | 標準 | Phase 5 | 未着手 | |
| **V1-C08** | `vol01-fundamentals/ch08-concurrency-and-async.md` | 並行処理と非同期プログラミングの原理（イベントループ・スレッド・排他制御） | 発展 | 上級 | 標準 | Phase 5 | 未着手 | |

### 第2巻：HTML・CSS・JavaScript・TypeScript・フロントエンド開発（7章）

| 章番号 | ファイル名 | 章タイトル | 重要度 | 難易度 | 事前調査 | フェーズ | ステータス | 備考 |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **V2-C01** | `src/content/docs/learn/vol02/ch01-browser-rendering.md` | ブラウザの動作原理とHTMLの構造設計（DOM・セマンティクス・アクセシビリティ） | 必須 | 初級 | 標準 | Phase 6 | 検証済 | 2026-12-30公開（ステップ式） |
| **V2-C02** | `vol02-frontend/ch02-css-layout-and-design.md` | CSSの仕組みとレイアウト設計（ボックスモデル・Flexbox/Grid・カスケード・レスポンシブ） | 必須 | 初級 | **必須** | Phase 6 | 未着手 | CSS Baseline状況確認 |
| **V2-C03** | `vol02-frontend/ch03-javascript-core.md` | JavaScriptの言語仕様と実行モデル（プロトタイプ・クロージャ・非同期Promise/async-await） | 必須 | 初級 | 標準 | Phase 7 | 未着手 | |
| **V2-C04** | `vol02-frontend/ch04-dom-and-web-apis.md` | DOM操作・イベントモデル・ブラウザWeb API（Fetch・Storage・History等） | 必須 | 初級 | 標準 | Phase 7 | 未着手 | |
| **V2-C05** | `vol02-frontend/ch05-typescript-fundamentals.md` | TypeScriptの型システムと安全な設計（型推論・ジェネリクス・型絞り込み・構造的部分型） | 必須 | 中級 | **必須** | Phase 8 | 未着手 | TS 7系最新仕様確認 |
| **V2-C06** | `vol02-frontend/ch06-modern-frontend-architecture.md` | モダンフロントエンドの仕組み（コンポーネント設計・状態管理・ルーティング・SSR/CSR） | 重要 | 中級 | **必須** | Phase 8 | 未着手 | React/Next.js等最新動向確認 |
| **V2-C07** | `vol02-frontend/ch07-frontend-performance-a11y.md` | フロントエンドのパフォーマンス最適化とWeb標準（Core Web Vitals・バンドル・WAI-ARIA） | 発展 | 上級 | **必須** | Phase 8 | 未着手 | CWV・Wasm最新状況確認 |

### 第3巻：バックエンド開発・API・データベース・認証・認可・セキュリティ（7章）

| 章番号 | ファイル名 | 章タイトル | 重要度 | 難易度 | 事前調査 | フェーズ | ステータス | 備考 |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **V3-C01** | `vol03-backend-security/ch01-backend-architecture.md` | バックエンドの役割とサーバーサイド実行モデル（リクエスト処理・ミドルウェア・ランタイム比較） | 必須 | 初級 | **必須** | Phase 9 | 未着手 | Node.js LTS/Bun/Deno最新状況 |
| **V3-C02** | `vol03-backend-security/ch02-api-design.md` | Web API設計の原則（REST・OpenAPI・GraphQL・gRPC・エラー設計とバージョニング） | 必須 | 中級 | 標準 | Phase 9 | 未着手 | |
| **V3-C03** | `vol03-backend-security/ch03-relational-database.md` | リレーショナルデータベースとSQLの原理（正規化・ERモデリング・インデックス・クエリ実行計画） | 必須 | 中級 | 標準 | Phase 10 | 未着手 | |
| **V3-C04** | `vol03-backend-security/ch04-transactions-and-nosql.md` | トランザクション・ACID特性とNoSQL/キャッシュ設計（分離レベル・ロック・KV/ドキュメントDB） | 重要 | 中級 | 標準 | Phase 10 | 未着手 | |
| **V3-C05** | `vol03-backend-security/ch05-authentication.md` | 認証の仕組み（パスワードハッシュ・セッション・JWT・MFA・Passkeys/WebAuthn） | 必須 | 中級 | **必須** | Phase 11 | 未着手 | Passkeys/WebAuthn最新確認 |
| **V3-C06** | `vol03-backend-security/ch06-authorization.md` | 認可とアクセス制御（RBAC/ABAC・OAuth 2.0/2.1・OpenID Connect・CORS/SOP） | 必須 | 中級 | **必須** | Phase 11 | 未着手 | OAuth 2.1 Draft/RFC化確認 |
| **V3-C07** | `vol03-backend-security/ch07-web-security.md` | Webアプリケーションセキュリティと脆弱性対策（OWASP Top 10・XSS/CSRF/SQLi・セキュア設計） | 必須 | 中級 | 標準 | Phase 11 | 未着手 | OWASP最新版確認 |

### 第4巻：開発環境・Git・設計・テスト・インフラ・CI/CD（8章）

| 章番号 | ファイル名 | 章タイトル | 重要度 | 難易度 | 事前調査 | フェーズ | ステータス | 備考 |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **V4-C01** | `vol04-engineering-ops/ch01-dev-environment-cli.md` | 開発環境とコマンドラインの基礎（シェル・VS Code・パッケージ管理・Linter/Formatter） | 必須 | 初級 | **必須** | Phase 12 | 未着手 | JS/Pythonツールチェーン確認 |
| **V4-C02** | `vol04-engineering-ops/ch02-git-and-team-workflow.md` | Gitとチーム開発（既存『Git技術教科書』統合ハブ章・レビュー・Issue/PR運用） | 必須 | 初級 | 標準 | Phase 12 | 未着手 | `external/git-textbook/` 統合 |
| **V4-C03** | `vol04-engineering-ops/ch03-software-engineering-process.md` | ソフトウェア開発工程と要件定義（アジャイル/ウォーターフォール・仕様策定・ドキュメント設計） | 重要 | 中級 | 標準 | Phase 13 | 未着手 | |
| **V4-C04** | `vol04-engineering-ops/ch04-software-architecture-design.md` | ソフトウェア設計とアーキテクチャ（凝集度と結合度・SOLID・レイヤード/クリーンアーキテクチャ・DDD入門） | 重要 | 中級 | 標準 | Phase 13 | 未着手 | |
| **V4-C05** | `vol04-engineering-ops/ch05-testing-and-qa.md` | ソフトウェアテストと品質管理（テストピラミッド・単体/結合/E2Eテスト・モック・TDD） | 必須 | 中級 | 標準 | Phase 13 | 未着手 | |
| **V4-C06** | `vol04-engineering-ops/ch06-containers-and-linux-ops.md` | Linux運用基礎とコンテナ技術（Dockerの仕組み・イメージ設計・Compose・仮想化との違い） | 重要 | 中級 | 標準 | Phase 14 | 未着手 | |
| **V4-C07** | `vol04-engineering-ops/ch07-cloud-and-infrastructure.md` | インフラとクラウドアーキテクチャ（IaaS/PaaS/Serverless・DNS/CDN/LB・IaC・可観測性） | 重要 | 上級 | 標準 | Phase 14 | 未着手 | |
| **V4-C08** | `vol04-engineering-ops/ch08-cicd-and-release.md` | CI/CDと安全なリリース運用（パイプライン設計・GitHub Actions・デプロイ戦略・ロールバック） | 重要 | 中級 | 標準 | Phase 14 | 未着手 | |

### 第5巻：スマートフォンアプリ開発・デスクトップアプリ開発（6章）

| 章番号 | ファイル名 | 章タイトル | 重要度 | 難易度 | 事前調査 | フェーズ | ステータス | 備考 |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **V5-C01** | `vol05-mobile-desktop/ch01-mobile-architecture.md` | スマートフォンアプリのアーキテクチャとOS制約（ライフサイクル・権限・オフライン・省電力） | 重要 | 中級 | 標準 | Phase 15 | 未着手 | |
| **V5-C02** | `vol05-mobile-desktop/ch02-ios-android-native.md` | ネイティブモバイル開発の基礎（iOS/SwiftUI・Android/Jetpack Composeの設計思想比較） | 参考 | 中級 | 標準 | Phase 15 | 未着手 | |
| **V5-C03** | `vol05-mobile-desktop/ch03-mobile-cross-platform.md` | クロスプラットフォームモバイル開発（Flutter・React Native・KMPの描画方式と選定基準） | 重要 | 中級 | **必須** | Phase 16 | 未着手 | Flutter/RN/KMP最新動向確認 |
| **V5-C04** | `vol05-mobile-desktop/ch04-mobile-distribution-ops.md` | モバイルアプリのビルド・署名・ストア公開と運用（App Store/Google Play審査・プッシュ通知・クラッシュ監視） | 重要 | 中級 | **必須** | Phase 16 | 未着手 | ストア審査要件確認 |
| **V5-C05** | `vol05-mobile-desktop/ch05-desktop-architecture.md` | デスクトップアプリ開発の仕組み（ネイティブ vs Electron vs Tauri・プロセス分離とIPC） | 重要 | 中級 | **必須** | Phase 17 | 未着手 | Electron/Tauri v2最新確認 |
| **V5-C06** | `vol05-mobile-desktop/ch06-desktop-packaging-security.md` | デスクトップアプリの配布・コード署名・自動更新とセキュリティ（サンドボックス・権限最小化） | 参考 | 上級 | **必須** | Phase 17 | 未着手 | OS署名・Notarization確認 |

### 第6巻：AI時代のソフトウェア開発と実践アプリケーション開発（12章）

| 章番号 | ファイル名 | 章タイトル | 重要度 | 難易度 | 事前調査 | フェーズ | ステータス | 備考 |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **V6-C01** | `vol06-ai-and-practice/ch01-llm-mechanics.md` | LLMの動作原理とAPI利用の基礎（トークン・コンテキストウィンドウ・構造化出力・コストとレイテンシ） | 必須 | 中級 | **必須** | Phase 18 | 未着手 | LLM API最新仕様確認 |
| **V6-C02** | `vol06-ai-and-practice/ch02-rag-and-context-engineering.md` | RAGとコンテキストエンジニアリング（埋め込み・ベクトル検索・チャンク設計・評価指標） | 重要 | 中級 | 標準 | Phase 18 | 未着手 | |
| **V6-C03** | `vol06-ai-and-practice/ch03-ai-agents-mcp-a2a.md` | AIエージェントとツール連携プロトコル（Tool Calling・MCP・A2A・状態管理とオーケストレーション） | 発展 | 上級 | **必須** | Phase 19 | 未着手 | MCP 2026-07-28以降・A2A確認 |
| **V6-C04** | `vol06-ai-and-practice/ch04-ai-assisted-engineering.md` | AIコーディングエージェント活用とレビュー判断力（Codex等の動作特性・仕様駆動開発・脆弱性とハルシネーションの検証） | 必須 | 中級 | **必須** | Phase 19 | 未着手 | AI開発ツール最新状況確認 |
| **V6-C05** | `vol06-ai-and-practice/ch05-ai-safety-evals-ops.md` | AIシステムの安全性・評価・運用（プロンプトインジェクション対策・Evals・ガードレール・プライバシー） | 発展 | 上級 | **必須** | Phase 19 | 未着手 | OWASP LLM・Evals手法確認 |
| **V6-C06** | `vol06-ai-and-practice/ch06-proj01-static-website.md` | 実践題材1：基本Webサイト（レスポンシブ・セマンティック・公開まで） | 必須 | 初級 | 標準 | Phase 20 | 未着手 | 実践7題材（1/7） |
| **V6-C07** | `vol06-ai-and-practice/ch07-proj02-db-webapp.md` | 実践題材2：DB利用Webアプリ（CRUD・データモデリング・トランザクション） | 必須 | 中級 | **必須** | Phase 20 | 未着手 | 実践7題材（2/7） |
| **V6-C08** | `vol06-ai-and-practice/ch08-proj03-auth-webapp.md` | 実践題材3：認証・認可付きWebアプリ（ログイン・権限管理・セキュリティ対策） | 必須 | 中級 | **必須** | Phase 21 | 未着手 | 実践7題材（3/7） |
| **V6-C09** | `vol06-ai-and-practice/ch09-proj04-external-api-app.md` | 実践題材4：外部API利用アプリ（非同期処理・レート制限・キャッシュ・エラー耐性） | 重要 | 中級 | 標準 | Phase 21 | 未着手 | 実践7題材（4/7） |
| **V6-C10** | `vol06-ai-and-practice/ch10-proj05-mobile-app.md` | 実践題材5：スマートフォンアプリ（クロスプラットフォーム設計・端末機能・オフライン対応） | 重要 | 中級 | **必須** | Phase 22 | 未着手 | 実践7題材（5/7） |
| **V6-C11** | `vol06-ai-and-practice/ch11-proj06-desktop-app.md` | 実践題材6：デスクトップアプリ（ローカルファイル連携・IPC・パッケージング） | 発展 | 中級 | **必須** | Phase 22 | 未着手 | 実践7題材（6/7） |
| **V6-C12** | `vol06-ai-and-practice/ch12-proj07-ai-powered-app.md` | 実践題材7：AI搭載アプリ（RAG/MCP活用・ストリーミングUI・評価と安全対策） | 重要 | 上級 | **必須** | Phase 23 | 未着手 | 実践7題材（7/7） |

---

## 3. 今後の小分け執筆フェーズ計画（全23フェーズ）

1回の執筆セッションで扱う章数を**1〜3章**に制限することで、解説の密度・コード例の検証品質・Mermaid図解の可読性を高く保ちます。また、変化の激しい領域を含むフェーズでは、執筆開始直前に事前調査ステップを組み込みます。

| フェーズ | 対象章 | 章数 | テーマ・目的 | 執筆直前の事前調査 |
| :--- | :--- | :---: | :--- | :--- |
| **Phase 1（通しテスト）** | `V1-C01` | 1 | **最小単位の通しテスト**：1章だけ執筆し、HTMLビルド・Mermaid描画・ブラウザPDF印刷・タブレット閲覧を検証し、設計書とビルド設定を確定する。 | 不要（普遍的原理） |
| **Phase 2** | `V0-C01`, `V0-C02`, `V0-C03` | 3 | 第0巻（全体像・学習法・プラットフォーム比較）の完成。 | 不要 |
| **Phase 3** | `V1-C02`, `V1-C03` | 2 | 第1巻（OS・ネットワーク基礎）。 | 不要 |
| **Phase 4** | `V1-C04`, `V1-C05` | 2 | 第1巻（HTTP/TLS・プログラミング普遍原理）。 | `V1-C04`（HTTP/3・WebTransport） |
| **Phase 5** | `V1-C06`, `V1-C07`, `V1-C08` | 3 | 第1巻完結（アルゴリズム・パラダイム/型・並行処理）。 | 不要 |
| **Phase 6** | `V2-C01`, `V2-C02` | 2 | 第2巻（ブラウザ描画・HTML・CSSレイアウト）。 | `V2-C02`（CSS Baseline状況） |
| **Phase 7** | `V2-C03`, `V2-C04` | 2 | 第2巻（JavaScript実行モデル・DOM/Web API）。 | 不要 |
| **Phase 8** | `V2-C05`, `V2-C06`, `V2-C07` | 3 | 第2巻完結（TypeScript・モダンFE・性能/A11y）。 | **必須**（TS 7系・React/Next.js・Wasm） |
| **Phase 9** | `V3-C01`, `V3-C02` | 2 | 第3巻（バックエンド実行モデル・Web API設計）。 | **必須**（Node.js LTS/Bun/Deno動向） |
| **Phase 10** | `V3-C03`, `V3-C04` | 2 | 第3巻（RDB/SQL・トランザクション/NoSQL）。 | 不要 |
| **Phase 11** | `V3-C05`, `V3-C06`, `V3-C07` | 3 | 第3巻完結（認証・認可・Webセキュリティ）。 | **必須**（OAuth 2.1・Passkeys・OWASP） |
| **Phase 12** | `V4-C01`, `V4-C02` | 2 | 第4巻（開発環境/CLI・**既存Git教科書統合ハブ章**）。 | `V4-C01`（ツールチェーン確認）、既存Git教科書リンク確認 |
| **Phase 13** | `V4-C03`, `V4-C04`, `V4-C05` | 3 | 第4巻（開発工程・ソフトウェア設計・テスト/QA）。 | 不要 |
| **Phase 14** | `V4-C06`, `V4-C07`, `V4-C08` | 3 | 第4巻完結（Linux/Docker・クラウド/インフラ・CI/CD）。 | 不要 |
| **Phase 15** | `V5-C01`, `V5-C02` | 2 | 第5巻（モバイルOS制約・iOS/Androidネイティブ比較）。 | 不要 |
| **Phase 16** | `V5-C03`, `V5-C04` | 2 | 第5巻（クロスプラットフォーム・ストア配布運用）。 | **必須**（Flutter/RN/KMP・ストア規約） |
| **Phase 17** | `V5-C05`, `V5-C06` | 2 | 第5巻完結（デスクトップ設計・配布/署名/安全）。 | **必須**（Electron/Tauri v2・OS署名） |
| **Phase 18** | `V6-C01`, `V6-C02` | 2 | 第6巻第1部（LLM原理・RAG/コンテキスト設計）。 | **必須**（LLM API最新仕様） |
| **Phase 19** | `V6-C03`, `V6-C04`, `V6-C05` | 3 | 第6巻第1部完結（エージェント/MCP/A2A・AI開発レビュー・安全/Evals）。 | **必須**（MCP・A2A・Codex・OWASP LLM） |
| **Phase 20** | `V6-C06`, `V6-C07` | 2 | 第6巻第2部（実践題材1：基本Webサイト、題材2：DB利用Webアプリ）。 | `V6-C07`（採用スタック安定版確認） |
| **Phase 21** | `V6-C08`, `V6-C09` | 2 | 第6巻第2部（実践題材3：認証付きWebアプリ、題材4：外部APIアプリ）。 | `V6-C08`（認証ライブラリ確認） |
| **Phase 22** | `V6-C10`, `V6-C11` | 2 | 第6巻第2部（実践題材5：スマホアプリ、題材6：デスクトップアプリ）。 | **必須**（採用クロスプラットフォームFW確認） |
| **Phase 23** | `V6-C12` | 1 | 第6巻第2部完結（実践題材7：AI搭載アプリ）および全巻最終リンク・整合性監査。 | **必須**（MCP/LLM SDK最新確認） |

---

## 4. 最小単位の通しテスト（Phase 1：`V1-C01`）チェック項目

本格的な量産執筆に入る前に、**第1巻 第1章（`src/content/docs/learn/vol01/ch01-computer-architecture.md`）のみ**を執筆し、「Markdown執筆 → HTML生成（Mermaid CDN） → PC/スマホ閲覧 → ブラウザPDF印刷 → タブレット書き込み確認」のエンドツーエンド工程を検証します。

### Step 1：リポジトリと最小ビルド基盤の準備
- [x] GitHub リポジトリ（`itigopafhe/study-code`）へ第0工程の設計書4ファイル（`README.md`, `curriculum-and-roadmap.md`, `guidelines.md`, `PROGRESS.md`）をコミットする。
- [x] `vol01-fundamentals/` ディレクトリおよび `build/` ディレクトリを作成する。
- [x] `build/template.html`（固定バージョンの Mermaid.js CDN 読み込み付き）、`build/print.css`（A4縦・余白・改ページ制御）、`build/build-html.mjs`（Markdown → HTML 変換）の最小版を用意する。

### Step 2：`V1-C01` 本文の執筆とフォーマット検証
- [x] `src/content/docs/learn/vol01/ch01-computer-architecture.md` を `guidelines.md` の冒頭メタデータ＋10項目＋`## 補足・Q&A` 構成で執筆する。
- [x] 理論中心の章の強弱ルール（2〜4項を手厚く、5項は2進数/UTF-8/浮動小数点誤差を確認する最小コード例）が機能しているか確認する。
- [x] 記憶階層（レジスタ/キャッシュ/RAM/SSD）とCPU命令実行サイクルの Mermaid 図を2枚（各10ノード以下）作成する。
- [ ] `guidelines.md` セクション7の「執筆後の品質チェックリスト」を全項目チェックする。

### Step 3：HTML出力と閲覧検証（PC・スマートフォン）
- [ ] `build/build-html.mjs` で `V1-C01` を HTML 化し、ローカルプレビューまたは GitHub Pages で開く。
- [ ] PC ブラウザ（Chrome/Safari/Edge 等）で Mermaid 図が構文エラーなく正常描画されることを確認する。
- [ ] ブラウザの開発者ツールまたは実機スマートフォン（幅 375px〜390px）で表示し、Mermaid 図の文字が潰れていないこと、テーブルやコードブロックが画面外へ崩れていないことを確認する。

### Step 4：PDF印刷とタブレット書き込み検証
- [ ] HTML 版をブラウザの「印刷 → PDFに保存」（A4縦、背景グラフィックあり）で出力する。
- [ ] 出力された PDF で、Mermaid 図が右端で見切れたり、ページの途中で分断されていないことを確認する。
- [ ] 見出しの直後に不自然な改ページが入っていないこと、長いコード行が途中で途切れていないことを確認する。
- [ ] 必要に応じてタブレット（GoodNotes / Apple Books 等）または Google Drive へ取り込み、文字サイズと書き込み余白が実用に耐えるか確認する。

### Step 5：振り返りと設計書へのフィードバック反映
- [ ] 通しテストで発見した課題（CSS調整、Mermaidノード数・改行ルール、章構成の過不足など）を `guidelines.md` に反映する。
- [ ] `PROGRESS.md` の `V1-C01` ステータスを `完了` に更新し、Phase 2（第0巻）の執筆へ進む。
