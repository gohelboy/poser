import { memo, useDeferredValue, useEffect, useMemo, useState } from 'react';
import { Platform, ScrollView, StyleSheet, View } from 'react-native';

import { AppIcon } from '@/components/AppIcon';
import { HomeSearchBar } from '@/components/HomeSearchBar';
import { PoseCard } from '@/components/PoseCard';
import { EmptyBrowseState } from '@/components/ui/EmptyBrowseState';
import { ScreenEnter } from '@/components/ui/ScreenEnter';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { ScreenLayout } from '@/components/ui/ScreenLayout';
import { Layout } from '@/constants/layout';
import { Space } from '@/constants/poseguide-theme';
import { searchPoses } from '@/data/poses';
import type { Pose } from '@/types/pose';
import { useAppRouter } from '@/hooks/use-app-router';
import { scheduleBrowseImageWarmup } from '@/utils/image-warmup';

const PoseGrid = memo(function PoseGrid({ poses, query }: { poses: Pose[]; query: string }) {
  const rows: Pose[][] = [];
  for (let i = 0; i < poses.length; i += 2) {
    rows.push(poses.slice(i, i + 2));
  }

  if (poses.length === 0) {
    return (
      <EmptyBrowseState
        title="No matches"
        message={`Nothing for “${query.trim()}”. Try another search.`}
      />
    );
  }

  return (
    <View style={styles.grid}>
      {rows.map((pair, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          {pair.map((pose) => (
            <View key={pose.id} style={styles.cell}>
              <PoseCard pose={pose} />
            </View>
          ))}
          {pair.length === 1 ? <View style={styles.cell} /> : null}
        </View>
      ))}
    </View>
  );
});

export default function BuiltInPosesScreen() {
  const router = useAppRouter();
  const [query, setQuery] = useState('');
  const trimmedQuery = query.trim();
  const deferredQuery = useDeferredValue(trimmedQuery);
  const isUpdatingResults = trimmedQuery.length > 0 && trimmedQuery !== deferredQuery;

  const poses = useMemo(() => searchPoses(deferredQuery), [deferredQuery]);

  useEffect(() => {
    scheduleBrowseImageWarmup();
  }, []);

  return (
    <ScreenLayout>
      <ScreenEnter>
        <ScreenHeader
          prominent
          onBack={() => router.back()}
          label="Built-in"
          title="Poses"
          right={<AppIcon size={36} variant="app" />}
        />
        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          removeClippedSubviews={Platform.OS === 'android'}>
          <View style={styles.searchWrap}>
            <HomeSearchBar value={query} onChangeText={setQuery} />
          </View>

          <View style={[styles.section, isUpdatingResults && styles.sectionPending]}>
            <PoseGrid poses={poses} query={deferredQuery} />
          </View>
        </ScrollView>
      </ScreenEnter>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingHorizontal: Layout.screenPaddingX,
    paddingBottom: Layout.screenPaddingBottom,
  },
  searchWrap: {
    marginBottom: Space.md,
  },
  section: {
    paddingTop: Space.xs,
  },
  sectionPending: {
    opacity: 0.88,
  },
  grid: {
    gap: Layout.cardGap,
  },
  row: {
    flexDirection: 'row',
    gap: Layout.cardGap,
  },
  cell: {
    flex: 1,
  },
});
