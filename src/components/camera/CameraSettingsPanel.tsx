import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { PressableScale } from '@/components/ui/PressableScale';
import { Space } from '@/constants/poseguide-theme';
import type { CameraFlashMode } from '@/types/camera-flash';

type TimerSec = 0 | 3 | 5 | 10;

type Props = {
  gridVisible: boolean;
  onGridVisibleChange: (value: boolean) => void;
  timerSec: TimerSec;
  onTimerSecChange: (value: TimerSec) => void;
  flashMode: CameraFlashMode;
  onFlashModeChange: (mode: CameraFlashMode) => void;
};

const TIMER_OPTIONS: TimerSec[] = [0, 3, 5, 10];
const FLASH_OPTIONS: CameraFlashMode[] = ['off', 'on', 'auto'];

function ChipRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <View style={styles.row}>
      <AppText variant="caption" muted style={styles.rowLabel}>
        {label}
      </AppText>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chips}>
        {children}
      </ScrollView>
    </View>
  );
}

export function CameraSettingsPanel({
  gridVisible,
  onGridVisibleChange,
  timerSec,
  onTimerSecChange,
  flashMode,
  onFlashModeChange,
}: Props) {
  return (
    <View style={styles.root}>
      <ChipRow label="Grid">
        <PressableScale
          haptic="selection"
          style={[styles.chip, !gridVisible && styles.chipActive]}
          onPress={() => onGridVisibleChange(false)}>
          <AppText variant="caption">Off</AppText>
        </PressableScale>
        <PressableScale
          haptic="selection"
          style={[styles.chip, gridVisible && styles.chipActive]}
          onPress={() => onGridVisibleChange(true)}>
          <AppText variant="caption">On</AppText>
        </PressableScale>
      </ChipRow>

      <ChipRow label="Timer">
        {TIMER_OPTIONS.map((sec) => (
          <PressableScale
            key={sec}
            haptic="selection"
            style={[styles.chip, timerSec === sec && styles.chipActive]}
            onPress={() => onTimerSecChange(sec)}>
            <AppText variant="caption">{sec === 0 ? 'Off' : `${sec}s`}</AppText>
          </PressableScale>
        ))}
      </ChipRow>

      <ChipRow label="Flash">
        {FLASH_OPTIONS.map((mode) => (
          <PressableScale
            key={mode}
            haptic="selection"
            style={[styles.chip, flashMode === mode && styles.chipActive]}
            onPress={() => onFlashModeChange(mode)}>
            <AppText variant="caption">
              {mode === 'off' ? 'Off' : mode === 'on' ? 'On' : 'Auto'}
            </AppText>
          </PressableScale>
        ))}
      </ChipRow>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    gap: Space.sm,
    paddingBottom: Space.xs,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Space.sm,
  },
  rowLabel: {
    width: 44,
  },
  chips: {
    flexDirection: 'row',
    gap: Space.sm,
    flex: 1,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  chipActive: {
    backgroundColor: 'rgba(255,255,255,0.22)',
  },
});
