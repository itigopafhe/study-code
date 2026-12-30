# 執筆・調査・ビルド・品質管理ガイドライン

本ドキュメントは、『ソフトウェア開発総合技術教科書』を複数セッション・長期間にわたって小分け執筆・改訂する際、どの章をいつ書いても品質・文体・構造・技術的正確性が崩れないようにするための運用規約です。

---

## 1. 共通の執筆フォーマット（10項目＋章末Q&A）

すべての章は、冒頭に統一されたメタデータヘッダー（YAMLフロントマターまたはメタデータ表）を置き、以下の**基本10項目**と**章末の「補足・Q&A」エリア**で構成します。

### 冒頭メタデータ（必須テンプレート）
各章ファイルの先頭に以下を記述します（値は `curriculum-and-roadmap.md` と完全一致させること）。

```markdown
# 第X巻 第Y章：章タイトル

- **章ID**：`VX-CYY`
- **重要度**：必須 / 重要 / 発展 / 参考
- **難易度**：初級 / 中級 / 上級
- **前提知識**：`VA-CBB`（章タイトル）, ...
- **関連章**：`VC-CDD`（章タイトル）, ...
- **最終検証日**：YYYY-MM-DD（執筆または最新仕様確認日）
```

### 基本10項目の構成と役割

| 番号 | 見出し | 記載内容と目的 |
| :---: | :--- | :--- |
| 1 | `## 1. 概要` | この章で何を学び、読み終えると何ができるようになるか（学習目標と全体像を3〜5行で提示）。 |
| 2 | `## 2. 必要性と背景` | その技術や概念が存在する理由。登場前にどんな課題・限界があったかを歴史的・構造的背景から説明。 |
| 3 | `## 3. 基本概念` | 中核となる用語・モデル・構成要素を整理。単なる暗記リストにせず、概念間の関係を図解で示す。 |
| 4 | `## 4. 動作原理` | 内部で何が起きているか（データフロー、メモリ・通信・処理ステップ、状態遷移）を論理の飛躍なく解説。 |
| 5 | `## 5. 具体例・コード例` | 動作原理を体感できる最小限かつ実行可能なコード例・設定例・入出力例。動作前提（言語/バージョン）を必ず明記。 |
| 6 | `## 6. 他技術との関係` | 類似技術との違い、上位・下位レイヤーとの接続、代替手段を選定する際のトレードオフを比較。 |
| 7 | `## 7. 実践での利用` | 実務の設計・運用でどう使われるか。AIコーディングエージェントが生成したコードや設計をレビューする際の着眼点も含める。 |
| 8 | `## 8. 注意点・よくある間違い` | 初学者や実務で陥りやすい誤解、性能劣化・セキュリティ欠陥・障害につながるアンチパターンと回避策。 |
| 9 | `## 9. 発展的内容` | 必須範囲を超える深掘りトピック、仕様の細部、より高度な設計手法への橋渡し（深追いしすぎない）。 |
| 10 | `## 10. 理解度確認` | 暗記ではなく原理の理解と設計判断を問う確認問題（3〜5問）と、簡潔な解答・解説の指針。 |
| 末尾 | `## 補足・Q&A` | 学習中に出た疑問・追加説明を蓄積する専用エリア（初期執筆時は空のプレースホルダのみ設置）。 |

### 章の性質による強弱ルール（理論中心 vs 実装中心 vs 実践題材・ハブ章）

すべての項目を画一的な分量にする必要はありません。章の性質に応じて以下の通りメリハリをつけます（ただし見出し番号と構造自体は維持し、省略する場合は理由を1行で明記する）。

