
import Constants from 'expo-constants';

const NEWS_API_KEY = Constants.expoConfig?.extra?.NEWS_API_KEY;
const OPENAI_API_KEY = Constants.expoConfig?.extra?.OPENAI_API_KEY;

export const fetchNews = async () => {
  try {
    const response = await fetch(`https://newsapi.org/v2/top-headlines?country=us&pageSize=20&apiKey=${NEWS_API_KEY}`);
    const data = await response.json();
    return data.articles || [];
  } catch (error) {
    console.error('Error fetching news:', error);
    return [];
  }
};

export const generateCards = async (headline, description) => {
  console.log('Generating cards for:', headline);
  
  try {
    const prompt = `Create 6 detailed cards for this news story. Each answer should be 2-3 sentences with specific details and context.

Title: ${headline}
Description: ${description || headline}

Provide comprehensive answers in JSON format:

{
  "what": "Detailed explanation of what exactly happened, including key facts and specifics (2-3 sentences)",
  "why": "Clear explanation of the reasons, motivations, and causes behind this event (2-3 sentences)", 
  "when": "Specific timing information including dates, timeframes, and relevant context (2-3 sentences)",
  "where": "Detailed location information and geographical context (2-3 sentences)",
  "who": "Comprehensive information about all key people, organizations, and stakeholders involved (2-3 sentences)",
  "how": "Detailed process, method, or sequence of events explaining how this happened (2-3 sentences)"
}

Make each answer informative, engaging, and easy to understand.`;

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: prompt }],
        max_tokens: 1200,
        temperature: 0.3,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('OpenAI API Error:', errorData);
      throw new Error(`OpenAI API failed: ${response.status}`);
    }

    const data = await response.json();
    console.log('OpenAI Response:', data);
    
    const content = data.choices[0].message.content.trim();
    console.log('AI Generated Content:', content);
    
    const parsedContent = JSON.parse(content);
    console.log('Parsed Cards:', parsedContent);
    
    return parsedContent;
    
  } catch (error) {
    console.error('Error generating cards:', error);
    throw error; // Let the error bubble up instead of using fallback
  }
};
