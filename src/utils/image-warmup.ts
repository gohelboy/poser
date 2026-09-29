import { Image } from 'expo-image';

import { categories } from '@/data/categories';
import { getPoseRemoteUri } from '@/data/pose-remote-uris';
import { getPosesByCategory, poses } from '@/data/poses';
import { forEachInIdleBatches } from '@/utils/run-when-idle';

function prefetchRemote(uri: string) {
  void Image.prefetch(uri).catch(() => undefined);
}

function collectBrowseWarmupUris(): string[] {
  const uris: string[] = [];

  for (const category of categories) {
    const cover = getPosesByCategory(category.id)[0];
    if (!cover) {
      continue;
    }
    const remote = getPoseRemoteUri(cover.id);
    if (remote) {
      uris.push(remote);
    }
  }

  for (const pose of poses.slice(0, 12)) {
    const remote = getPoseRemoteUri(pose.id);
    if (remote) {
      uris.push(remote);
    }
  }

  return uris;
}

/** Warm disk/memory cache after first paint — keeps browse scrolling smooth. */
export function scheduleBrowseImageWarmup() {
  const uris = collectBrowseWarmupUris();
  forEachInIdleBatches(uris, 4, prefetchRemote);
}

export function warmPoseImages(poseIds: string[]) {
  const uris = poseIds
    .map((id) => getPoseRemoteUri(id))
    .filter((uri): uri is string => Boolean(uri));
  forEachInIdleBatches(uris, 4, prefetchRemote);
}
