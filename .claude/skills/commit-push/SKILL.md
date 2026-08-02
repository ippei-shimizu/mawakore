---
name: commit-push
description: Stage, commit, and push the current changes on the mawakore repo to origin in a single step, using a Conventional Commits prefix with a Japanese description body. Make sure to use this skill whenever the user asks to commit, save, or push their work — phrases like "commitして", "pushして", "コミットしてpushしておいて", "この変更保存しておいて", or "変更を反映して" all mean this skill should run, even if they don't say the word "commit" explicitly. Unlike a plain commit, invoking this skill means the user has already authorized the push — don't stop to ask "push してもいいですか" partway through.
---

# commit-push

変更をコミットし、そのまま `origin` へpushする。呼び出されたということは、push まで含めて実行してよいという意思表示なので、コミット後に改めて「pushしていいですか」と聞き直さない。ただしそれ以外の安全確認（何が変更されているかの把握、機密情報の混入チェック）は省略しない — pushの承認を省いているだけで、雑にやっていい理由にはならない。

## 手順

1. **状況を把握する**。並行して実行する:
   - `git status` — 追跡されていないファイルを確認（`-uall` は使わない。大きいリポジトリでメモリ問題になりうる）
   - `git diff HEAD` — ステージ済み・未ステージ両方の変更内容を確認
   - `git log --oneline -10` — 直近のコミットメッセージのスタイルを踏襲する

2. **何をコミットするかを判断する**。
   - 会話の文脈から、今回の作業のまとまりとして意味のある変更を選ぶ。無関係な変更が混ざっていたら、ユーザーが今回の作業として意図したものだけをステージする
   - `git add -A` や `git add .` は避け、対象ファイルを名指しでステージする（`.env` や credentials など秘密情報を含むファイルを誤って含めないため）
   - `git status` の出力に見慣れないファイルや怪しいファイル名（APIキーらしき名前、`.pem`、`credentials.json` 等）があれば、内容を確認してから含めるかどうか判断する

3. **コミットメッセージを組み立てる**。Conventional Commitsのprefix（`feat`/`fix`等の型キーワードのみ英語の標準表記）＋日本語の説明文という形式にする。**type以外は基本的に日本語で書く**（英語で書く理由がない限り）：

   ```
   <type>: <日本語での変更内容の要約>
   ```

   | type | 使う場面 |
   |---|---|
   | `feat` | 新機能の追加 |
   | `fix` | バグ修正 |
   | `docs` | ドキュメントのみの変更（`docs/`、`README.md`、`CLAUDE.md` 等） |
   | `refactor` | 挙動を変えないコード整理 |
   | `chore` | 設定ファイル、依存関係、雑務的な変更 |
   | `style` | フォーマットのみ（ロジック変更なし） |
   | `test` | テストの追加・修正 |

   本文が1行で説明しきれない場合は、空行を挟んで箇条書きで補足してよい。**「なぜ」変更したかが非自明な場合はそれも書く**（何を変えたかはdiffを見れば分かるが、なぜは会話の文脈にしかないことが多い）。

   例:
   ```
   feat: 撮影フローに一括登録UIを追加

   連写モードとライブラリ複数選択の両方から、未分類アイテムへの
   一括登録ができるようにした（PRD §2.2）。
   ```

4. **コミットする**。メッセージはHEREDOCで渡し、末尾に共著者表記を必ず含める:

   ```bash
   git commit -m "$(cat <<'EOF'
   feat: 撮影フローに一括登録UIを追加

   Co-Authored-By: Claude Sonnet 5 <noreply@anthropic.com>
   EOF
   )"
   ```

5. **push する。** 通常のコミットフローと異なり、ここで止まって確認を取らない — このスキルが呼ばれた時点でpushは承認済みとして扱う。
   - 通常: `git push`
   - リモート追跡ブランチがまだ無い新規ブランチの場合: `git push -u origin <branch-name>`
   - **force pushは絶対にしない。** pushがリモートより遅れている（rejected）場合は、force pushで押し切らず、状況をユーザーに報告して次の指示を仰ぐ
   - pre-commit/pre-pushフックが失敗した場合は `--no-verify` で回避せず、原因を修正してから再コミット・再pushする

6. **完了したら** `git status` で作業ツリーがクリーンになったことを確認し、何をコミット・push したか（コミットメッセージとpush先ブランチ）を短く報告する。

## やらないこと

- 既存のコミットを `--amend` しない（明示的に頼まれない限り）。pre-commitフックが失敗した場合、そのコミットは成立していないので、`--amend` すると直前の別コミットを壊してしまう
- `main` ブランチに直接pushすることについて特別な確認は挟まない（このスキルの呼び出し自体が承認）が、**force push・履歴の書き換えを伴う操作は別物として扱い、必ず確認を取る**
