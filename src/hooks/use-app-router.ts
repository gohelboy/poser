import { useRouter, type Href } from 'expo-router';
import { useMemo } from 'react';

import { runWithNavigationLock } from '@/utils/navigation-lock';

export function useAppRouter() {
  const router = useRouter();

  return useMemo(
    () => ({
      push: (href: Href) => {
        runWithNavigationLock(() => router.push(href));
      },
      replace: (href: Href) => {
        runWithNavigationLock(() => router.replace(href));
      },
      back: () => {
        runWithNavigationLock(() => router.back());
      },
      /** Escape hatch — permissions, capture flow, etc. */
      raw: router,
    }),
    [router],
  );
}
