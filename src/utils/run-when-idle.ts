type IdleRequestOptions = {
  timeout?: number;
};

type IdleDeadline = {
  timeRemaining: () => number;
};

type RequestIdleCallback = (
  callback: (deadline: IdleDeadline) => void,
  options?: IdleRequestOptions,
) => number;

const IDLE_TIMEOUT_MS = 2500;

/** Schedule work when the runtime is idle (replaces deprecated InteractionManager). */
export function runWhenIdle(task: () => void, options?: IdleRequestOptions): void {
  const requestIdleCallback = (
    globalThis as typeof globalThis & { requestIdleCallback?: RequestIdleCallback }
  ).requestIdleCallback;

  if (typeof requestIdleCallback === 'function') {
    requestIdleCallback(() => task(), { timeout: options?.timeout ?? IDLE_TIMEOUT_MS });
    return;
  }

  setTimeout(task, 16);
}

/** Process items in small batches across idle callbacks. */
export function forEachInIdleBatches<T>(
  items: T[],
  batchSize: number,
  fn: (item: T) => void,
): void {
  if (items.length === 0) {
    return;
  }

  let index = 0;

  const runBatch = (deadline?: IdleDeadline) => {
    while (index < items.length) {
      if (deadline && deadline.timeRemaining() <= 0) {
        runWhenIdle(runBatch);
        return;
      }
      fn(items[index]);
      index += 1;
      if (index % batchSize === 0 && index < items.length) {
        runWhenIdle(runBatch);
        return;
      }
    }
  };

  runWhenIdle(runBatch);
}
