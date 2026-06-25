import { supabase } from './supabase';

export type ProfilePreferences = {
  preferredName: string;
  checkinTime: string;
};

export async function saveProfilePreferences(userId: string, prefs: ProfilePreferences) {
  const { error } = await supabase.from('profiles').upsert({
    id: userId,
    preferred_name: prefs.preferredName,
    checkin_time: prefs.checkinTime,
    updated_at: new Date().toISOString(),
  });

  return { error: error?.message ?? null };
}