| 項目 | 理論中心の章（例：V1-C01, V1-C02, V4-C03, V4-C04） | 実装中心の章（例：V2-C02, V2-C04, V3-C03, V4-C06） | 実践題材（V6-C06〜C12） | 統合ハブ章（V4-C02） |
| :--- | :--- | :--- | :--- | :--- |
| **2. 必要性と背景 / 3. 基本概念** | **厚め**：課題設定と抽象モデルを丁寧に展開 | **標準**：実装判断に必要な最小限の背景に絞る | **要件定義・アーキテクチャ選定の根拠**として記述 | **全体におけるGit/チーム開発の位置づけ**を記述 |
| **4. 動作原理** | **最厚**：処理手順・状態遷移をMermaid図解で徹底解説 | **厚め**：コードの背後で何が動くかを明示 | **システム全体のデータフローと境界**を図解 | 既存Git教科書の該当章へ相対リンクで委譲 |
| **5. 具体例・コード例** | **軽め**：概念を確かめる疑似コード・トレース例・コマンド確認が中心 | **最厚**：最小実行例・アンチパターン対比・期待出力を網羅 | **最厚**：設計図・主要コード・テスト・設定の勘所を提示 | AI生成コードの差分レビューやIssue運用など**差分補完のみ**記述 |
| **7. 実践での利用 / 8. 注意点** | **厚め**：設計判断の基準と実務での失敗例 | **厚め**：実運用トラブル、セキュリティ・性能の罠 | **公開・運用・セキュリティ・AIレビュー確認**を詳述 | PRレビュー観点・チーム運用ルールを記述 |

### 重要度による解説の濃淡基準
- **必須**：全10項目を充実させ、理解度確認は5問程度（設計判断・コード読解問題を含む）を用意する。
- **重要**：実務でのトレードオフ（6・7・8）に重点を置き、理解度確認は3〜4問とする。
- **発展**：基礎章の復習は前提リンクに委ね、4（動作原理）・6（比較）・8（落とし穴）に紙幅を割く。
- **参考**：1〜4・6を中心に「選定判断と全体像の把握」ができる密度にとどめ、細部のAPI網羅は公式ドキュメントへの参照で代替する。

---

## 2. 追記・訂正ルール（章末「補足・Q&A」エリアとGitHub Issue運用）

学習中に生じた疑問や補足情報を本文の途中に無秩序へ差し込むと、説明の論理構造や難易度が崩れます。これを防ぐため、以下のルールを厳守します。

### 訂正と追記の振り分け基準
1. **本文の直接修正（訂正）**：誤字脱字、リンク切れ、事実誤認、仕様変更に伴う古い記述の更新、論理の飛躍の補修。
2. **章末 `## 補足・Q&A` への追記**：学習中に出た具体的な疑問、特定環境でのつまずき、他章との応用的な関連、発展的な「なぜ？」への回答。

### `## 補足・Q&A` エリアの記載フォーマット
各章の末尾に必ず以下を配置し、追記時は時系列（新しいものを下）で追加します。

```markdown
## 補足・Q&A

### Q1. [疑問の要約を1行で記述]（Issue #XX / YYYY-MM-DD）
- **背景**：どの見出し・どの箇所で生じた疑問か。
- **回答**：原理に基づく簡潔な回答（必要に応じて一次情報の出典を明記）。
- **関連**：`VX-CYY` 等への参照。
```

### GitHub Issue からの反映手順
1. **起票（学習時）**：スマホ・タブレット等から GitHub Issue を作成し、ラベル（`question` / `errata` / `spec-update`）と対象章ID（例：`[V1-C01]`）をタイトルに含める。
2. **検証（PC作業時）**：公式仕様書・公式ドキュメントで裏付けを取る。未確認の推測で追記しない。
3. **反映**：VS Code で該当 Markdown ファイルを編集（訂正または `## 補足・Q&A` へ追記）し、コミットメッセージに `Fixes #XX` を含める。
4. **本文への昇格ルール**：同じ論点に関する Q&A が蓄積したり、初学者全員がつまずく本質的な欠落だと判明した場合は、次回の章改訂時に本文へ統合し、Q&A 側には「本文 X.Y 節へ統合済」と記録して整理する。

---

## 3. 調査と出典のルール

### 情報源の優先順位
執筆および改訂時の調査は、以下の優先順位で一次情報を確認します。存在しない仕様や未確認の挙動を推測で書いてはいけません。

