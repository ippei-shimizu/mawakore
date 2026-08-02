// Metro は設定ファイルが無くても `babel-preset-expo` を使うが、jest（babel-jest）は
// このファイルが無いと react-native 側のFlow型付きソースを変換できずに落ちる。
module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
  };
};
