import { memo } from 'react';
import { StyleSheet, View } from 'react-native';

import { Layout } from '@/constants/layout';

export const ListSeparator = memo(function ListSeparator() {
  return <View style={styles.gap} />;
});

const styles = StyleSheet.create({
  gap: {
    height: Layout.cardGap,
  },
});
