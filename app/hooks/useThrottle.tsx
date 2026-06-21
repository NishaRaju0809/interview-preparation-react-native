import { useCallback, useEffect, useRef } from "react";

const useThrottle = <T extends (...args: any[]) => void>(
  callback: T,
  limit: number,
) => {
  const lastCalled = useRef(0);
  const callbackRef = useRef(callback);

  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  return useCallback(
    (...args: Parameters<T>) => {
      const now = Date.now();
      if (now - lastCalled.current < limit) {
        return;
      }
      lastCalled.current = now;
      callbackRef.current(...args);
    },
    [limit],
  );
};
export default useThrottle;
