import { StyleSheet } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { PressableScale } from '@/components/ui/PressableScale';
import { Palette, Radii, Space } from '@/constants/poseguide-theme';

type Props = {
  label: string;
  onPress: () => void;
};

export function PrimaryCTA({ label, onPress }: Props) {
  return (
    <PressableScale style={styles.btn} onPress={onPress}>
      <AppText variant="body" style={styles.text}>
        {label}
      </AppText>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  btn: {
    backgroundColor: Palette.text,
    paddingHorizontal: Space.lg,
    paddingVertical: 14,
    borderRadius: Radii.pill,
    marginTop: Space.sm,
    minWidth: 200,
    alignItems: 'center',
  },
  text: {
    color: Palette.bg,
    fontWeight: '700',
  },
});
