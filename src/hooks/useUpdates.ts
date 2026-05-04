import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

export interface Update {
  id: string;
  title: string;
  content: string;
  image_url?: string;
  created_at: string;
  published: boolean;
  author_id?: string;
}

export const useUpdates = () => {
  const [updates, setUpdates] = useState<Update[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const fetchUpdates = async () => {
      // Skip fetching if using placeholder credentials
      if (import.meta.env.VITE_SUPABASE_URL === undefined || import.meta.env.VITE_SUPABASE_URL === '') {
        if (isMounted) {
          setLoading(false);
          setError('Supabase is not configured');
        }
        return;
      }

      try {
        setLoading(true);
        const { data, error } = await supabase
          .from('updates')
          .select('*')
          .eq('published', true)
          .order('created_at', { ascending: false });

        if (error) throw error;
        
        if (isMounted) {
          setUpdates(data || []);
          setError(null);
        }
      } catch (err: any) {
        console.error('Error fetching updates:', err);
        if (isMounted) {
          setError(err.message);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchUpdates();

    return () => {
      isMounted = false;
    };
  }, []);

  return { updates, loading, error };
};