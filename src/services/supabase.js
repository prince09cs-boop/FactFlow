import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Auth helpers
export const signUp = async (email, password, username) => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  });
  
  if (!error && data.user) {
    await supabase
      .from('users')
      .insert({
        id: data.user.id,
        email,
        username,
        interests: [],
      });
  }
  
  return { data, error };
};

export const signIn = async (email, password) => {
  return await supabase.auth.signInWithPassword({
    email,
    password,
  });
};

export const signOut = async () => {
  return await supabase.auth.signOut();
};

// Social features
export const followUser = async (followerId, followingId) => {
  return await supabase
    .from('follows')
    .insert({
      follower_id: followerId,
      following_id: followingId,
    });
};

export const getUserFeed = async (userId) => {
  const { data } = await supabase
    .from('stories')
    .select(`
      *,
      user_interactions!inner(action)
    `)
    .eq('user_interactions.user_id', userId)
    .order('created_at', { ascending: false });
    
  return data;
};
