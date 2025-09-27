# FactFlow Setup Guide

## Quick Start

### 1. Initialize React Native Project
```bash
npx create-expo-app FactFlow --template
cd FactFlow
npm install
```

### 2. Install Dependencies
```bash
npm install @supabase/supabase-js
npm install react-native-gesture-handler react-native-reanimated
npm install @react-navigation/native @react-navigation/stack
npm install expo-notifications expo-constants
```

### 3. Supabase Setup
1. Create account at supabase.com
2. Create new project
3. Copy URL and anon key to .env

### 4. Environment Variables
Create `.env` file:
```
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_anon_key
OPENAI_API_KEY=your_openai_key
NEWS_API_KEY=your_newsapi_key
```

### 5. Database Schema
Run SQL in Supabase dashboard:
```sql
-- Users table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  username TEXT UNIQUE NOT NULL,
  interests TEXT[],
  created_at TIMESTAMP DEFAULT NOW()
);

-- Stories table
CREATE TABLE stories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  source_url TEXT,
  what_card TEXT,
  why_card TEXT,
  when_card TEXT,
  where_card TEXT,
  who_card TEXT,
  how_card TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- User interactions
CREATE TABLE user_interactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  story_id UUID REFERENCES stories(id),
  action TEXT, -- 'like', 'bookmark', 'share'
  created_at TIMESTAMP DEFAULT NOW()
);

-- Social follows
CREATE TABLE follows (
  follower_id UUID REFERENCES users(id),
  following_id UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW(),
  PRIMARY KEY (follower_id, following_id)
);
```
