import { memo } from 'react';
import { StyleSheet, View } from 'react-native';

type Props = {
  visible: boolean;
};

function CameraGridComponent({ visible }: Props) {
  if (!visible) {
    return null;
  }

  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <View style={[styles.line, styles.thirdV, { left: '33.33%' }]} />
      <View style={[styles.line, styles.thirdV, { left: '66.66%' }]} />
      <View style={[styles.line, styles.thirdH, { top: '33.33%' }]} />
      <View style={[styles.line, styles.thirdH, { top: '66.66%' }]} />
    </View>
  );
}

export const CameraGrid = memo(CameraGridComponent);

const styles = StyleSheet.create({
  line: {
    position: 'absolute',
    backgroundColor: 'rgba(255,255,255,0.28)',
  },
  thirdV: {
    top: 0,
    bottom: 0,
    width: StyleSheet.hairlineWidth,
  },
  thirdH: {
    left: 0,
    right: 0,
    height: StyleSheet.hairlineWidth,
  },
});