1. **Tier 1（最優先・一次仕様）**：標準化団体の仕様書（W3C、WHATWG、IETF RFC、ECMA International、ISO、Linux Foundation / AAIF 等）。
2. **Tier 2（公式ドキュメント）**：言語・OS・フレームワーク・クラウドベンダー・DB開発元が直接公開している公式リファレンスおよび公式リリースノート（MDN Web Docs を含む）。
3. **Tier 3（権威ある技術資料・ガイドライン）**：OWASP、IPA、NIST、主要開発元の公式エンジニアリングブログ、定番の計算機科学・ソフトウェア工学の教科書。
4. **Tier 4（補助的参照のみ）**：個人ブログ・技術解説記事・Q&Aサイト。**単独で事実の根拠にせず、必ず Tier 1〜2 で裏付けを取る**こと。

### 普遍的原理とバージョン依存仕様の明確な区別
本教科書では、読者が「10年後も通用する知識」と「数年で変わりうる知識」を見分けられるよう、以下の区別ルールを適用します。

- **普遍的原理**：本文の主軸として記述する（例：TCPのフロー制御、正規化理論、同一オリジンポリシー、依存性の逆転）。
- **バージョン依存・製品固有の仕様**：必ず対象バージョンと確認年月を明記し、Markdown の引用ブロック（Note形式）や専用小見出しで視覚的に分離する。
  - 記載例：`> **仕様・バージョン注記（2026年12月時点）**：以下は MCP 仕様 2026-07-28 時点の挙動に基づきます。最新仕様は公式ドキュメントを確認してください。`

### 出典の記載形式
各章の末尾（`## 補足・Q&A` の直前、または `## 10. 理解度確認` の直後）に `## 参考資料・公式仕様` セクションを設け、参照した一次情報を以下の形式で列挙します。

```markdown
## 参考資料・公式仕様
- IETF: *HTTP Semantics (RFC 9110)* — https://datatracker.ietf.org/doc/html/rfc9110 （参照日：YYYY-MM-DD）
- MDN Web Docs: *HTTP Overview* — https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview （参照日：YYYY-MM-DD）
```

---

## 4. 各分野で後続執筆時に参照すべき公式仕様書・公式ドキュメント一覧

後続の執筆フェーズでは、各巻・各分野の執筆時に以下の一次情報源を基準として参照します。

| 対象巻・分野 | 参照すべき公式仕様書・標準・公式ドキュメント |
| :--- | :--- |
| **第1巻：計算機・OS** | IEEE 754（浮動小数点規格）、Unicode Standard（The Unicode Consortium）、POSIX（IEEE Std 1003.1）、Linux man-pages（kernel.org）、Intel / Arm アーキテクチャリファレンス（概念参照用） |
| **第1巻：ネットワーク・HTTP/TLS** | IETF RFC 791/8200（IPv4/IPv6）、RFC 9293（TCP）、RFC 768（UDP）、RFC 1034/1035（DNS）、RFC 9110/9111/9112/9113/9114（HTTP Semantics・Caching・HTTP/1.1・HTTP/2・HTTP/3）、RFC 9000（QUIC）、RFC 8446（TLS 1.3）、RFC 6455（WebSocket） |
| **第2巻：HTML・CSS・ブラウザ** | WHATWG HTML Living Standard、WHATWG DOM / Fetch / URL Living Standards、W3C CSS Specifications（CSSWG）、W3C WAI-ARIA / WCAG 2.2、MDN Web Docs、web.dev（Core Web Vitals公式解説） |
| **第2巻：JavaScript・TypeScript・FE** | ECMA-262（ECMAScript Language Specification）、MDN JavaScript Reference、TypeScript Official Documentation（typescriptlang.org）、React / Vue / Next.js / Vite 各公式ドキュメント |
| **第3巻：バックエンド・API** | Node.js Official Docs、Python Docs、Go Docs、OpenAPI Specification（OpenAPI Initiative）、RFC 9457（Problem Details for HTTP APIs）、GraphQL Specification、gRPC Official Docs |
| **第3巻：データベース** | ISO/IEC 9075（SQL標準の概要）、PostgreSQL Official Documentation、SQLite Official Documentation、Redis / Valkey 公式ドキュメント、MongoDB Official Documentation |
| **第3巻：認証・認可・セキュリティ** | IETF RFC 6749/6750（OAuth 2.0）、RFC 9700（OAuth 2.0 Security BCP）、RFC 9728（Protected Resource Metadata）、RFC 10017（OAuth 2.0 for Browser-Based Applications）、IETF OAuth 2.1 Internet-Draft、OpenID Connect Core 1.0（OpenID Foundation）、W3C WebAuthn（Passkeys）、RFC 7519（JWT）、OWASP Top 10 / OWASP Cheat Sheet Series、NIST SP 800-63（Digital Identity Guidelines） |
| **第4巻：開発環境・Git・設計・テスト** | Git Official Documentation（git-scm.com）、既存『Git技術教科書』（`external/git-textbook/`）、VS Code Documentation、GitHub Docs、IEEE/ISO/IEC 29119（ソフトウェアテスト用語参照）、Vitest / Playwright / pytest 各公式ドキュメント |
| **第4巻：コンテナ・クラウド・CI/CD** | OCI（Open Container Initiative）仕様、Docker Official Documentation、Linux namespaces/cgroups man-pages、GitHub Actions Documentation、OpenTelemetry Official Documentation、AWS / Google Cloud / Cloudflare 各アーキテクチャセンター公式ガイド |
| **第5巻：モバイルアプリ開発** | Apple Developer Documentation（SwiftUI / Human Interface Guidelines / App Review Guidelines）、Android Developers（Jetpack Compose / App Architecture / Google Play Policy）、Flutter Official Docs、React Native Official Docs、Kotlin Multiplatform Official Docs |
| **第5巻：デスクトップアプリ開発** | Electron Official Documentation（Security Checklist含む）、Tauri Official Documentation（Security / Capabilities / IPC含む）、Apple Notarization / Microsoft Windows App Signing 公式ガイド |
| **第6巻：AI時代のソフトウェア開発** | Model Context Protocol Specification（modelcontextprotocol.io / AAIF）、Agent2Agent（A2A）Protocol Specification（a2a-protocol.org / AAIF）、OpenAI / Anthropic / Google Gemini 各公式APIドキュメント、OWASP Top 10 for LLM Applications |

