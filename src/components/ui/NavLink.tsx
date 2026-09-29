import { useRouter, type Href } from 'expo-router';
import { type ReactNode } from 'react';
import { type ViewStyle } from 'react-native';

import { PressableScale } from '@/components/ui/PressableScale';
import { runWithNavigationLock } from '@/utils/navigation-lock';

type Props = {
  href: Href;
  children: ReactNode;
  style?: ViewStyle;
  accessibilityLabel?: string;
};

export function NavLink({ href, children, style, accessibilityLabel }: Props) {
  const router = useRouter();

  return (
    <PressableScale
      style={style}
      accessibilityRole="link"
      accessibilityLabel={accessibilityLabel}
      onPress={() => runWithNavigationLock(() => router.push(href))}>
      {children}
    </PressableScale>
  );
}
