import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { Layout } from '@/constants/layout';
import { Space } from '@/constants/poseguide-theme';

type Props = {
  title: string;
  subtitle?: string;
  meta?: string;
};

export function SectionHeader({ title, subtitle, meta }: Props) {
  return (
    <View style={styles.wrap} accessibilityRole="header">
      <View style={styles.textBlock}>
        {subtitle ? (
          <AppText variant="caption" muted>
            {subtitle}
          </AppText>
        ) : null}
        <AppText variant="title" style={styles.title}>
          {title}
        </AppText>
      </View>
      {meta ? (
        <AppText variant="caption" muted style={styles.meta}>
          {meta}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: Space.md,
    marginBottom: Layout.sectionHeaderBottom,
  },
  textBlock: {
    flex: 1,
    gap: Space.xs,
  },
  title: {
    fontSize: 22,
    lineHeight: 28,
    letterSpacing: -0.3,
  },
  meta: {
    paddingBottom: 2,
  },
});
