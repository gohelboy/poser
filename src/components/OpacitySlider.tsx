import { Slider } from '@expo/ui/community/slider';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { Palette, Space } from '@/constants/poseguide-theme';

type Props = {
  value: number;
  onChange: (value: number) => void;
  visible: boolean;
  minimumValue?: number;
  maximumValue?: number;
};

export function OpacitySlider({
  value,
  onChange,
  visible,
  minimumValue = 0.1,
  maximumValue = 0.8,
}: Props) {
  if (!visible) {
    return null;
  }

  return (
    <View style={styles.container}>
      <AppText variant="caption" muted style={styles.label}>
        Ghost opacity · {Math.round(value * 100)}%
      </AppText>
      <Slider
        style={styles.slider}
        value={value}
        minimumValue={minimumValue}
        maximumValue={maximumValue}
        step={0.01}
        minimumTrackTintColor={Palette.text}
        maximumTrackTintColor="rgba(255,255,255,0.12)"
        thumbTintColor={Palette.captureCore}
        onValueChange={onChange}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Space.lg,
    paddingTop: Space.md,
    paddingBottom: Space.sm,
  },
  label: {
    textAlign: 'center',
    marginBottom: Space.sm,
  },
  slider: {
    width: '100%',
    height: 40,
  },
});
