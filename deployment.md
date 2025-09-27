# FactFlow Deployment & Cost Optimization

## Free Tier Limits & Costs

### Supabase (Free Tier)
- 500MB database storage
- 1GB file storage
- 2GB bandwidth/month
- 50,000 monthly active users
- **Cost**: $0/month

### OpenAI API
- GPT-3.5-turbo: $0.002/1K tokens
- Estimated: ~100 tokens per story = $0.0002 per story
- 1000 stories/day = $0.20/day = $6/month
- **Optimization**: Use Hugging Face for 80% of requests

### NewsAPI (Free Tier)
- 1000 requests/day
- **Cost**: $0/month

### Expo/React Native
- Development: Free
- App Store deployment: $99/year (iOS) + $25 one-time (Android)

## Cost Optimization Strategies

### 1. AI Processing
```javascript
// Batch process during off-peak hours
const batchProcessNews = async () => {
  const articles = await fetchNews();
  const processed = [];
  
  for (let i = 0; i < articles.length; i += 5) {
    const batch = articles.slice(i, i + 5);
    const results = await Promise.all(
      batch.map(article => generate5W1HCards(article.title, article.description))
    );
    processed.push(...results);
    
    // Rate limiting
    await new Promise(resolve => setTimeout(resolve, 1000));
  }
  
  return processed;
};
```

### 2. Caching Strategy
```javascript
// Cache processed stories for 24 hours
const getCachedStories = async (category) => {
  const { data } = await supabase
    .from('stories')
    .select('*')
    .eq('category', category)
    .gte('created_at', new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString());
    
  return data;
};
```

### 3. Progressive Loading
```javascript
// Load stories on-demand
const loadMoreStories = async (offset = 0) => {
  const { data } = await supabase
    .from('stories')
    .select('*')
    .range(offset, offset + 9)
    .order('created_at', { ascending: false });
    
  return data;
};
```

## Deployment Steps

### 1. Expo Build
```bash
# Install EAS CLI
npm install -g @expo/eas-cli

# Configure build
eas build:configure

# Build for both platforms
eas build --platform all
```

### 2. Environment Setup
```bash
# Production environment variables
SUPABASE_URL=your_production_url
SUPABASE_ANON_KEY=your_production_key
OPENAI_API_KEY=your_openai_key
NEWS_API_KEY=your_newsapi_key
```

### 3. Database Migration
```sql
-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE stories ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_interactions ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can view own data" ON users FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Anyone can view stories" ON stories FOR SELECT TO authenticated;
CREATE POLICY "Users can manage own interactions" ON user_interactions FOR ALL USING (auth.uid() = user_id);
```

## Monitoring & Analytics

### 1. Usage Tracking
```javascript
// Track API usage
const trackAPIUsage = async (endpoint, tokens) => {
  await supabase
    .from('api_usage')
    .insert({
      endpoint,
      tokens_used: tokens,
      timestamp: new Date().toISOString()
    });
};
```

### 2. Performance Monitoring
```javascript
// Monitor app performance
import * as Sentry from '@sentry/react-native';

Sentry.init({
  dsn: 'YOUR_SENTRY_DSN',
});
```

## Scaling Strategy

### Phase 1: MVP (0-1K users)
- Free tiers only
- Manual content curation
- Basic social features

### Phase 2: Growth (1K-10K users)
- Upgrade Supabase to Pro ($25/month)
- Implement caching layer
- Add push notifications

### Phase 3: Scale (10K+ users)
- Consider AWS/GCP for AI processing
- Implement CDN for media
- Add premium features
