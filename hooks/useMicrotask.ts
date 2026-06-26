import { useCallback, useEffect, useState } from 'react';
import { getTodayMicrotaskCompletion, setTodayMicrotaskCompletion } from '../lib';
import { useAuth } from './useAuth';

export function useMicrotask() {
  const { user } = useAuth();
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    if (!user) {
      setDone(false);
      setLoading(false);
      return;
    }

    setLoading(true);
    const { completed } = await getTodayMicrotaskCompletion(user.id);
    setDone(completed);
    setLoading(false);
  }, [user]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const toggle = async () => {
    if (!user) return;
    const next = !done;
    setDone(next);
    await setTodayMicrotaskCompletion(user.id, next);
  };

  return { done, loading, toggle };
}
