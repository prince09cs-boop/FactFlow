import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, Text } from 'react-native';
import SwipeableCard from '../components/SwipeableCard';
import { getPersonalizedFeed } from '../services/newsService';
import { supabase } from '../services/supabase';

const FeedScreen = ({ userId }) => {
  const [stories, setStories] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    loadFeed();
  }, []);

  const loadFeed = async () => {
    const feed = await getPersonalizedFeed(userId);
    setStories(feed);
  };

  const handleCardSwipe = () => {
    if (currentIndex < stories.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handleLike = async (storyId) => {
    await supabase
      .from('user_interactions')
      .insert({
        user_id: userId,
        story_id: storyId,
        action: 'like'
      });
  };

  const handleBookmark = async (storyId) => {
    await supabase
      .from('user_interactions')
      .insert({
        user_id: userId,
        story_id: storyId,
        action: 'bookmark'
      });
  };

  if (stories.length === 0) {
    return (
      <View style={styles.loading}>
        <Text>Loading stories...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <SwipeableCard 
        story={stories[currentIndex]} 
        onSwipe={handleCardSwipe}
      />
      
      <View style={styles.actions}>
        <TouchableOpacity 
          style={[styles.actionButton, styles.likeButton]}
          onPress={() => handleLike(stories[currentIndex].id)}
        >
          <Text style={styles.actionText}>❤️</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.actionButton, styles.bookmarkButton]}
          onPress={() => handleBookmark(stories[currentIndex].id)}
        >
          <Text style={styles.actionText}>🔖</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actions: {
    flexDirection: 'row',
    marginTop: 30,
    gap: 20,
  },
  actionButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  likeButton: {
    backgroundColor: '#FF6B6B',
  },
  bookmarkButton: {
    backgroundColor: '#4ECDC4',
  },
  actionText: {
    fontSize: 24,
  },
});

export default FeedScreen;
