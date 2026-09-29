/* eslint-disable react-hooks/refs -- gesture handlers sync transform via refs on JS thread */
import { memo, useCallback, useEffect, useMemo, useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { runOnJS } from 'react-native-reanimated';

import { ReferenceImage } from '@/components/ReferenceImage';
import {
  OVERLAY_SCALE_MAX,
  OVERLAY_SCALE_MIN,
  type OverlayTransform,
} from '@/types/overlay-transform';
import type { PoseReference } from '@/types/pose-reference';

type Props = {
  reference: PoseReference;
  opacity: number;
  visible: boolean;
  transform: OverlayTransform;
  editMode: boolean;
  onTransformChange: (patch: Partial<OverlayTransform>) => void;
};

const OverlayImageLayer = memo(function OverlayImageLayer({
  reference,
}: {
  reference: PoseReference;
}) {
  return (
    <ReferenceImage
      reference={reference}
      contentFit="contain"
      staticImage
      style={styles.image}
    />
  );
});

function clampScale(scale: number): number {
  return Math.min(OVERLAY_SCALE_MAX, Math.max(OVERLAY_SCALE_MIN, scale));
}

function CameraOverlayInner({
  reference,
  opacity,
  transform,
  editMode,
  onTransformChange,
}: Omit<Props, 'visible'>) {
  const transformRef = useRef(transform);
  useEffect(() => {
    transformRef.current = transform;
  }, [transform]);

  const gestureStart = useRef({
    translateX: 0,
    translateY: 0,
    scale: 1,
    rotationDeg: 0,
  });

  const onTransformChangeRef = useRef(onTransformChange);
  useEffect(() => {
    onTransformChangeRef.current = onTransformChange;
  }, [onTransformChange]);

  const applyTransform = useCallback((patch: Partial<OverlayTransform>) => {
    onTransformChangeRef.current(patch);
  }, []);

  const capturePanStart = useCallback(() => {
    const t = transformRef.current;
    gestureStart.current.translateX = t.translateX;
    gestureStart.current.translateY = t.translateY;
  }, []);

  const updatePan = useCallback((translationX: number, translationY: number) => {
    applyTransform({
      translateX: gestureStart.current.translateX + translationX,
      translateY: gestureStart.current.translateY + translationY,
    });
  }, [applyTransform]);

  const capturePinchStart = useCallback(() => {
    gestureStart.current.scale = transformRef.current.scale;
  }, []);

  const updatePinch = useCallback((pinchScale: number) => {
    applyTransform({
      scale: clampScale(gestureStart.current.scale * pinchScale),
    });
  }, [applyTransform]);

  const captureRotationStart = useCallback(() => {
    gestureStart.current.rotationDeg = transformRef.current.rotationDeg;
  }, []);

  const updateRotation = useCallback((rotationRad: number) => {
    const deltaDeg = (rotationRad * 180) / Math.PI;
    applyTransform({
      rotationDeg: gestureStart.current.rotationDeg + deltaDeg,
    });
  }, [applyTransform]);

  const editGesture = useMemo(() => {
    const pan = Gesture.Pan()
      .enabled(editMode)
      .onStart(() => {
        runOnJS(capturePanStart)();
      })
      .onUpdate((event) => {
        runOnJS(updatePan)(event.translationX, event.translationY);
      });

    const pinch = Gesture.Pinch()
      .enabled(editMode)
      .onStart(() => {
        runOnJS(capturePinchStart)();
      })
      .onUpdate((event) => {
        runOnJS(updatePinch)(event.scale);
      });

    const rotation = Gesture.Rotation()
      .enabled(editMode)
      .onStart(() => {
        runOnJS(captureRotationStart)();
      })
      .onUpdate((event) => {
        runOnJS(updateRotation)(event.rotation);
      });

    return Gesture.Simultaneous(pan, pinch, rotation);
  }, [
    capturePanStart,
    capturePinchStart,
    captureRotationStart,
    editMode,
    updatePan,
    updatePinch,
    updateRotation,
  ]);

  const scaleX = transform.flipped ? -transform.scale : transform.scale;

  const frame = (
    <View
      style={[
        styles.imageFrame,
        {
          opacity,
          transform: [
            { translateX: transform.translateX },
            { translateY: transform.translateY },
            { scaleX },
            { scaleY: transform.scale },
            { rotate: `${transform.rotationDeg}deg` },
          ],
        },
      ]}>
      <OverlayImageLayer reference={reference} />
    </View>
  );

  return (
    <View style={styles.container} pointerEvents={editMode ? 'box-none' : 'none'}>
      {editMode ? (
        <GestureDetector gesture={editGesture}>
          <View style={styles.gestureLayer} collapsable={false}>
            {frame}
          </View>
        </GestureDetector>
      ) : (
        frame
      )}
    </View>
  );
}

function CameraOverlayComponent(props: Props) {
  if (!props.visible) {
    return null;
  }
  return <CameraOverlayInner {...props} />;
}

export const CameraOverlay = memo(CameraOverlayComponent);

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFill,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 88,
  },
  gestureLayer: {
    width: '100%',
    height: '100%',
  },
  imageFrame: {
    width: '100%',
    height: '100%',
  },
  image: {
    width: '100%',
    height: '100%',
  },
});
