import { supabase } from '../lib/supabase';

// Save story and cards to database
export const saveStoryToDatabase = async (story, cards) => {
  try {
    // Insert story
    const { data: storyData, error: storyError } = await supabase
      .from('stories')
      .insert({
        title: story.title,
        description: story.description,
        url: story.url,
        source: story.source?.name || 'Unknown',
        published_at: story.publishedAt
      })
      .select()
      .single();

    if (storyError) throw storyError;

    // Insert cards
    const cardTypes = ['what', 'why', 'when', 'where', 'who', 'how'];
    const cardInserts = cardTypes.map(type => ({
      story_id: storyData.id,
      question_type: type,
      content: cards[type]
    }));

    const { error: cardsError } = await supabase
      .from('cards')
      .insert(cardInserts);

    if (cardsError) throw cardsError;

    return storyData.id;
  } catch (error) {
    console.error('Error saving story:', error);
    return null;
  }
};

// Get reactions for a card
export const getCardReactions = async (cardId) => {
  try {
    const { data, error } = await supabase
      .from('reactions')
      .select('reaction_type, user_id, profiles(name)')
      .eq('card_id', cardId);

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching reactions:', error);
    return [];
  }
};

// Add reaction to card
export const addReaction = async (cardId, reactionType) => {
  try {
    const { data, error } = await supabase
      .from('reactions')
      .upsert({
        card_id: cardId,
        user_id: (await supabase.auth.getUser()).data.user.id,
        reaction_type: reactionType
      });

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error adding reaction:', error);
    return null;
  }
};

// Remove reaction
export const removeReaction = async (cardId) => {
  try {
    const { error } = await supabase
      .from('reactions')
      .delete()
      .eq('card_id', cardId)
      .eq('user_id', (await supabase.auth.getUser()).data.user.id);

    if (error) throw error;
    return true;
  } catch (error) {
    console.error('Error removing reaction:', error);
    return false;
  }
};

// Get comments for a card
export const getCardComments = async (cardId) => {
  try {
    const { data, error } = await supabase
      .from('comments')
      .select('id, content, created_at, profiles(name)')
      .eq('card_id', cardId)
      .order('created_at', { ascending: true });

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching comments:', error);
    return [];
  }
};

// Add comment to card
export const addComment = async (cardId, content) => {
  try {
    const { data, error } = await supabase
      .from('comments')
      .insert({
        card_id: cardId,
        user_id: (await supabase.auth.getUser()).data.user.id,
        content: content
      })
      .select('id, content, created_at, profiles(name)')
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error adding comment:', error);
    return null;
  }
};

// Share card content
export const shareCard = async (card, questionType, platform) => {
  const shareText = `${questionType.toUpperCase()}: ${card}`;
  const shareUrl = window.location.href;
  
  const shareUrls = {
    twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&quote=${encodeURIComponent(shareText)}`,
    whatsapp: `https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`,
    instagram: shareUrl // Instagram doesn't support direct sharing, just copy URL
  };

  if (platform === 'instagram') {
    navigator.clipboard.writeText(shareUrl);
    alert('Link copied! Paste it in your Instagram story or post.');
  } else {
    window.open(shareUrls[platform], '_blank', 'width=600,height=400');
  }
};
