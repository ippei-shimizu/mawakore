# チェックリスト: JSIスレッド安全性（capture / ネイティブモジュール）

対象: `apps/mobile/modules/background-removal/**`、その他のネイティブモジュールコード。出典: `apps/mobile/AGENTS.md`（capture固有ルール）。

- 重いネイティブ処理（Vision framework呼び出し等）がJSスレッド上で同期実行されていないか
- 該当処理がバックグラウンドスレッドで実行され、結果が`CallInvoker::invokeAsync`でJS側に非同期に返されているか
