# @mawakore/shared

型定義・定数のみを置くパッケージ（`docs/mawakore-design-doc.md` §8）。

- ネイティブ依存（Reanimated, Skiaなど）を持たせない。持たせると`apps/mobile`側にも同じ依存を重複登録する必要が生じ、autolinkingが壊れる（`.claude/skills/react-native-skills/rules/monorepo-native-deps-in-app.md`）
- Supabaseの生成型（`packages/supabase`のCLIで生成）をここで再エクスポートし、`apps/mobile`から参照する想定
