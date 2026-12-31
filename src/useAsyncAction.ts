import { useCallback, useEffect, useRef, useState } from "react";

/** useAsyncAction 返回的状态与执行函数。 */
export interface UseAsyncActionResult {
  /** 当前是否有异步操作正在执行。 */
  pending: boolean;
  /** 执行同步或异步操作；若已有操作执行中则立即返回 undefined，不重复调用 fn。 */
  run: <T>(fn: () => Promise<T> | T) => Promise<T | undefined>;
}

/**
 * 管理单次异步操作的执行中状态，阻止双击或同一事件循环内的重复触发。
 * 通过 ref 守卫保证同步重入也被拦截，并在组件卸载后避免调用 setState。
 */
export function useAsyncAction(): UseAsyncActionResult {
  const [pending, setPending] = useState(false);
  const pendingRef = useRef(false);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const run = useCallback(
    async <T,>(fn: () => Promise<T> | T): Promise<T | undefined> => {
      if (pendingRef.current) {
        return undefined;
      }
      pendingRef.current = true;
      if (mountedRef.current) {
        setPending(true);
      }
      try {
        return await fn();
      } finally {
        pendingRef.current = false;
        if (mountedRef.current) {
          setPending(false);
        }
      }
    },
    [],
  );

  return { pending, run };
}
