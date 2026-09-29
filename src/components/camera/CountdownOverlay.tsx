import { memo } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';

type Props = {
  seconds: number | null;
};

function CountdownOverlayComponent({ seconds }: Props) {
  if (seconds == null || seconds <= 0) {
    return null;
  }

  return (
    <View pointerEvents="none" style={styles.wrap}>
      <AppText variant="display" style={styles.digit}>
        {seconds}
      </AppText>
    </View>
  );
}

export const CountdownOverlay = memo(CountdownOverlayComponent);

const styles = StyleSheet.create({
  wrap: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.15)',
  },
  digit: {
    fontSize: 96,
    lineHeight: 104,
    fontWeight: '600',
    textShadowColor: 'rgba(0,0,0,0.45)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 12,
  },
});
