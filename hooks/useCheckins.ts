import { useCallback, useEffect, useState } from 'react';
import { getCheckinHistory, getTodayCheckin, saveCheckin, type CheckinRecord } from '../lib';
import { useAuth } from './useAuth';

export function useCheckins() {
  const { user } = useAuth();
  const [todayCheckin, setTodayCheckin] = useState<CheckinRecord | null>(null);
  const [history, setHistory] = useState<CheckinRecord[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    if (!user) {
      setTodayCheckin(null);
      setHistory([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    const [todayResult, historyResult] = await Promise.all([
      getTodayCheckin(user.id),
      getCheckinHistory(user.id, 7),
    ]);
    setTodayCheckin(todayResult.checkin);
    setHistory(historyResult.history);
    setLoading(false);
  }, [user]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const registerCheckin = async (humor: number, notaOpcional: string) => {
    if (!user) return { error: 'Usuário não autenticado.' };
    const { error } = await saveCheckin(user.id, humor, notaOpcional);
    if (!error) await refresh();
    return { error };
  };

  return { todayCheckin, history, loading, registerCheckin };
}
