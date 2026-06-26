import { supabase } from './supabase';

export type CheckinRecord = {
  humor: number;
  notaOpcional: string | null;
  createdAt: string;
};

function startOfToday(): string {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  return now.toISOString();
}

export async function getTodayCheckin(userId: string) {
  const { data, error } = await supabase
    .from('checkins')
    .select('humor, nota_opcional, created_at')
    .eq('user_id', userId)
    .gte('created_at', startOfToday())
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) {
    return { checkin: null as CheckinRecord | null, error: error.message };
  }

  return {
    checkin: data ? { humor: data.humor, notaOpcional: data.nota_opcional, createdAt: data.created_at } : null,
    error: null,
  };
}

export async function saveCheckin(userId: string, humor: number, notaOpcional: string) {
  const { error } = await supabase.from('checkins').insert({
    user_id: userId,
    humor,
    nota_opcional: notaOpcional.trim() ? notaOpcional.trim() : null,
  });

  return { error: error?.message ?? null };
}

export async function getCheckinHistory(userId: string, days = 7) {
  const since = new Date();
  since.setDate(since.getDate() - (days - 1));
  since.setHours(0, 0, 0, 0);

  const { data, error } = await supabase
    .from('checkins')
    .select('humor, nota_opcional, created_at')
    .eq('user_id', userId)
    .gte('created_at', since.toISOString())
    .order('created_at', { ascending: true });

  if (error) {
    return { history: [] as CheckinRecord[], error: error.message };
  }

  return {
    history: data.map((row) => ({ humor: row.humor, notaOpcional: row.nota_opcional, createdAt: row.created_at })),
    error: null,
  };
}
