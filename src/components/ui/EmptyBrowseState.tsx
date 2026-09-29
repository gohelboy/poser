import Ionicons from '@expo/vector-icons/Ionicons';
import { type ComponentProps } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { Palette, Space } from '@/constants/poseguide-theme';

type Props = {
  title: string;
  message: string;
  icon?: ComponentProps<typeof Ionicons>['name'];
};

export function EmptyBrowseState({
  title,
  message,
  icon = 'search-outline',
}: Props) {
  return (
    <View style={styles.wrap} accessibilityRole="text">
      <Ionicons name={icon} size={32} color={Palette.textTertiary} style={styles.icon} />
      <AppText variant="body" style={styles.title}>
        {title}
      </AppText>
      <AppText variant="caption" muted style={styles.message}>
        {message}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    paddingVertical: Space.xxl,
    paddingHorizontal: Space.lg,
    gap: Space.sm,
  },
  icon: {
    marginBottom: Space.xs,
  },
  title: {
    fontWeight: '600',
    textAlign: 'center',
  },
  message: {
    textAlign: 'center',
    maxWidth: 280,
  },
});
