import { supabase } from './supabase';
import { generate5W1HCards } from './aiService';

export const fetchNews = async (category = 'general') => {
  const response = await fetch(
    `https://newsapi.org/v2/top-headlines?category=${category}&apiKey=${process.env.NEWS_API_KEY}`
  );
  
  return await response.json();
};

export const processNewsToCards = async (articles) => {
  const processedStories = [];
  
  for (const article of articles.slice(0, 10)) { // Limit to 10 for cost
    const cards = await generate5W1HCards(article.title, article.description);
    
    if (cards) {
      const { data, error } = await supabase
        .from('stories')
        .insert({
          title: article.title,
          source_url: article.url,
          what_card: cards.what,
          why_card: cards.why,
          when_card: cards.when,
          where_card: cards.where,
          who_card: cards.who,
          how_card: cards.how,
        })
        .select();
        
      if (!error) processedStories.push(data[0]);
    }
  }
  
  return processedStories;
};

export const getPersonalizedFeed = async (userId, interests) => {
  const { data } = await supabase
    .from('stories')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(20);
    
  return data;
};
