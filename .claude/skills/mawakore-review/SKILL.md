---
name: mawakore-review
description: RLS/RPC・Supabase migrations・pitのSkia/Reanimated 60fps・ネイティブモジュールのスレッド安全性など、まわコレ固有のリスク領域に絞ってdiff/PRをレビューする。genericなコード品質チェックは`/code-review`が担当するため重複しない。「レビューして」「コードレビューして」「PRレビューして」「これマージして大丈夫か見て」「危ないところないかチェックして」等のフレーズで起動する。`/code-review`の代わりではなく、それに加えて（前後どちらでもよい）使う。
---

# mawakore-review

まわコレ固有のリスク領域（RLS/RPC権限、pit(Skia+Reanimated)の60fps、ネイティブモジュールのスレッド安全性）に絞ってdiffをレビューする。一般的なコード品質（correctness/reuse/simplification/efficiency）は`/code-review`が担当するため、ここでは扱わない。

背景・設計方針: カウシェの事例（AI DevEx Conference 2026「全PRの83%がAIレビューだけでマージできるようになった開発組織」）を参考に、危険度マップ・BUG/SUGGESTION分離・エスカレーション条件という**構造**は輸入しつつ、AI承認だけでのauto-mergeという**到達点**は輸入していない。まわコレはテスト基盤が未整備で、ネイティブビルドはApp Store審査を経るため即revertできず、RLS/RPCの権限漏洩は10代ユーザーを含み即個人情報事故になりうる——カウシェの前提を満たさないため、このスキルは常にBUG/SUGGESTIONの指摘とエスカレーション判定までに留め、マージの最終判断は常に人間が行う。

## 手順

1. **対象差分を確定する**
   `git diff`（base branchとの差分）または指定されたPR番号があれば`gh pr diff`で、変更されたファイルパスの一覧を得る。以降すべてこの一覧が起点になる。

2. **ハザードマップに照合する**
   変更された各パスを`hazard-map.md`のcritical/high/medium/lowと照合する。1つのPRが複数の階層にまたがる場合、ファイル単位ではなく論理的な変更単位で最も高い階層を追跡する（例：migrationとUI微調整が同じPRに混在していても、UIの"low"がmigrationの"critical"の扱いを薄めないようにする）。

3. **適用するチェックリストを選ぶ**
   パスパターンで機械的に決める（判断で決めない）：
   - `packages/supabase/migrations/**`、`SECURITY DEFINER`/RPCに関わる変更 → `checklists/rls-rpc-security.md`
   - `apps/mobile/src/features/pit/**`、Skia/Reanimatedのimportを含む変更 → `checklists/reanimated-skia-perf.md`
   - `apps/mobile/modules/background-removal/**`、その他のネイティブモジュールコード → `checklists/jsi-thread-safety.md`
   - どれにも該当しない場合は「該当チェックリストなし」と明示する（スキルが実際に動いて何も見つからなかったことが分かるように、黙って何も出さない、をしない）

4. **チェックリストを適用し、BUG/SUGGESTIONに分類する**
   該当するチェックリストのみを歩く。各指摘は次の基準で分類する：
   - **BUG**（マージブロック対象）: 不可逆、または本番で明確に壊れるもの限定（`search_path`未固定、新規テーブルのRLS有効化漏れ、R2署名のクライアント側実装、JSスレッドでの重いネイティブ処理の同期実行など、データ漏洩・クラッシュ級のもの）
   - **SUGGESTION**（マージを止めない）: 上記以外すべて（可逆な最適化余地、より良い書き方の提案等）

5. **エスカレーション条件を確認する**
   ステップ4の結果とは独立に、`escalation.md`の条件（RLS/RPC・migrations変更、`app.json`のネイティブ設定変更、`packages/supabase/functions`、`docs/`のMRD/PRD/Design Doc変更）に該当するか確認する。ステップ4でBUGがゼロでも、変更の**カテゴリ**が不可逆であればエスカレーションは独立して発火する。

6. **出力する**
   GitHub Actions等の自動投稿の仕組みはまだないため、会話内にインラインで出力する（明示的に頼まれない限りPRへのコメント投稿はしない）。ハザード階層ごとにグルーピングし、各指摘を`file:line — [BUG|SUGGESTION] 内容（参照: checklists/xxx.md）`の形式で示す。エスカレーションは階層に関わらず末尾に独立したブロックとして出す。

7. **完了報告する**
   BUG数・SUGGESTION数・エスカレーション数を要約する。エスカレーションが1件でも発火した場合は、SUGGESTIONの量に埋もれさせず「マージ前に人間の確認が必要」と明言する。

## やらないこと

- `/code-review`が担うcorrectness/reuse/simplification/efficiencyの一般チェックはしない。必要なら別途`/code-review`を呼ぶ
- ハザード階層からチェックリストを推測しない（例: "high"だからといってperfチェックリストが自動的に適用されるわけではない。パスパターンで機械的に決める）
- 明示的に頼まれない限り、GitHub PRへコメント投稿しない
- BUGの基準を曖昧にしない。「直さないと壊れる」もの以外はSUGGESTIONに倒す