---

## 5. 2026年12月時点で変化が激しく、執筆直前に事前調査が必要な技術領域リスト

以下の技術領域は2026年12月時点で仕様改訂・エコシステム再編・標準化が急速に進行しています。該当章の執筆に着手する直前に、必ず Deep Research や公式リリースノート確認を実施してから本文を確定してください。

| 優先度 | 技術領域 | 該当章 | 2026年12月時点の変化状況と執筆直前の確認ポイント |
| :---: | :--- | :--- | :--- |
| **最高** | **MCP・A2A・AIエージェントプロトコル** | V6-C03, V6-C12 | MCPは2026年7月公開の仕様（`2026-07-28`）でプロトコル層がステートレス化（`initialize` / `Mcp-Session-Id` 廃止、`server/discover` や拡張機構の正式化、DCR非推奨など）され、Linux Foundation傘下の Agentic AI Foundation（AAIF）へ移管された。A2Aもv1.0系が公開されAAIF配下で進展中。執筆直前の最新仕様版と主要SDKの対応状況、認可仕様を必ず再確認すること。 |
| **最高** | **AIコーディングエージェント・LLM API・Evals** | V6-C01, V6-C04, V6-C05, V6-C12 | Codexをはじめとする自律型コーディングエージェントのワークフロー、構造化出力・キャッシュ・推論モデルAPI仕様、エージェント向けセキュリティ対策（OWASP LLM Top 10改訂やガードレール手法）は数ヶ月単位で変化する。特定モデルの固有名や料金に依存させず、執筆時点の最新APIパラダイムと評価手法を確認すること。 |
| **高** | **サーバーサイドJS/TSランタイム（Node.js / Bun / Deno）** | V3-C01, V4-C01, V6-C07 | 2026年10月にDenoチームがCloudflareへ参加し、Denoランタイムの開発終了予定（発表から約1年後）およびDeno Deployの終了予定が発表された。一方、Node.jsは24/26 LTSでTypeScript型ストリップやESM互換が安定化し、Bunも急速に機能拡張を続けている。執筆直前にNode.jsのActive LTS版およびBun/Cloudflare workerdの最新状況を確認すること。 |
| **高** | **TypeScript・React・メタフレームワーク群** | V2-C05, V2-C06, V6-C07 | TypeScript 7系（ネイティブ実装による高速化等）、React 19.x系、Next.js 16.x系、TanStack Start 1.0など、コンパイラ・Server Components・ルーティング周辺の更新が非常に速い。普遍的な型理論・コンポーネント設計を主軸としつつ、コード例の構文・推奨APIを執筆直前に検証すること。 |
| **高** | **OAuth 2.1・ブラウザ向け認証・Passkeys** | V3-C05, V3-C06, V6-C08 | OAuth 2.1は2026年12月時点で IETF Internet-Draft（`draft-ietf-oauth-v2-1-18`）段階にあり、RFC化の進捗確認が必要。また RFC 9700（OAuth 2.0 Security BCP）や RFC 10017（Browser-Based Apps）、WebAuthn/Passkeysのクロスデバイス対応状況も最新仕様を確認すること。 |
| **中〜高** | **クロスプラットフォーム開発（モバイル・デスクトップ）** | V5-C03, V5-C05, V5-C06, V6-C10, V6-C11 | Flutter（Impeller標準化）、React Native（新アーキテクチャ完全移行と1.0に向けた動き）、Kotlin Multiplatform / Compose Multiplatform、Tauri v2（デスクトップ＋モバイル対応とCapabilityモデル）、Electronのセキュリティ既定値など、主要FWの安定版アーキテクチャを執筆直前に再確認すること。 |
| **中** | **Web標準の新機能（CSS・WebAssembly・HTTP/3）** | V1-C04, V2-C02, V2-C07 | CSSの新規レイアウト/カスケード機能（Baseline対応状況）、WebAssembly仕様（W3C WG 2026年以降の標準化進捗）、HTTP/3（QUIC）およびWebTransportの普及・実装状況を執筆直前に確認すること。 |
| **中** | **ストア審査ポリシー・OSコード署名要件** | V5-C04, V5-C06 | App Store / Google PlayのAPIレベル要件・プライバシー申告・決済/AI利用規約、およびmacOS Notarization / Windowsコード署名要件は毎年改定されるため、執筆直前に公式ガイドラインを確認すること。 |

