import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export const generate5W1HCards = async (headline, content) => {
  const prompt = `
Transform this news story into 6 concise cards (max 50 words each):

Headline: ${headline}
Content: ${content}

Format as JSON:
{
  "what": "What happened?",
  "why": "Why did it happen?", 
  "when": "When did it happen?",
  "where": "Where did it happen?",
  "who": "Who was involved?",
  "how": "How did it happen?"
}
`;

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 500,
      temperature: 0.3,
    });

    return JSON.parse(response.choices[0].message.content);
  } catch (error) {
    console.error('AI processing failed:', error);
    return null;
  }
};

// Fallback using Hugging Face (free)
export const generateWithHuggingFace = async (text) => {
  const response = await fetch(
    "https://api-inference.huggingface.co/models/facebook/bart-large-cnn",
    {
      headers: { Authorization: "Bearer YOUR_HF_TOKEN" },
      method: "POST",
      body: JSON.stringify({ inputs: text }),
    }
  );
  
  return await response.json();
};
