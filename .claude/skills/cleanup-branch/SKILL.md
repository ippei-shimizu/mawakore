---
name: cleanup-branch
description: After a branch's PR has been merged (or closed), switch back to main, pull the latest, and delete the now-obsolete working branch (local, and remote if it still exists). Make sure to use this skill whenever the user asks to go back to main, clean up after a merge, or says things like "mainに戻って", "mainにcheckoutして", "作業ブランチ削除して", "マージされたし片付けて", "このブランチもう要らないから消して". Only auto-deletes when GitHub confirms the branch's PR is actually merged — if it isn't (or there's no PR at all), it stops and asks instead of guessing.
---

# cleanup-branch

PRがマージ（または close）された後の後片付け：`main`に戻り、最新を取り込み、不要になった作業ブランチを消す。ブランチ削除は元に戻しにくい操作なので、**GitHub側でそのブランチのPRが実際にマージ済みであることを確認できた場合のみ**、確認なしで自動削除する。マージが確認できない場合は、消さずにユーザーに確認する。

## 手順

1. **今いるブランチを記録する。** `git branch --show-current` で、これから消す対象のブランチ名を控える。すでに`main`にいる場合は、削除対象がないのでその旨を伝えて終了する。

2. **作業ツリーがきれいか確認する。** `git status` で未コミットの変更が無いか見る。変更が残っている場合は、**勝手に破棄・stashせず**、ユーザーに確認する（コミットするか、破棄してよいか、別ブランチに移すか）。

3. **そのブランチのPRがマージ済みかどうかをGitHub側で確認する**（gitのローカルなマージ判定は使わない）:

   ```bash
   gh pr list --repo ippei-shimizu/mawakore --head "<ブランチ名>" --state all --json number,state,mergedAt
   ```

   > **なぜgit自身の`--merged`判定を使わないか**: GitHubの「Squash and merge」はmain上に新しいコミットを作るため、ブランチの各コミットはmainの履歴に含まれず、`git branch --merged`では「マージされていない」と誤判定される。PRの状態こそが信頼できる真実。

   - `state`が`"MERGED"`のPRが見つかった場合 → 削除して問題ない
   - `state`が`"OPEN"`のPRが見つかった場合、または該当PRが無い場合 → **自動削除しない**。ユーザーに状況（PRがまだopenである／PRが存在しない）を伝え、本当に消してよいか確認する
   - `state`が`"CLOSED"`（マージされずclose）の場合も、作業が意図的に破棄されたのか単に忘れられているだけか分からないため、確認してから消す

4. **`main`に切り替えて最新を取り込む**:

   ```bash
   git checkout main
   git pull
   ```

5. **ローカルブランチを削除する。** 手順3でマージ確認済みの場合、`git branch -d`ではなく`git branch -D`を使う（Squash mergeはgitからは「未マージ」に見えるため、`-d`は正しくマージ済みのブランチでも拒否してしまう。手順3のGitHub確認で安全性は担保済み）:

   ```bash
   git branch -D "<ブランチ名>"
   ```

6. **リモートブランチが残っていれば削除する。** リポジトリの「Automatically delete head branches」設定がオフだと、マージ後もリモートにブランチが残る:

   ```bash
   git ls-remote --heads origin "<ブランチ名>"
   # 存在すれば
   git push origin --delete "<ブランチ名>"
   ```

7. **紐づくgit worktreeが残っていれば片付ける。** `git worktree list` を見て、削除対象のブランチをチェックアウトしているworktreeがあれば `git worktree remove <path>` で除去してから、手順5・6に進む（worktreeが残っているとローカルブランチの削除がブロックされる）。

8. **完了したら**、`git branch --show-current`（`main`になっているはず）、`git status`（クリーンなはず）、削除したブランチ名（ローカル／リモート）を短く報告する。

## やらないこと

- PRの状態を確認せずに（gitの`--merged`判定だけを信じて、あるいは何も確認せずに）ブランチを消さない
- 未コミットの変更がある状態で `git checkout main` や `branch -D` を強行しない
- `main`への`git pull`が競合したりfast-forwardできない場合、force pushや`reset --hard`で解決しようとせず、状況をユーザーに報告する