---

## 6. ファイル管理・命名規則・相対リンク・Mermaid記法・HTML/PDF変換規約

### ファイル命名規則
- ディレクトリ名：`vol00-overview` 〜 `vol06-ai-and-practice`（小文字英数字とハイフン、巻番号2桁ゼロ埋め）。
- 章ファイル名：`ch01-<english-slug>.md`（小文字英数字とハイフン、章番号2桁ゼロ埋め、拡張子は `.md`）。
- 相互参照ID：本文・表・Issueでは `V1-C01` のように「`V`＋巻番号（1桁）＋`-C`＋章番号（2桁）」で統一する。

### 相対リンクの記述ルール
- 同一巻内の別章へのリンク：`[第2章：OSの基礎](./ch02-os-and-process.md)`
- 他巻の章へのリンク：`[第3巻 第5章：認証の仕組み](../vol03-backend-security/ch05-authentication.md)`
- 既存Git教科書へのリンク：`[Git基礎](../external/git-textbook/...)`
- **禁止事項**：ローカルPCの絶対パス（`C:\...` や `/Users/...`）や、特定ブランチ固定のGitHub絶対URLを内部章参照に使うこと。常にリポジトリ内相対リンクを使用する。

### Mermaid図解の記法ルール
スマホ閲覧およびPDF印刷での視認性を最優先とし、以下を厳守します。

1. **ノード数上限の目安**：**1つの図に含めるノード数は10個前後（最大12個）**に抑える。要素が多い場合は「全体俯瞰図」と「詳細図」に分割する。
2. **ラベルのクォート徹底**：括弧 `()`、角括弧 `[]`、コロン `:`、記号を含むノードラベルは必ずダブルクォートで囲む（例：`A["ブラウザ (Client)"]`）。
3. **レイアウト方向の選定**：
   - スマホ・縦長PDF向けには原則 `flowchart TB`（上から下）を優先する。
   - 処理フローが3〜5ステップ以内の場合に限り `flowchart LR`（左から右）を使用する。
4. **ラベルの文字数**：1ノードあたり日本語で20文字以内を目安にし、長くなる場合は `<br/>` で改行する。
5. **シーケンス図の制約**：`sequenceDiagram` の登場アクター（`participant`）は最大4〜5名までに抑え、横幅の潰れを防ぐ。

