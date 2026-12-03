import { useCallback, useEffect, useState } from 'react';
import { apiRequest } from '@/lib/api';

export function useApiResource(path) {
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState({
    data: null,
    error: null,
    isLoading: true,
  });

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    setState({ data: null, error: null, isLoading: true });

    apiRequest(path, { signal: controller.signal })
      .then((data) => {
        if (active) setState({ data, error: null, isLoading: false });
      })
      .catch((error) => {
        if (active && error.name !== 'AbortError') {
          setState({ data: null, error, isLoading: false });
        }
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [path, attempt]);

  const retry = useCallback(() => setAttempt((value) => value + 1), []);

  return { ...state, retry };
}
