require('dotenv').config();

// Test Supabase
async function testSupabase() {
  try {
    const response = await fetch(`${process.env.SUPABASE_URL}/rest/v1/`, {
      headers: {
        'apikey': process.env.SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${process.env.SUPABASE_ANON_KEY}`
      }
    });
    console.log('✅ Supabase:', response.status === 200 ? 'Connected' : 'Failed');
  } catch (error) {
    console.log('❌ Supabase:', error.message);
  }
}

// Test NewsAPI
async function testNewsAPI() {
  try {
    const response = await fetch(`https://newsapi.org/v2/top-headlines?country=us&pageSize=1&apiKey=${process.env.NEWS_API_KEY}`);
    const data = await response.json();
    console.log('✅ NewsAPI:', data.status === 'ok' ? 'Connected' : 'Failed');
  } catch (error) {
    console.log('❌ NewsAPI:', error.message);
  }
}

// Test OpenAI
async function testOpenAI() {
  try {
    const response = await fetch('https://api.openai.com/v1/models', {
      headers: {
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`
      }
    });
    console.log('✅ OpenAI:', response.status === 200 ? 'Connected' : 'Failed');
  } catch (error) {
    console.log('❌ OpenAI:', error.message);
  }
}

async function testAll() {
  console.log('Testing API connections...\n');
  await testSupabase();
  await testNewsAPI();
  await testOpenAI();
  console.log('\nAPI test complete!');
}

testAll();
