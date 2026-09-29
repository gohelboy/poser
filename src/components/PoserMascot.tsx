import { memo } from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';
import Svg, { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';

import {
  PoMascotBodyPaths,
  PoMascotColors,
  PoMascotFace,
  PoMascotGhostOffset,
  PoMascotLimbPaths,
  PoMascotStroke,
  PoMascotViewfinder,
} from '@/constants/po-mascot-art';
import { Palette } from '@/constants/poseguide-theme';

export type PoserMascotLayout = 'icon' | 'character' | 'avatar';

type Props = {
  size?: number;
  style?: ViewStyle;
  /** icon = full app tile; character = in-app; avatar = face-forward sticker */
  layout?: PoserMascotLayout;
  showBackground?: boolean;
  showViewfinder?: boolean;
  showGhost?: boolean;
  accessibilityLabel?: string;
};

function CartoonBody({ fill, stroke, strokeWidth }: { fill: string; stroke?: string; strokeWidth?: number }) {
  const sw = strokeWidth ?? PoMascotStroke.thick;
  return (
    <>
      <Path
        fill={fill}
        stroke={stroke}
        strokeWidth={stroke ? sw : 0}
        strokeLinejoin="round"
        d={PoMascotBodyPaths.leftLeg}
      />
      <Path
        fill={fill}
        stroke={stroke}
        strokeWidth={stroke ? sw : 0}
        strokeLinejoin="round"
        d={PoMascotBodyPaths.rightLeg}
      />
      <Path
        fill={fill}
        stroke={stroke}
        strokeWidth={stroke ? sw : 0}
        strokeLinejoin="round"
        d={PoMascotBodyPaths.torso}
      />
      {stroke ? (
        <>
          <Path
            fill="none"
            stroke={stroke}
            strokeWidth={PoMascotStroke.limb}
            strokeLinecap="round"
            d={PoMascotLimbPaths.leftArm}
          />
          <Circle
            cx={PoMascotBodyPaths.leftHand.cx}
            cy={PoMascotBodyPaths.leftHand.cy}
            r={PoMascotBodyPaths.leftHand.r}
            fill={fill}
            stroke={stroke}
            strokeWidth={14}
          />
          <Path
            fill="none"
            stroke={stroke}
            strokeWidth={PoMascotStroke.limb}
            strokeLinecap="round"
            d={PoMascotLimbPaths.rightArm}
          />
          <Circle
            cx={PoMascotBodyPaths.rightHand.cx}
            cy={PoMascotBodyPaths.rightHand.cy}
            r={PoMascotBodyPaths.rightHand.r}
            fill={fill}
            stroke={stroke}
            strokeWidth={14}
          />
        </>
      ) : (
        <>
          <Path
            fill="none"
            stroke={fill}
            strokeWidth={PoMascotStroke.limb}
            strokeLinecap="round"
            d={PoMascotLimbPaths.leftArm}
          />
          <Circle
            cx={PoMascotBodyPaths.leftHand.cx}
            cy={PoMascotBodyPaths.leftHand.cy}
            r={PoMascotBodyPaths.leftHand.r}
            fill={fill}
          />
          <Path
            fill="none"
            stroke={fill}
            strokeWidth={PoMascotStroke.limb}
            strokeLinecap="round"
            d={PoMascotLimbPaths.rightArm}
          />
          <Circle
            cx={PoMascotBodyPaths.rightHand.cx}
            cy={PoMascotBodyPaths.rightHand.cy}
            r={PoMascotBodyPaths.rightHand.r}
            fill={fill}
          />
        </>
      )}
      <Circle
        cx={PoMascotBodyPaths.head.cx}
        cy={PoMascotBodyPaths.head.cy}
        r={PoMascotBodyPaths.head.r}
        fill={fill}
        stroke={stroke}
        strokeWidth={stroke ? sw : 0}
      />
    </>
  );
}

function CartoonFace() {
  const f = PoMascotFace;
  return (
    <G>
      <Circle cx={f.leftBlush.cx} cy={f.leftBlush.cy} r={f.leftBlush.r} fill={PoMascotColors.blush} opacity={0.45} />
      <Circle cx={f.rightBlush.cx} cy={f.rightBlush.cy} r={f.rightBlush.r} fill={PoMascotColors.blush} opacity={0.45} />
      <Ellipse
        cx={f.leftEye.cx}
        cy={f.leftEye.cy}
        rx={f.leftEye.rx}
        ry={f.leftEye.ry}
        fill={PoMascotColors.eyeWhite}
        stroke={PoMascotColors.outline}
        strokeWidth={PoMascotStroke.eye}
      />
      <Ellipse
        cx={f.rightEye.cx}
        cy={f.rightEye.cy}
        rx={f.rightEye.rx}
        ry={f.rightEye.ry}
        fill={PoMascotColors.eyeWhite}
        stroke={PoMascotColors.outline}
        strokeWidth={PoMascotStroke.eye}
      />
      <Circle cx={f.leftPupil.cx} cy={f.leftPupil.cy} r={f.leftPupil.r} fill={PoMascotColors.pupil} />
      <Circle cx={f.rightPupil.cx} cy={f.rightPupil.cy} r={f.rightPupil.r} fill={PoMascotColors.pupil} />
      <Circle cx={f.leftHighlight.cx} cy={f.leftHighlight.cy} r={f.leftHighlight.r} fill={PoMascotColors.eyeWhite} />
      <Circle cx={f.rightHighlight.cx} cy={f.rightHighlight.cy} r={f.rightHighlight.r} fill={PoMascotColors.eyeWhite} />
      <Path
        d={f.smile}
        stroke={PoMascotColors.outline}
        strokeWidth={PoMascotStroke.detail}
        fill="none"
        strokeLinecap="round"
      />
    </G>
  );
}

/**
 * POSER cartoon mascot (“Po”) — chibi pose figure for icon, UI, and future motion.
 */
export const PoserMascot = memo(function PoserMascot({
  size = 88,
  style,
  layout = 'character',
  showBackground = true,
  showViewfinder,
  showGhost,
  accessibilityLabel = 'POSER mascot Po',
}: Props) {
  const isIcon = layout === 'icon';
  const isAvatar = layout === 'avatar';
  const viewfinder = showViewfinder ?? isIcon;
  const ghost = showGhost ?? isIcon;
  const radius = Math.round(size * 0.223);
  const bgOn = showBackground && !isAvatar;

  return (
    <View
      style={[
        styles.wrap,
        bgOn && {
          width: size,
          height: size,
          borderRadius: radius,
          backgroundColor: Palette.bg,
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: 'rgba(255,255,255,0.08)',
        },
        isAvatar && { width: size, height: size },
        style,
      ]}
      accessibilityRole="image"
      accessibilityLabel={accessibilityLabel}>
      <Svg width={size} height={size} viewBox="0 0 1024 1024" fill="none">
        {bgOn ? <Rect width={1024} height={1024} fill={Palette.bg} /> : null}

        {viewfinder ? (
          <G stroke="#FAFAFA" strokeOpacity={0.36} strokeWidth={26} strokeLinecap="round">
            {PoMascotViewfinder.map((d) => (
              <Path key={d} d={d} />
            ))}
          </G>
        ) : null}

        <G
          transform={
            isAvatar
              ? [{ translateX: 512 }, { translateY: 540 }, { scale: 2.35 }, { translateX: -512 }, { translateY: -370 }]
              : undefined
          }>
          {ghost && !isAvatar ? (
            <G translateX={PoMascotGhostOffset.x} translateY={PoMascotGhostOffset.y} opacity={0.3}>
              <CartoonBody fill={PoMascotColors.ghost} />
            </G>
          ) : null}

          {!isAvatar ? (
            <G>
              <CartoonBody fill={PoMascotColors.skin} stroke={PoMascotColors.outline} />
              <CartoonFace />
            </G>
          ) : (
            <G>
              <Circle
                cx={PoMascotBodyPaths.head.cx}
                cy={PoMascotBodyPaths.head.cy}
                r={PoMascotBodyPaths.head.r}
                fill={PoMascotColors.skin}
                stroke={PoMascotColors.outline}
                strokeWidth={PoMascotStroke.thick}
              />
              <Path
                fill={PoMascotColors.skin}
                stroke={PoMascotColors.outline}
                strokeWidth={PoMascotStroke.thick}
                strokeLinejoin="round"
                d="M458 458c28-8 56-8 84 0v36c-28 12-56 12-84 0v-36z"
              />
              <CartoonFace />
            </G>
          )}
        </G>
      </Svg>
    </View>
  );
});

const styles = StyleSheet.create({
  wrap: {
    overflow: 'hidden',
  },
});
