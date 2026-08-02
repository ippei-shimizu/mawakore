---
name: create-pr
description: Open a Draft pull request on ippei-shimizu/mawakore for the current branch, with a Summary + Test plan body. Make sure to use this skill whenever the user asks to open a PR, submit a branch for review, or says things like "PRを作って", "プルリクを作成して", "このブランチをPRにして", or asks what's left before shipping and then says to go ahead. Every PR this skill creates starts as a Draft — don't ask the user whether they want draft or ready-for-review; that choice has already been made.
---

# create-pr

現在のブランチから `ippei-shimizu/mawakore` に対して、常に **Draft PR** を作成する。Draftにするのは「とりあえず途中経過をPR化しておき、準備が整ったら手動でreadyにする」運用のためなので、readyに切り替えるかどうかは聞かれない限り判断しない。

## 手順

1. **現状を把握する**。並行して実行する:
   - `git status` — 未追跡・未コミットの変更がないか確認
   - `git branch --show-current` — 現在のブランチ名を確認（`main` 上で呼ばれた場合は、まずブランチを切るべきかユーザーに確認する。`main` から直接PRは作れない）
   - リモート追跡状況の確認と、必要なら反映:
     - ローカルにコミット済みの変更があり、まだリモートにpushされていない場合は `git push -u origin <branch>` で先にpushする（PRはリモートブランチに対して作るため）
   - `git log --oneline main..HEAD`（または該当するbase）と `git diff main...HEAD` — このブランチに含まれる**全コミット**を確認する。直近1コミットだけを見て判断しない

2. **base ブランチを決める。** 指定がなければ `main`。

3. **タイトルと本文を組み立てる。タイトル・本文の内容は日本語で書く**（`mawakore`のドキュメント・コミットはすべて日本語のため、PRだけ英語になると浮く）。
   - タイトルは70文字以内、簡潔に。詳細はタイトルではなく本文に書く
   - 本文は以下の形式を厳守する:

     ```markdown
     ## 概要
     - <変更点を1〜3個の箇条書きで>

     ## テスト計画
     - [ ] <このPRの動作確認のためにやるべきこと>
     - [ ] <...>
     ```

   - 概要はこのブランチに含まれる**すべてのコミット**を俯瞰して書く（最後のコミットだけを見て書かない）
   - テスト計画は実際に検証可能な項目にする。ビルドが通る／テストが通る、といった一般論ではなく、この変更固有の確認事項を書く。既存のテストコマンドがリポジトリに存在しない場合は、手動確認の手順を書く

4. **PRを作成する。** 本文はHEREDOCで渡し、必ず `--draft` を付け、**assigneeは常に `ippei-shimizu`** にする:

   ```bash
   gh pr create --draft --base main --assignee ippei-shimizu --title "<日本語のタイトル>" --body "$(cat <<'EOF'
   ## 概要
   - ...

   ## テスト計画
   - [ ] ...
   EOF
   )"
   ```

5. **完了したら** `gh pr create` が返すPRのURLをそのままユーザーに伝える。

## やらないこと

- `--draft` を外して最初からready-for-reviewにしない（明示的に頼まれた場合を除く）
- assignee（`ippei-shimizu`）を付け忘れない。レビュワーやラベルは推測で付けない（指定があれば従う）
- force pushが必要になるような状況（履歴の書き換え）が発生したら、それは別問題としてユーザーに報告し、勝手に解決しようとしない
