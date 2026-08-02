import { NativeTabs } from 'expo-router/unstable-native-tabs';

// react-native-skills: navigation-native-navigators に準拠し NativeTabs を使用。
// アイコン・ラベルは仮。看板機能である pit を最優先タブに置く。
export default function TabsLayout() {
  return (
    <NativeTabs>
      <NativeTabs.Trigger name="pit">
        <NativeTabs.Trigger.Label>積み上げ</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="cube.fill" md="inventory" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="shelf">
        <NativeTabs.Trigger.Label>棚</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="square.grid.3x3.fill" md="grid_view" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="timeline">
        <NativeTabs.Trigger.Label>タイムライン</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="text.bubble.fill" md="forum" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="profile">
        <NativeTabs.Trigger.Label>プロフィール</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="person.fill" md="person" />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
