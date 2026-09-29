import { Slider } from '@expo/ui/community/slider';
import Ionicons from '@expo/vector-icons/Ionicons';
import type { ComponentProps } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { PressableScale } from '@/components/ui/PressableScale';
import { Palette, Space } from '@/constants/poseguide-theme';

type IconName = ComponentProps<typeof Ionicons>['name'];

type Props = {
  overlayVisible: boolean;
  onOverlayVisibleChange: (visible: boolean) => void;
  overlayOpacity: number;
  onOverlayOpacityChange: (value: number) => void;
  editMode: boolean;
  onEditModeChange: (value: boolean) => void;
  onFlip: () => void;
  onRotate: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onReset: () => void;
};

function IconToolButton({
  name,
  label,
  onPress,
  disabled,
  active,
}: {
  name: IconName;
  label: string;
  onPress: () => void;
  disabled?: boolean;
  active?: boolean;
}) {
  return (
    <PressableScale
      style={[styles.iconBtn, active && styles.iconBtnActive, disabled && styles.disabled]}
      onPress={onPress}
      disabled={disabled}
      haptic="selection"
      accessibilityLabel={label}>
      <Ionicons name={name} size={22} color={active ? Palette.bg : Palette.text} />
    </PressableScale>
  );
}

export function OverlayControlsPanel({
  overlayVisible,
  onOverlayVisibleChange,
  overlayOpacity,
  onOverlayOpacityChange,
  editMode,
  onEditModeChange,
  onFlip,
  onRotate,
  onZoomIn,
  onZoomOut,
  onReset,
}: Props) {
  const toolsDisabled = !overlayVisible;

  return (
    <View style={styles.root}>
      <View style={styles.sliderBlock}>
        <AppText variant="caption" muted>
          Opacity {Math.round(overlayOpacity * 100)}%
        </AppText>
        <Slider
          style={styles.slider}
          value={overlayOpacity}
          minimumValue={0.1}
          maximumValue={0.85}
          step={0.01}
          minimumTrackTintColor={Palette.text}
          maximumTrackTintColor="rgba(255,255,255,0.12)"
          thumbTintColor={Palette.captureCore}
          onValueChange={onOverlayOpacityChange}
          disabled={toolsDisabled}
        />
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.actionRow}
        keyboardShouldPersistTaps="handled">
        <PressableScale
          style={[styles.pillBtn, overlayVisible && styles.pillBtnActive]}
          onPress={() => onOverlayVisibleChange(!overlayVisible)}
          haptic="selection"
          accessibilityLabel={overlayVisible ? 'Hide reference' : 'Show reference'}>
          <Ionicons
            name={overlayVisible ? 'eye-outline' : 'eye-off-outline'}
            size={20}
            color={overlayVisible ? Palette.bg : Palette.text}
          />
          <AppText
            variant="caption"
            style={[styles.pillLabel, overlayVisible && styles.pillLabelActive]}>
            Reference
          </AppText>
        </PressableScale>

        <PressableScale
          style={[
            styles.pillBtn,
            editMode && styles.pillBtnActive,
            toolsDisabled && styles.disabled,
          ]}
          onPress={() => onEditModeChange(!editMode)}
          disabled={toolsDisabled}
          haptic="selection">
          <Ionicons
            name={editMode ? 'checkmark-circle' : 'hand-left-outline'}
            size={20}
            color={editMode ? Palette.bg : Palette.text}
          />
          <AppText variant="caption" style={[styles.pillLabel, editMode && styles.pillLabelActive]}>
            Adjust
          </AppText>
        </PressableScale>

        <IconToolButton
          name="swap-horizontal-outline"
          label="Flip reference"
          onPress={onFlip}
          disabled={toolsDisabled}
        />
        <IconToolButton
          name="refresh-outline"
          label="Rotate 90 degrees"
          onPress={onRotate}
          disabled={toolsDisabled}
        />
        <IconToolButton
          name="remove-outline"
          label="Zoom out"
          onPress={onZoomOut}
          disabled={toolsDisabled}
        />
        <IconToolButton
          name="add-outline"
          label="Zoom in"
          onPress={onZoomIn}
          disabled={toolsDisabled}
        />
        <IconToolButton
          name="arrow-undo-outline"
          label="Reset alignment"
          onPress={onReset}
          disabled={toolsDisabled}
        />
      </ScrollView>

      {editMode && overlayVisible ? (
        <AppText variant="caption" muted style={styles.editHint}>
          Drag, pinch, and twist on the preview to fine-tune.
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    gap: 10,
  },
  sliderBlock: {
    gap: 4,
  },
  slider: {
    width: '100%',
    height: 32,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Space.sm,
    paddingVertical: 2,
  },
  pillBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  pillBtnActive: {
    backgroundColor: Palette.text,
  },
  pillLabel: {
    fontWeight: '600',
    fontSize: 13,
  },
  pillLabelActive: {
    color: Palette.bg,
  },
  iconBtn: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  iconBtnActive: {
    backgroundColor: Palette.text,
  },
  editHint: {
    lineHeight: 16,
    fontSize: 11,
  },
  disabled: {
    opacity: 0.45,
  },
});
