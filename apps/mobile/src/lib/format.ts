/**
 * 表示のための整形。ドメインに依存しないのでここに置く（AGENTS.md「機能をまたぐ共有コードの置き場所」）。
 */

/**
 * 円表記。`Intl`（`toLocaleString`）を使うとHermesとテスト環境で桁区切りの有無が
 * ぶれるため、3桁区切りは自前で入れる。
 */
export function formatYen(amount: number): string {
  return `¥${Math.round(amount).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;
}

/**
 * 「持っている数 / 全種類数」の表示。
 *
 * **単位を付けて「7個 / 全6種」と書くのは意図的。** アイテムは名前を持たない（PRD §2.3）ため、
 * 写真からは何種類あるかを判定できず、数えられるのは撮った枚数だけ。ダブりを2件として持つ以上
 * （PRD §2.3）、持っている数は自己申告の全種類数（PRD §4）を超えうる。
 * 「7 / 6」と裸の分数で書くと分母を超えた壊れた進捗に見えるので、必ず単位で意味を分ける。
 */
export function formatOwnedOfTotal(owned: number, totalCount: number | null): string {
  return totalCount === null ? `${owned}個` : `${owned}個 / 全${totalCount}種`;
}
