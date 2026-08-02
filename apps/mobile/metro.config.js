// pnpm workspaces のモノレポでは、Metro に「アプリ外のパッケージも監視対象である」ことと
// 「ワークスペース直下の node_modules も解決先である」ことを明示する必要がある。
// 参考: https://docs.expo.dev/guides/monorepo/
const { getDefaultConfig } = require('expo/metro-config');
const path = require('node:path');

const projectRoot = __dirname;
const workspaceRoot = path.resolve(projectRoot, '../..');

const config = getDefaultConfig(projectRoot);

config.watchFolders = [workspaceRoot];
config.resolver.nodeModulesPaths = [
  path.resolve(projectRoot, 'node_modules'),
  path.resolve(workspaceRoot, 'node_modules'),
];
// `disableHierarchicalLookup` は付けないこと。pnpm は `.pnpm` 配下のシンボリックリンクで
// 依存を張るため、上位ディレクトリへの探索を切ると expo-router から `@expo/metro-runtime` が
// 引けなくなる（Expo公式の手順は Yarn/npm workspaces のフラットな配置を前提にしている）。

module.exports = config;
