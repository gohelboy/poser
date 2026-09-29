import { memo, useMemo } from 'react';
import { PanResponder, StyleSheet, View } from 'react-native';

type Props = {
  enabled: boolean;
  onFocus: (x: number, y: number) => void;
  onBeginExposureDrag: () => void;
  onExposureDrag: (translationY: number) => void;
};

const TAP_SLOP = 14;
const EXPOSURE_DRAG_THRESHOLD = 18;

function CameraProGesturesComponent({
  enabled,
  onFocus,
  onBeginExposureDrag,
  onExposureDrag,
}: Props) {
  const panResponder = useMemo(() => {
    const tracking = {
      mode: 'idle' as 'idle' | 'tap' | 'exposure',
      start: { x: 0, y: 0 },
    };

    return PanResponder.create({
      onStartShouldSetPanResponder: () => enabled,
      onMoveShouldSetPanResponder: (_, gesture) =>
        enabled &&
        (Math.abs(gesture.dy) > EXPOSURE_DRAG_THRESHOLD ||
          Math.abs(gesture.dx) > TAP_SLOP),
      onPanResponderGrant: (evt) => {
        const { locationX, locationY } = evt.nativeEvent;
        tracking.start = { x: locationX, y: locationY };
        tracking.mode = 'tap';
      },
      onPanResponderMove: (_, gesture) => {
        if (!enabled) {
          return;
        }
        const { dx, dy } = gesture;
        if (
          tracking.mode === 'tap' &&
          Math.abs(dy) > EXPOSURE_DRAG_THRESHOLD &&
          Math.abs(dy) > Math.abs(dx)
        ) {
          tracking.mode = 'exposure';
          onBeginExposureDrag();
        }
        if (tracking.mode === 'exposure') {
          onExposureDrag(dy);
        }
      },
      onPanResponderRelease: (_, gesture) => {
        if (!enabled) {
          return;
        }
        const moved =
          Math.abs(gesture.dx) < TAP_SLOP && Math.abs(gesture.dy) < TAP_SLOP;
        if (tracking.mode === 'tap' && moved) {
          onFocus(tracking.start.x, tracking.start.y);
        }
        tracking.mode = 'idle';
      },
      onPanResponderTerminate: () => {
        tracking.mode = 'idle';
      },
    });
  }, [enabled, onBeginExposureDrag, onExposureDrag, onFocus]);

  if (!enabled) {
    return null;
  }

  return (
    <View
      style={styles.layer}
      pointerEvents="box-none"
      accessibilityLabel="Camera focus and exposure"
      accessibilityHint="Tap to focus. Drag up or down to adjust exposure.">
      <View style={styles.touchTarget} {...panResponder.panHandlers} />
    </View>
  );
}

export const CameraProGestures = memo(CameraProGesturesComponent);

const styles = StyleSheet.create({
  layer: {
    ...StyleSheet.absoluteFill,
  },
  touchTarget: {
    flex: 1,
  },
});
