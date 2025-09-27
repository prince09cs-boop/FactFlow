import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { supabase } from './lib/supabase';
import { fetchNews, generateCards } from './services/newsService';
import NewsCard from './components/NewsCard';
import Friends from './components/Friends';

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [newsLoading, setNewsLoading] = useState(false);
  const [currentStory, setCurrentStory] = useState(null);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [cards, setCards] = useState([]);
  const [allStories, setAllStories] = useState([]);
  const [currentStoryIndex, setCurrentStoryIndex] = useState(0);
  const [showFriends, setShowFriends] = useState(false);

  const cardTypes = ['what', 'why', 'when', 'where', 'who', 'how'];

  useEffect(() => {
    console.log('App starting...');
    
    supabase.auth.getSession().then(({ data: { session } }) => {
      console.log('Session:', session?.user?.email || 'No user');
      setUser(session?.user ?? null);
      setLoading(false);
    }).catch(error => {
      console.error('Auth error:', error);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      console.log('Auth state changed:', session?.user?.email || 'No user');
      setUser(session?.user ?? null);
    });

    return () => subscription?.unsubscribe();
  }, []);

  const signInWithGoogle = async () => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
      });
      if (error) console.log('Error:', error.message);
    } catch (error) {
      console.error('Sign in error:', error);
    }
  };

  const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) console.log('Error:', error.message);
  };

  const loadNews = async () => {
    setNewsLoading(true);
    try {
      console.log('Loading news...');
      const articles = await fetchNews();
      console.log('Got articles:', articles.length);
      
      if (articles.length > 0) {
        setAllStories(articles);
        await loadStory(0, articles);
      }
    } catch (error) {
      console.error('News error:', error);
      Alert.alert('Error', 'Failed to load news');
    }
    setNewsLoading(false);
  };

  const loadStory = async (storyIndex, stories = allStories) => {
    try {
      const article = stories[storyIndex];
      console.log('Processing:', article.title);
      
      const generatedCards = await generateCards(article.title, article.description);
      console.log('Generated cards:', Object.keys(generatedCards));
      
      setCurrentStory(article);
      setCards(generatedCards);
      setCurrentCardIndex(0);
      setCurrentStoryIndex(storyIndex);
    } catch (error) {
      console.error('Story error:', error);
    }
  };

  const nextStory = () => {
    if (currentStoryIndex < allStories.length - 1) {
      loadStory(currentStoryIndex + 1);
    }
  };

  const prevStory = () => {
    if (currentStoryIndex > 0) {
      loadStory(currentStoryIndex - 1);
    }
  };

  const nextCard = () => {
    if (currentCardIndex < cardTypes.length - 1) {
      setCurrentCardIndex(currentCardIndex + 1);
    }
  };

  const prevCard = () => {
    if (currentCardIndex > 0) {
      setCurrentCardIndex(currentCardIndex - 1);
    }
  };

  console.log('Rendering app, loading:', loading, 'user:', !!user);

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#4285f4" />
        <Text>Loading...</Text>
      </View>
    );
  }

  if (!user) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>FactFlow</Text>
        <Text style={styles.subtitle}>AI-Powered News Cards</Text>
        <TouchableOpacity style={styles.button} onPress={signInWithGoogle}>
          <Text style={styles.buttonText}>Sign in with Google</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.welcome}>Welcome, {user.user_metadata?.name}!</Text>
        <View style={styles.headerButtons}>
          <TouchableOpacity style={styles.friendsButton} onPress={() => setShowFriends(true)}>
            <Text style={styles.friendsButtonText}>👥 Friends</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.signOutButton} onPress={signOut}>
            <Text style={styles.signOutText}>Sign Out</Text>
          </TouchableOpacity>
        </View>
      </View>

      {!currentStory ? (
        <View style={styles.newsContainer}>
          <Text style={styles.newsTitle}>Ready for Today's News?</Text>
          <TouchableOpacity 
            style={[styles.button, newsLoading && styles.buttonDisabled]} 
            onPress={loadNews}
            disabled={newsLoading}
          >
            {newsLoading ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text style={styles.buttonText}>Load News</Text>
            )}
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.cardContainer}>
          <TouchableOpacity 
            onPress={() => window.open(currentStory.url, '_blank')}
            style={styles.headlineContainer}
          >
            <Text style={styles.storyTitle}>{currentStory.title}</Text>
            <Text style={styles.readMore}>Tap to read full article →</Text>
          </TouchableOpacity>
          
          <NewsCard 
            card={cards[cardTypes[currentCardIndex]]} 
            questionType={cardTypes[currentCardIndex]}
          />
          
          <View style={styles.controlsContainer}>
            <View style={styles.navigation}>
              <TouchableOpacity 
                style={[styles.navButton, currentCardIndex === 0 && styles.navButtonDisabled]}
                onPress={prevCard}
                disabled={currentCardIndex === 0}
              >
                <Text style={styles.navButtonText}>← Previous</Text>
              </TouchableOpacity>
              
              <Text style={styles.cardCounter}>
                {currentCardIndex + 1} / {cardTypes.length}
              </Text>
              
              <TouchableOpacity 
                style={[styles.navButton, currentCardIndex === cardTypes.length - 1 && styles.navButtonDisabled]}
                onPress={nextCard}
                disabled={currentCardIndex === cardTypes.length - 1}
              >
                <Text style={styles.navButtonText}>Next →</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.storyNavigation}>
              <TouchableOpacity 
                style={[styles.storyNavButton, currentStoryIndex === 0 && styles.navButtonDisabled]}
                onPress={prevStory}
                disabled={currentStoryIndex === 0}
              >
                <Text style={styles.navButtonText}>← Prev Story</Text>
              </TouchableOpacity>
              
              <Text style={styles.storyCounter}>
                Story {currentStoryIndex + 1} / {allStories.length}
              </Text>
              
              <TouchableOpacity 
                style={[styles.storyNavButton, currentStoryIndex === allStories.length - 1 && styles.navButtonDisabled]}
                onPress={nextStory}
                disabled={currentStoryIndex === allStories.length - 1}
              >
                <Text style={styles.navButtonText}>Next Story →</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.loadMoreContainer}>
              <TouchableOpacity style={styles.newStoryButton} onPress={loadNews}>
                <Text style={styles.buttonText}>🔄 Load Fresh News</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}

      {showFriends && (
        <Friends 
          currentUser={user} 
          onClose={() => setShowFriends(false)} 
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 20,
  },
  headerButtons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  friendsButton: {
    backgroundColor: '#4285f4',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 15,
    marginRight: 10,
  },
  friendsButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 40,
    textAlign: 'center',
  },
  welcome: {
    fontSize: 18,
    color: '#333',
    flex: 1,
  },
  signOutButton: {
    padding: 10,
  },
  signOutText: {
    color: '#666',
    fontSize: 14,
  },
  newsContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  newsTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 30,
    textAlign: 'center',
  },
  cardContainer: {
    flex: 1,
    alignItems: 'center',
  },
  cardWrapper: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  controlsContainer: {
    width: '100%',
    alignItems: 'center',
    paddingBottom: 20,
  },
  headlineContainer: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    width: '90%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 3,
  },
  storyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
    marginBottom: 5,
  },
  readMore: {
    fontSize: 12,
    color: '#4285f4',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  navigation: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '90%',
    marginTop: 20,
  },
  navButton: {
    backgroundColor: '#4285f4',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  navButtonDisabled: {
    backgroundColor: '#ccc',
  },
  navButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  cardCounter: {
    fontSize: 16,
    color: '#666',
    fontWeight: '600',
  },
  storyNavigation: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '90%',
    marginTop: 15,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  storyNavButton: {
    backgroundColor: '#28a745',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 15,
  },
  storyCounter: {
    fontSize: 14,
    color: '#666',
    fontWeight: '600',
  },
  button: {
    backgroundColor: '#4285f4',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
  },
  buttonDisabled: {
    backgroundColor: '#ccc',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  newStoryButton: {
    backgroundColor: '#FF6B6B',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  loadMoreContainer: {
    width: '100%',
    alignItems: 'center',
    marginTop: 25,
    paddingBottom: 20,
  },
});
