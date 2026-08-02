import { useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Button, ButtonIcon, ButtonText, Icon, Screen, ScreenHeader, Text, goBack } from '@/components/ui';
import { AccentColorNames, BorderWidth, Colors, Radius, Spacing, type AccentColor } from '@/constants/theme';

import { CropFrame } from './components/crop-frame';
import { CROP_FITS, DEFAULT_CROP_FIT, cropFitLabel, firstParam, type CropFit } from './types';

/**
 * 手動トリミング（PRD §3: 自動切り抜きに失敗したときのフォールバック。**必須**）。
 *
 * ## このissue（#10）の範囲
 *
 * **UI（見た目）の確立だけ。** 実画像のトリミングも切り抜きのやり直しも行っていない。
 * 自動切り抜き（Vision framework）はDesign Doc §9でPoC必須とされた別issueの範囲で
 * （`apps/mobile/modules/background-removal/README.md`）、その結果を受け取れないうちは
 * 直す対象の画像も存在しない。
 *
 * 枠のドラッグも未接続。実機ではハンドルを掴んで範囲を決めるが、ドラッグの手触りは
 * 実画像が乗って初めて調整できるため、ここでは寄せ具合のプリセットで代用して
 * 「枠で残す範囲を示す → やり直す／これで決定」という骨格だけを確定させている。
 *
 * この画面が必須なのは、自動切り抜きが失敗したときに撮ったものを捨てさせないため。
 * 出口（決定）を必ず1つ持たせ、行き止まりを作らない。
 */
export function CropScreen() {
  const params = useLocalSearchParams();
  const color = toAccentColor(firstParam(params.color));

  const [fit, setFit] = useState<CropFit>(DEFAULT_CROP_FIT);

  const handleReset = useCallback(() => setFit(DEFAULT_CROP_FIT), []);

  // 決定したら撮影画面へ戻す。調整結果を実際に反映するのは切り抜きの実装と同じissue。
  const handleConfirm = useCallback(() => goBack(), []);

  return (
    <Screen edges={['bottom']}>
      <ScreenHeader title="切り抜きを直す" onBack={goBack} />

      <View style={styles.body}>
        <Text variant="body" color="inkMuted">
          残したいところを枠で囲みます。まわりの余計なものは切り落とされます。
        </Text>

        <CropFrame fit={fit} color={color} />

        <View accessibilityRole="radiogroup" style={styles.fits}>
          {CROP_FITS.map((candidate) => (
            <FitOption key={candidate} fit={candidate} current={fit} onSelect={setFit} />
          ))}
        </View>

        <View style={styles.actions}>
          <Button variant="neutral" size="md" onPress={handleReset} style={styles.action}>
            <ButtonIcon>
              <Icon name="arrow.counterclockwise" size={15} />
            </ButtonIcon>
            <ButtonText>やり直す</ButtonText>
          </Button>
          <Button variant="green" size="md" onPress={handleConfirm} style={styles.action}>
            <ButtonIcon>
              <Icon name="checkmark" size={15} />
            </ButtonIcon>
            <ButtonText>これで決定</ButtonText>
          </Button>
        </View>
      </View>
    </Screen>
  );
}

type FitOptionProps = {
  fit: CropFit;
  current: CropFit;
  onSelect: (fit: CropFit) => void;
};

function FitOption({ fit, current, onSelect }: FitOptionProps) {
  const isSelected = fit === current;

  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ checked: isSelected }}
      onPress={() => onSelect(fit)}
      style={[styles.fit, isSelected ? styles.fitSelected : null]}
    >
      <Text variant="label" color={isSelected ? 'inkInverse' : 'inkMuted'}>
        {cropFitLabel(fit)}
      </Text>
    </Pressable>
  );
}

/**
 * 撮影画面から渡ってくるプレースホルダ色。切り抜き写真が入ったらこのクエリごと消える。
 * 知らない値が来ても画面を止めない。
 */
function toAccentColor(value: string | undefined): AccentColor {
  return AccentColorNames.find((name) => name === value) ?? 'coral';
}

const styles = StyleSheet.create({
  body: {
    flex: 1,
    gap: Spacing.lg,
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.lg,
  },
  fits: {
    flexDirection: 'row',
    alignSelf: 'center',
    gap: Spacing.xs,
    padding: Spacing.xs,
    backgroundColor: Colors.surfaceRaised,
    borderWidth: BorderWidth.thick,
    borderColor: Colors.ink,
    borderRadius: Radius.pill,
  },
  fit: {
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    borderRadius: Radius.pill,
  },
  fitSelected: {
    backgroundColor: Colors.ink,
  },
  actions: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  action: {
    flex: 1,
  },
});
