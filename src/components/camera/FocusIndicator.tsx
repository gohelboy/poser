import { memo } from 'react';
import { StyleSheet, View } from 'react-native';

import { Palette } from '@/constants/poseguide-theme';

type Props = {
  x: number;
  y: number;
  exposureBias: number;
  minBias: number;
  maxBias: number;
};

function FocusIndicatorComponent({ x, y, exposureBias, minBias, maxBias }: Props) {
  const range = maxBias - minBias;
  const normalized =
    range > 0 ? (exposureBias - minBias) / range : 0.5;
  const sunOffset = (0.5 - normalized) * 48;

  return (
    <View
      pointerEvents="none"
      style={[
        styles.ring,
        {
          left: x - 36,
          top: y - 36,
        },
      ]}>
      <View style={[styles.sunTrack, { transform: [{ translateY: sunOffset }] }]}>
        <View style={styles.sun} />
      </View>
    </View>
  );
}

export const FocusIndicator = memo(FocusIndicatorComponent);

const styles = StyleSheet.create({
  ring: {
    position: 'absolute',
    width: 72,
    height: 72,
    borderWidth: 1.5,
    borderColor: Palette.captureRing,
    borderRadius: 4,
  },
  sunTrack: {
    position: 'absolute',
    right: -10,
    top: '50%',
    marginTop: -6,
  },
  sun: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Palette.captureRing,
    opacity: 0.95,
  },
});
