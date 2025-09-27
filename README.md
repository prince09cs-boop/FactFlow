# FactFlow - AI-Powered News App MVP

## Overview
A mobile app that transforms news headlines into digestible 5W1H swipeable cards, enabling users to quickly understand stories through What, Why, When, Where, Who, and How perspectives.

## 🚀 Current Features

### ✅ Completed (MVP Ready)
- **Google OAuth Authentication** - Secure login with Google accounts
- **AI-Powered News Processing** - OpenAI GPT-3.5 converts headlines into 5W1H format
- **Swipeable Card Interface** - Color-coded cards for each W question
- **Social Features** - Reactions (👍❤️😮😢😠), comments, and external sharing
- **Friends System** - Discover users, follow/unfollow, view followers/following
- **News Aggregation** - Real-time news from NewsAPI with 20 articles per load
- **Multi-Platform Sharing** - Twitter, Facebook, WhatsApp, Instagram integration
- **Responsive Design** - Works on web, iOS, and Android

### 🎯 Key Functionality
- **5W1H Cards**: Each news story broken into 6 cards (What, Why, When, Where, Who, How)
- **Smart Navigation**: Previous/Next cards, Previous/Next stories, Load Fresh News
- **Social Interactions**: React to cards, comment, share to social platforms
- **User Discovery**: Find and follow other users interested in similar news

## 🛠 Tech Stack

### Frontend
- **React Native** with Expo (~50.0.0)
- **React** 18.2.0
- **React Native Web** for cross-platform support

### Backend & Services
- **Supabase** - Authentication and database (ready for future use)
- **OpenAI API** - GPT-3.5 for AI summarization
- **NewsAPI** - News aggregation (500 requests/day free tier)

### Current Data Storage
- **Local/Session Storage** - Social features work in-memory
- **Mock Data** - Friends system uses demo data
- **Real APIs** - News and AI processing use live services

## 📱 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo CLI: `npm install -g @expo/cli`

### Environment Variables
Create a `.env` file in the root directory:
```env
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_supabase_anon_key
NEWS_API_KEY=your_newsapi_key
OPENAI_API_KEY=your_openai_api_key
```

### Installation
```bash
# Clone the repository
git clone <your-repo-url>
cd factflow

# Install dependencies
npm install

# Start the development server
npx expo start
```

### Testing Options
- **Web**: Press `w` to open in browser
- **iOS**: Press `i` for iOS simulator
- **Android**: Press `a` for Android emulator
- **Mobile**: Scan QR code with Expo Go app

## 🔧 API Setup

### 1. Supabase (Authentication)
1. Create account at [supabase.com](https://supabase.com)
2. Create new project
3. Get URL and anon key from Project Settings → API
4. Enable Google OAuth in Authentication → Providers

### 2. Google OAuth
1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create OAuth 2.0 Client ID
3. Add redirect URIs:
   - `https://your-project.supabase.co/auth/v1/callback`
   - `http://localhost:19006/auth/callback`

### 3. NewsAPI
1. Sign up at [newsapi.org](https://newsapi.org)
2. Get free API key (500 requests/day)

### 4. OpenAI
1. Create account at [platform.openai.com](https://platform.openai.com)
2. Generate API key
3. Add credits for usage

## 📁 Project Structure

```
factflow/
├── components/
│   ├── NewsCard.js          # 5W1H card component with social features
│   └── Friends.js           # Friends system UI
├── services/
│   ├── newsService.js       # News API and OpenAI integration
│   ├── socialService.js     # Social features (reactions, comments)
│   └── profileService.js    # User profile management
├── lib/
│   └── supabase.js         # Supabase client configuration
├── database/
│   └── schema.sql          # Database schema for future use
├── App.js                  # Main application component
├── package.json            # Dependencies and scripts
└── README.md              # This file
```

## 🎨 Features in Detail

### News Cards
- **Color-coded questions**: Each W has a unique color
- **AI-generated content**: 2-3 sentence summaries for each question
- **Scrollable content**: Cards adapt to content length
- **Clickable headlines**: Direct links to full articles

### Social Features
- **Reactions**: 5 emoji reactions with real-time counts
- **Comments**: Expandable comment system
- **Sharing**: Direct integration with major social platforms
- **Local persistence**: Data persists during app session

### Friends System
- **User discovery**: Search and browse other users
- **Follow system**: Follow/unfollow functionality
- **Profile management**: User avatars and names
- **Tab navigation**: Discover, Following, Followers

## 🚧 Future Enhancements

### Phase 1: Database Integration
- [ ] Enable Supabase database for persistent social features
- [ ] Real user profiles and friend connections
- [ ] Comment and reaction persistence

### Phase 2: Advanced Features
- [ ] Push notifications for breaking news
- [ ] Multi-language support and translation
- [ ] Personalized news recommendations
- [ ] Offline reading capabilities

### Phase 3: Polish & Scale
- [ ] Advanced UI animations
- [ ] Performance optimizations
- [ ] App store deployment
- [ ] Analytics and user insights

## 🐛 Known Issues
- Database connectivity disabled for stability
- Social features use session storage
- Friends system uses mock data

## 📄 License
MIT License - See LICENSE file for details

## 🤝 Contributing
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📞 Support
For issues and questions, please create a GitHub issue or contact the development team.

---

**FactFlow MVP** - Transforming how people consume news, one card at a time! 🗞️✨
