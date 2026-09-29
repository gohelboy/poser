import { type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { IconButton } from '@/components/ui/IconButton';
import { Layout } from '@/constants/layout';
import { Space } from '@/constants/poseguide-theme';

type Props = {
  onBack: () => void;
  label?: string;
  title: string;
  right?: ReactNode;
  backVariant?: 'glass' | 'solid';
  /** Category-style large centered title */
  prominent?: boolean;
};

export function ScreenHeader({
  onBack,
  label,
  title,
  right,
  backVariant = 'solid',
  prominent = false,
}: Props) {
  return (
    <View style={styles.row}>
      <IconButton
        name="chevron-back"
        onPress={onBack}
        accessibilityLabel="Go back"
        variant={backVariant}
      />
      <View style={styles.center}>
        {label ? (
          <AppText variant="caption" muted numberOfLines={2}>
            {label}
          </AppText>
        ) : null}
        <AppText
          variant={prominent ? 'title' : 'body'}
          style={prominent ? styles.prominentTitle : styles.title}
          numberOfLines={prominent ? 1 : 2}>
          {title}
        </AppText>
      </View>
      {right ?? <View style={styles.spacer} />}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Layout.screenPaddingX,
    paddingTop: Space.sm,
    paddingBottom: Space.md,
    gap: Layout.headerGap,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    gap: 2,
  },
  title: {
    fontWeight: '600',
    textAlign: 'center',
  },
  prominentTitle: {
    fontSize: 20,
    lineHeight: 24,
    letterSpacing: -0.3,
    textAlign: 'center',
  },
  spacer: {
    width: Layout.iconButtonSize,
  },
});
