import { LinearGradient } from 'expo-linear-gradient';
import { type ReactNode } from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';

import { Palette } from '@/constants/poseguide-theme';

type Variant = 'default' | 'camera' | 'immersive';

type Props = {
  children: ReactNode;
  variant?: Variant;
  edges?: Edge[];
  style?: ViewStyle;
  contentStyle?: ViewStyle;
};

export function ScreenLayout({
  children,
  variant = 'default',
  edges = ['top', 'left', 'right'],
  style,
  contentStyle,
}: Props) {
  const gradient =
    variant === 'camera'
      ? (['#000000', '#000000'] as const)
      : variant === 'immersive'
        ? (['#0a0a0c', Palette.bg] as const)
        : ([Palette.bgElevated, Palette.bg] as const);

  return (
    <View style={[styles.root, style]}>
      <LinearGradient colors={[...gradient]} style={StyleSheet.absoluteFill} />
      <SafeAreaView style={[styles.safe, contentStyle]} edges={edges}>
        {children}
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Palette.bg,
  },
  safe: {
    flex: 1,
  },
});
