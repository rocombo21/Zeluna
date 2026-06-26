import { supabase } from './supabase';

function todayDate(): string {
  return new Date().toISOString().slice(0, 10);
}

export async function getTodayMicrotaskCompletion(userId: string) {
  const { data, error } = await supabase
    .from('microtask_completions')
    .select('id')
    .eq('user_id', userId)
    .eq('task_date', todayDate())
    .maybeSingle();

  return { completed: Boolean(data), error: error?.message ?? null };
}

export async function setTodayMicrotaskCompletion(userId: string, completed: boolean) {
  if (completed) {
    const { error } = await supabase
      .from('microtask_completions')
      .upsert({ user_id: userId, task_date: todayDate() }, { onConflict: 'user_id,task_date' });
    return { error: error?.message ?? null };
  }

  const { error } = await supabase
    .from('microtask_completions')
    .delete()
    .eq('user_id', userId)
    .eq('task_date', todayDate());

  return { error: error?.message ?? null };
}
