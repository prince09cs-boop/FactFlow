# FactFlow - Product Requirements Document

## Product Overview
**Product Name:** FactFlow  
**Tagline:** AI-Powered News Cards  
**Platform:** iOS & Android Mobile App  
**Target Users:** News consumers aged 18-65 seeking quick, digestible news understanding  

## Problem Statement
Users struggle to quickly understand complex news stories and trending topics. Traditional news apps present overwhelming text blocks, making it difficult to grasp the essential facts efficiently.

## Solution
FactFlow transforms news headlines into swipeable 5W1H cards (What, Why, When, Where, Who, How), enabling users to understand complete stories through six concise, AI-generated cards per story.

---

## Core Features

### 1. AI-Powered News Processing
**Functionality:**
- Aggregate news from NewsAPI and RSS feeds
- Process headlines through OpenAI GPT-4 for 5W1H analysis
- Generate 6 cards per story answering: What, Why, When, Where, Who, How
- Fallback to Hugging Face models for cost optimization

**User Stories:**
- As a user, I want news stories broken down into digestible facts
- As a user, I want AI to extract key information automatically
- As a user, I want consistent formatting across all news sources

### 2. Swipeable Card Interface
**Functionality:**
- Tinder-style card swiping with smooth animations
- Each card displays one W question with concise answer
- Swipe right to next card, left to previous
- Tap to expand for more details
- Bookmark stories for later reading
- Fast navigation between different stories

**User Stories:**
- As a user, I want to swipe through news facts quickly
- As a user, I want smooth, intuitive navigation
- As a user, I want to save interesting stories

### 3. Social Features
**Functionality:**
- **Friend System:** Follow/unfollow other users
- **Reactions:** Like, love, angry, sad, wow on individual cards
- **Comments:** Thread-based discussions on cards
- **External Sharing:** Share cards to Instagram, Facebook, Twitter, WhatsApp
- **Privacy Controls:** Public/private profiles, content visibility settings

**User Stories:**
- As a user, I want to connect with friends who share similar interests
- As a user, I want to react to news stories emotionally
- As a user, I want to discuss news with my network
- As a user, I want to share interesting facts on social media

### 4. User Authentication & Personalization
**Functionality:**
- One-time Google OAuth registration
- Onboarding interest selection (politics, tech, sports, etc.)
- Personalized news feed based on user interests
- AI-driven story recommendations
- Reading history and engagement tracking

**User Stories:**
- As a user, I want quick, secure login with my Google account
- As a user, I want news tailored to my interests
- As a user, I want the app to learn my preferences over time

### 5. Multi-language Support
**Functionality:**
- Automatic language detection for news sources
- Translation of cards into user's preferred language
- UI localization for global markets
- Support for RTL languages

**User Stories:**
- As a global user, I want news in my native language
- As a user, I want to access international news sources
- As a user, I want the interface in my preferred language

### 6. Push Notifications
**Functionality:**
- Breaking news alerts for followed topics
- Friend activity notifications (new followers, reactions)
- Personalized story recommendations
- Social interaction alerts (comments, mentions)
- Customizable notification preferences

**User Stories:**
- As a user, I want to be notified of important breaking news
- As a user, I want to know when friends interact with my content
- As a user, I want control over notification frequency

---

## Technical Requirements

### Architecture
- **Frontend:** React Native with Expo
- **Backend:** Supabase (PostgreSQL, Auth, Storage)
- **AI Processing:** OpenAI GPT-4 API + Hugging Face fallback
- **News Sources:** NewsAPI + RSS feed aggregation
- **Push Notifications:** Expo Push Notifications
- **Social Sharing:** Native platform APIs

### Database Schema
```
Users
- id, email, name, avatar_url, interests[], privacy_settings, created_at

Stories
- id, headline, source, url, category, published_at, processed_at

Cards
- id, story_id, question_type (what/why/when/where/who/how), content, created_at

Social_Connections
- id, follower_id, following_id, created_at

Reactions
- id, user_id, card_id, reaction_type, created_at

Comments
- id, user_id, card_id, content, parent_id, created_at

Shares
- id, user_id, card_id, platform, shared_at
```

### Performance Requirements
- Card swipe response time: <100ms
- News processing: <30 seconds per story
- App launch time: <3 seconds
- Offline reading for bookmarked content

### Security Requirements
- OAuth 2.0 authentication
- API key encryption
- User data privacy compliance (GDPR, CCPA)
- Content moderation for comments

---

## User Experience Requirements

### Design Principles
- **Minimalist:** Clean, flat design with intuitive navigation
- **Fast:** Optimized for quick consumption and interaction
- **Accessible:** Support for screen readers and accessibility features
- **Consistent:** Uniform design language across all screens

### Key User Flows
1. **Onboarding:** Google login → Interest selection → Tutorial
2. **Daily Usage:** Open app → Swipe through personalized cards → React/Comment → Share
3. **Social:** Discover friends → Follow → View their activity → Engage
4. **Discovery:** Browse trending topics → Bookmark interesting stories → Read later

### Success Metrics
- **Engagement:** Daily active users, session duration, cards per session
- **Social:** Friend connections, reactions per card, shares per day
- **Retention:** 7-day, 30-day user retention rates
- **Content:** Stories processed per day, user satisfaction ratings

---

## Development Phases

### Phase 1: Core MVP (Week 1-2)
- Google OAuth authentication
- Basic news aggregation
- AI-powered 5W1H card generation
- Swipeable card interface

### Phase 2: Social Features (Week 3-4)
- Friend system and user profiles
- Reactions and comments
- External social sharing
- Push notifications

### Phase 3: Personalization (Week 5-6)
- Interest-based recommendations
- Multi-language support
- Advanced privacy controls
- Performance optimization

### Phase 4: Polish & Launch (Week 7-8)
- UI/UX refinements
- Comprehensive testing
- App store submission
- Marketing materials

---

## Constraints & Assumptions

### Technical Constraints
- Free/low-cost infrastructure (Supabase free tier)
- API rate limits (NewsAPI: 500 requests/day, OpenAI: pay-per-use)
- Mobile-first design (no web version initially)

### Business Assumptions
- Users prefer bite-sized news consumption
- Social features drive engagement and retention
- AI-generated summaries maintain accuracy
- Freemium model with premium features for monetization

### Risk Mitigation
- Multiple news sources to avoid single point of failure
- Hugging Face fallback for AI processing
- Content moderation to prevent misinformation
- Privacy-first approach to build user trust
