import { type ReactNode } from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';

import { Palette } from '@/constants/poseguide-theme';

type Props = {
  children: ReactNode;
  style?: ViewStyle;
  /** @deprecated Stack handles motion; kept for layout wrapper only. */
  variant?: 'fade' | 'rise';
};

/** Layout wrapper (stack handles screen motion). */
export function ScreenEnter({ children, style }: Props) {
  return <View style={[styles.fill, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  fill: {
    flex: 1,
  },
});
