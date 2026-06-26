import { useEffect, useState } from 'react';
import { supabase } from '../lib';
import { useAuth } from './useAuth';

type Profile = {
  preferredName: string | null;
  checkinTime: string | null;
};

export function useProfile() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setProfile(null);
      setLoading(false);
      return;
    }

    let isActive = true;
    setLoading(true);

    supabase
      .from('profiles')
      .select('preferred_name, checkin_time')
      .eq('id', user.id)
      .single()
      .then(({ data }) => {
        if (!isActive) return;
        setProfile({
          preferredName: data?.preferred_name ?? null,
          checkinTime: data?.checkin_time ?? null,
        });
        setLoading(false);
      });

    return () => {
      isActive = false;
    };
  }, [user]);

  return { profile, loading };
}
