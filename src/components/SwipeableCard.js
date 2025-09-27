import React, { useState } from 'react';
import { View, Text, StyleSheet, Dimensions, PanGestureHandler } from 'react-native';
import Animated, { useSharedValue, useAnimatedGestureHandler, useAnimatedStyle, runOnJS } from 'react-native-reanimated';

const { width } = Dimensions.get('window');

const SwipeableCard = ({ story, onSwipe }) => {
  const [currentCard, setCurrentCard] = useState(0);
  const translateX = useSharedValue(0);
  
  const cards = [
    { type: 'what', content: story.what_card, color: '#FF6B6B' },
    { type: 'why', content: story.why_card, color: '#4ECDC4' },
    { type: 'when', content: story.when_card, color: '#45B7D1' },
    { type: 'where', content: story.where_card, color: '#96CEB4' },
    { type: 'who', content: story.who_card, color: '#FFEAA7' },
    { type: 'how', content: story.how_card, color: '#DDA0DD' },
  ];

  const gestureHandler = useAnimatedGestureHandler({
    onStart: (_, context) => {
      context.startX = translateX.value;
    },
    onActive: (event, context) => {
      translateX.value = context.startX + event.translationX;
    },
    onEnd: (event) => {
      if (Math.abs(event.translationX) > width * 0.3) {
        const direction = event.translationX > 0 ? 1 : -1;
        runOnJS(handleSwipe)(direction);
      }
      translateX.value = 0;
    },
  });

  const handleSwipe = (direction) => {
    if (direction > 0 && currentCard < cards.length - 1) {
      setCurrentCard(currentCard + 1);
    } else if (direction < 0 && currentCard > 0) {
      setCurrentCard(currentCard - 1);
    } else if (currentCard === cards.length - 1 && direction > 0) {
      onSwipe?.();
    }
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  return (
    <PanGestureHandler onGestureEvent={gestureHandler}>
      <Animated.View style={[styles.card, { backgroundColor: cards[currentCard].color }, animatedStyle]}>
        <Text style={styles.cardType}>{cards[currentCard].type.toUpperCase()}</Text>
        <Text style={styles.cardContent}>{cards[currentCard].content}</Text>
        <View style={styles.indicator}>
          <Text style={styles.indicatorText}>{currentCard + 1} / {cards.length}</Text>
        </View>
      </Animated.View>
    </PanGestureHandler>
  );
};

const styles = StyleSheet.create({
  card: {
    width: width * 0.9,
    height: 400,
    borderRadius: 20,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  cardType: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
  },
  cardContent: {
    fontSize: 18,
    color: '#fff',
    textAlign: 'center',
    lineHeight: 24,
  },
  indicator: {
    position: 'absolute',
    bottom: 20,
    right: 20,
  },
  indicatorText: {
    color: '#fff',
    fontSize: 14,
  },
});

export default SwipeableCard;
