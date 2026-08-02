import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Screen, ScreenHeader, goBack } from '@/components/ui';
import { Spacing } from '@/constants/theme';
import { mockShelves } from '@/features/shelf/mock-data';

import { CameraViewfinder } from './components/camera-viewfinder';
import { CaptureDestinationBanner } from './components/capture-destination-banner';
import { CaptureModeToggle } from './components/capture-mode-toggle';
import { CutoutPreview } from './components/cutout-preview';
import { ShutterBar } from './components/shutter-bar';
import { firstParam, mockShot, resolveCaptureDestination, type CaptureMode, type CapturedShot } from './types';

/**
 * 撮影（PRD §2「撮影・登録」／§3 看板機能の1〜3）。
 *
 * ## このissue（#10）の範囲
 *
 * **UI（見た目）の確立だけ。** カメラの起動も自動背景切り抜きも行っていない。
 * 自動切り抜きはVision framework連携で、Design Doc §9で「PoC必須の最大リスク項目」と
 * 位置づけられており、既存OSSパッケージの検証も済んでいない
 * （`apps/mobile/modules/background-removal/README.md`）。`expo-camera` も未導入で、
 * カメラ映像が入る領域はプレースホルダとして描いている。
 *
 * したがってシャッターは `mockShot()` を返すだけで、実装が入る際に差し替わるのは
 * 「撮る」「切り抜き結果を受け取る」の2点で、画面の骨格はそのまま使える想定。
 *
 * ## 画面としての決定
 *
 * - 行き先（棚 or 未分類）は `shelfId` クエリで決まる（PRD §2.1）。「棚から撮る」は
 *   棚ビューの各棚の撮影ボタンから `?shelfId=` 付きで開かれる
 * - 撮影後の入力はゼロ（PRD §2.3）。名前・入手場所・メモの入力欄は作らない
 * - 連写では切り抜き結果の確認を挟まない（PRD §2.2「撮影中に切り抜き処理を裏で走らせ、待たせない」）
 * - 1枚ずつのときだけ結果を見せ、「飾る／切り抜きを直す」を出す（PRD §3: 手動トリミングは必須）
 */
export function CaptureScreen() {
  // 「棚から撮る」は `?shelfId=` 付きで開かれる。渡ってこなければ「とりあえず撮る」。
  const params = useLocalSearchParams();
  const shelfId = firstParam(params.shelfId);

  const destination = useMemo(() => resolveCaptureDestination(shelfId, mockShelves), [shelfId]);

  const [mode, setMode] = useState<CaptureMode>('single');
  const [pendingShot, setPendingShot] = useState<CapturedShot | null>(null);
  /** 撮った通し番号。モックの結果を作るためだけに持つ。 */
  const [takeCount, setTakeCount] = useState(0);
  /** 飾り終えた数。連写でどれだけ増えたかをその場で返すために出す。 */
  const [placedCount, setPlacedCount] = useState(0);

  const handleShutter = useCallback(() => {
    const shot = mockShot(takeCount);
    setTakeCount((count) => count + 1);

    if (mode === 'burst') {
      // 連写は確認を挟まずカメラに留まる（PRD §2.2）。切り抜きは裏で走る前提。
      setPlacedCount((count) => count + 1);
      return;
    }

    setPendingShot(shot);
  }, [mode, takeCount]);

  const handlePlace = useCallback(() => {
    setPlacedCount((count) => count + 1);
    setPendingShot(null);
  }, []);

  const handleCrop = useCallback(() => {
    if (pendingShot === null) {
      return;
    }
    // 手動トリミングは撮影モーダルの中で完結させる（PRD §19.2）。
    router.push({ pathname: '/capture/crop', params: { color: pendingShot.color } });
  }, [pendingShot]);

  return (
    <Screen edges={['bottom']}>
      <ScreenHeader title="とる" onBack={goBack} />
      <CaptureDestinationBanner destination={destination} />

      <View style={styles.body}>
        {pendingShot === null ? (
          <>
            <CameraViewfinder mode={mode} shotCount={placedCount} />
            <CaptureModeToggle mode={mode} onChange={setMode} />
            <ShutterBar mode={mode} shotCount={placedCount} onShutter={handleShutter} onFinish={goBack} />
          </>
        ) : (
          <CutoutPreview shot={pendingShot} onPlace={handlePlace} onCrop={handleCrop} />
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  body: {
    flex: 1,
    gap: Spacing.lg,
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.lg,
  },
});