### HTML・PDF変換時の確認ポイント
本プロジェクトは「Markdown（原本） → HTML（Mermaid CDN読み込み・GitHub Pages閲覧） → ブラウザ印刷でPDF化（タブレット書き込み・印刷）」のパイプラインを採用します。

- **HTML出力時の確認**：
  - Mermaid.js のバージョンを CDN URL で明示的に固定する（例：`mermaid@11` 系の安定版を指定し、破壊的変更による突然の描画崩れを防ぐ）。
  - コードブロックのシンタックスハイライトおよび横スクロール（`overflow-x: auto`）がスマホ画面でレイアウトを壊さないこと。
  - 相対リンクが HTML 出力後（`.md` → `.html` 変換含む）に正しく遷移すること。
- **PDF印刷（ブラウザ印刷 / VS Code拡張）時の確認**：
  - 印刷用 CSS（`build/print.css`）で `@media print` を定義し、見出し直後の改ページ回避（`break-after: avoid`）およびコードブロック・Mermaid図・テーブルの途中分断回避（`break-inside: avoid`）を設定する。
  - 用紙サイズ（A4縦）と余白（タブレット書き込み用に左右・下に十分な余白）を確保する。
  - 印刷プレビューで Mermaid 図の SVG が右端で見切れていないか（`max-width: 100%; height: auto;` が効いているか）を目視確認する。
  - 長いコード行が PDF で切れないよう、印刷時は `white-space: pre-wrap; word-break: break-all;` 等で折り返し処理を入れる。

---

## 7. 執筆後の品質チェックリスト

各章の執筆完了後、ステータスを `執筆中` → `検証済` → `完了` へ進める前に、以下の全項目を確認します。

### A. 技術的正確性と出典
- [ ] すべての技術的主張が Tier 1〜2 の一次情報（公式仕様書・公式ドキュメント）と矛盾していないか。
- [ ] 存在しない仕様・API・オプション・バージョン番号を推測で記述していないか。
- [ ] 普遍的な基礎原理と、特定製品・バージョン依存の仕様が明確に区別されているか。
- [ ] 2026年12月時点の「事前調査必須領域」に該当する章の場合、執筆直前の最新仕様調査を実施し、`最終検証日` を更新したか。
- [ ] `## 参考資料・公式仕様` に参照した一次情報と参照日が明記されているか。

### B. コード例・コマンドの動作前提
- [ ] コード例・設定例に実行環境（言語バージョン、OS、必要なパッケージ等）の前提が明記されているか。
- [ ] コード例にセキュリティ上の危険な記述（ハードコードされた秘密鍵、SQL文字列連結、未エスケープ出力など）が含まれていないか（アンチパターン例として明示している場合を除く）。
- [ ] 実行結果・出力例がコードの内容と正確に一致しているか。

### C. 構成・論理・章間整合性
- [ ] 冒頭メタデータ（章ID・重要度・難易度・前提知識・関連章）が `curriculum-and-roadmap.md` と完全一致しているか。
- [ ] 基本10項目と章末 `## 補足・Q&A` エリアが揃っており、章の性質（理論中心／実装中心）に応じた適切な強弱がついているか。
- [ ] 前提知識から結論までの論理の飛躍がなく、他章への相対リンクがすべて正しいパスを指しているか。
- [ ] 重要度（必須/重要/発展/参考）と難易度（初級/中級/上級）にふさわしい解説密度になっているか。
- [ ] AI生成コード・設計の妥当性を判断するための視点（レビュー観点や落とし穴）が実践・注意点に盛り込まれているか。

### D. 図解・HTML閲覧・PDF印刷の可読性
- [ ] すべての Mermaid 図が1図あたり10ノード前後に収まり、ラベルのクォート漏れによる構文エラーがないか。
- [ ] HTML 版を PC およびスマートフォン幅（375px〜390px相当）で表示し、図解・テーブル・コードブロックが崩れていないか。
- [ ] ブラウザの印刷プレビュー（A4縦 PDF 保存）で、図解の見切れ・コード行の欠落・不自然な見出し孤立が発生していないか。
