---
name: create-issue
description: File a GitHub issue on ippei-shimizu/mawakore and add it to the personal "まわコレ" project board (GitHub Projects v2, https://github.com/users/ippei-shimizu/projects/11), setting its Status to Todo. Make sure to use this skill whenever the user wants to track a bug, feature idea, task, or follow-up they don't want to lose — phrases like "issue立てて", "これissue化して", "タスクにしておいて", "あとでやることリストに入れて", or when something surfaces mid-conversation that's clearly worth doing later but shouldn't be implemented right now.
---

# create-issue

`ippei-shimizu/mawakore` にissueを作成し、個人プロジェクトボード「まわコレ」（Projects v2、番号11、owner: `ippei-shimizu`）に追加してStatusを `Todo` にする。issue単体を作って終わりにしない — ボードに載って初めてこのスキルの仕事は完了する。

## 本文フォーマット

自由記述ではなく、必ず以下の見出し構成にする。ユーザーに逐一質問して埋めるのではなく、会話の文脈から自然に埋める（情報が本当に欠けている項目だけ、簡潔に確認する）:

```markdown
## Why
<なぜこれをやるか。背景・動機。「PRDのどの節に関連するか」が分かるなら添える>

## What
<何をするか。スコープをできるだけ具体的に>

## Acceptance Criteria
- [ ] <これが満たされたら完了と言える条件>
- [ ] <...>

## Definition of Done
- [ ] <実装だけでなく、レビュー・動作確認・ドキュメント更新など「本当に終わった」と言うために必要なこと>
```

Acceptance CriteriaとDefinition of Doneは似ているが役割が違う: 前者は「機能として何が満たされていればよいか」、後者は「作業プロセスとして何が完了していればよいか」（例: PRがマージされている、CLAUDE.mdの更新が必要なら反映されている、等）。

## 手順

1. **タイトルと本文を組み立てる。** 会話の中で何が課題・タスクとして浮上したかを整理し、上記フォーマットで書く。曖昧なまま作らず、Whatが具体化できない場合はユーザーに一言確認する。

2. **ラベルを検討する。** 既存ラベル（`bug`, `documentation`, `duplicate`, `enhancement`, `good first issue`, `help wanted`, `invalid`, `question`, `wontfix`）から内容に合うものがあれば付ける。無理に当てはめる必要はなく、該当がなければ付けない。

3. **issueを作成する。** HEREDOCで本文を渡し、**assigneeは常に `ippei-shimizu`** にし、作成されたissueのURLを控える:

   ```bash
   gh issue create --repo ippei-shimizu/mawakore \
     --title "<タイトル>" \
     --assignee ippei-shimizu \
     --label "<label>" \
     --body "$(cat <<'EOF'
   ## Why
   ...

   ## What
   ...

   ## Acceptance Criteria
   - [ ] ...

   ## Definition of Done
   - [ ] ...
   EOF
   )"
   ```

   `--label` はラベルを付けない場合は省略する（複数付ける場合は `--label` を繰り返す）。コマンドは作成されたissueのURL（例: `https://github.com/ippei-shimizu/mawakore/issues/42`）を標準出力に返す。

4. **プロジェクトボードに追加する。** 手順3で得たissue URLを使い、`--jq .id` で追加されたアイテムのIDをそのまま取得する:

   ```bash
   ITEM_ID=$(gh project item-add 11 --owner ippei-shimizu --url "<issueのURL>" --format json --jq '.id')
   ```

5. **Statusを `Todo` にセットする。** このプロジェクトのプロジェクトID・StatusフィールドID・Todoの選択肢IDは固定値なので、毎回調べ直さなくてよい:

   | 項目 | 値 |
   |---|---|
   | project-id | `PVT_kwHOBn5Bw84BfH_o` |
   | Status field-id | `PVTSSF_lAHOBn5Bw84BfH_ozhZdJYo` |
   | Todo option-id | `f75ad846` |

   ```bash
   gh project item-edit --id "$ITEM_ID" \
     --project-id PVT_kwHOBn5Bw84BfH_o \
     --field-id PVTSSF_lAHOBn5Bw84BfH_ozhZdJYo \
     --single-select-option-id f75ad846
   ```

   > このプロジェクトのStatusは `Todo` / `In Progress` / `Done` の3値のみで、「Backlog」に相当する選択肢は存在しない。「バックログに入れておいて」のような依頼でも、既存の `Todo` を使う（フィールドに新しい選択肢を追加してほしいと明示的に頼まれない限り、勝手に選択肢を増やさない）。

   もしIDが変わってしまっている（プロジェクトのフィールド構成が変更された等でコマンドがエラーになる）場合は、`gh project field-list 11 --owner ippei-shimizu --format json` で最新のfield-id・option-idを取り直す。

6. **完了したら** issueのURLと、プロジェクトボードに `Todo` として追加されたことを報告する。

## やらないこと

- assignee（`ippei-shimizu`）を付け忘れない
- issueを作っただけでプロジェクトボードへの追加を省略しない（手順4・5は必須）
- Statusを推測で `In Progress` や `Done` にしない。特に指示がなければ常に `Todo`
- 内容が曖昧なまま見出しだけ埋めた空疎なissueを作らない。Why/Whatが会話から本当に組み立てられない場合は、作成前にユーザーに確認する
