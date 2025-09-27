import React, { useState } from 'react';
import { View, Text, StyleSheet, Dimensions, TouchableOpacity, TextInput, ScrollView } from 'react-native';

const { width, height } = Dimensions.get('window');

const NewsCard = ({ card, questionType }) => {
  const [reactions, setReactions] = useState({});
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [showComments, setShowComments] = useState(false);
  const [userReaction, setUserReaction] = useState(null);

  const reactionEmojis = {
    like: '👍',
    love: '❤️',
    wow: '😮',
    sad: '😢',
    angry: '😠'
  };

  const handleReaction = (reactionType) => {
    if (userReaction === reactionType) {
      setUserReaction(null);
      setReactions(prev => ({
        ...prev,
        [reactionType]: Math.max(0, (prev[reactionType] || 0) - 1)
      }));
    } else {
      if (userReaction) {
        setReactions(prev => ({
          ...prev,
          [userReaction]: Math.max(0, (prev[userReaction] || 0) - 1)
        }));
      }
      setUserReaction(reactionType);
      setReactions(prev => ({
        ...prev,
        [reactionType]: (prev[reactionType] || 0) + 1
      }));
    }
  };

  const handleComment = () => {
    if (newComment.trim()) {
      setComments(prev => [...prev, {
        id: Date.now(),
        content: newComment.trim(),
        author: 'You',
        created_at: new Date()
      }]);
      setNewComment('');
    }
  };

  const handleShare = (platform) => {
    const shareText = `${questionType.toUpperCase()}: ${card}`;
    const shareUrl = window.location.href;
    
    const shareUrls = {
      twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&quote=${encodeURIComponent(shareText)}`,
      whatsapp: `https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`,
      instagram: shareUrl
    };

    if (platform === 'instagram') {
      navigator.clipboard.writeText(shareUrl);
      alert('Link copied! Paste it in your Instagram story or post.');
    } else {
      window.open(shareUrls[platform], '_blank', 'width=600,height=400');
    }
  };

  const getQuestionColor = (type) => {
    const colors = {
      what: '#FF6B6B',
      why: '#4ECDC4', 
      when: '#45B7D1',
      where: '#96CEB4',
      who: '#FFEAA7',
      how: '#DDA0DD'
    };
    return colors[type] || '#333';
  };

  const getQuestionTitle = (type) => {
    const titles = {
      what: 'WHAT',
      why: 'WHY',
      when: 'WHEN', 
      where: 'WHERE',
      who: 'WHO',
      how: 'HOW'
    };
    return titles[type] || type.toUpperCase();
  };

  return (
    <View style={[styles.card, { borderTopColor: getQuestionColor(questionType) }]}>
      <View style={[styles.header, { backgroundColor: getQuestionColor(questionType) }]}>
        <Text style={styles.questionType}>{getQuestionTitle(questionType)}</Text>
      </View>
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.answer}>{card}</Text>
        
        {/* Reactions */}
        <View style={styles.reactionsContainer}>
          <Text style={styles.sectionTitle}>React:</Text>
          <View style={styles.reactionButtons}>
            {Object.keys(reactionEmojis).map(type => (
              <TouchableOpacity
                key={type}
                style={[
                  styles.reactionButton,
                  userReaction === type && styles.reactionButtonActive
                ]}
                onPress={() => handleReaction(type)}
              >
                <Text style={styles.reactionEmoji}>{reactionEmojis[type]}</Text>
                {reactions[type] > 0 && (
                  <Text style={styles.reactionCount}>{reactions[type]}</Text>
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Share */}
        <View style={styles.shareContainer}>
          <Text style={styles.sectionTitle}>Share:</Text>
          <View style={styles.shareButtons}>
            <TouchableOpacity style={styles.shareButton} onPress={() => handleShare('twitter')}>
              <Text style={styles.shareButtonText}>Twitter</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.shareButton} onPress={() => handleShare('facebook')}>
              <Text style={styles.shareButtonText}>Facebook</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.shareButton} onPress={() => handleShare('whatsapp')}>
              <Text style={styles.shareButtonText}>WhatsApp</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.shareButton} onPress={() => handleShare('instagram')}>
              <Text style={styles.shareButtonText}>Instagram</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Comments */}
        <View style={styles.commentsContainer}>
          <TouchableOpacity 
            style={styles.commentsToggle}
            onPress={() => setShowComments(!showComments)}
          >
            <Text style={styles.sectionTitle}>
              Comments ({comments.length}) {showComments ? '▼' : '▶'}
            </Text>
          </TouchableOpacity>
          
          {showComments && (
            <>
              <View style={styles.commentInput}>
                <TextInput
                  style={styles.textInput}
                  placeholder="Add a comment..."
                  value={newComment}
                  onChangeText={setNewComment}
                  multiline
                />
                <TouchableOpacity style={styles.commentButton} onPress={handleComment}>
                  <Text style={styles.commentButtonText}>Post</Text>
                </TouchableOpacity>
              </View>
              
              {comments.map(comment => (
                <View key={comment.id} style={styles.comment}>
                  <Text style={styles.commentAuthor}>{comment.author}</Text>
                  <Text style={styles.commentText}>{comment.content}</Text>
                </View>
              ))}
            </>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    width: width * 0.8,
    height: height * 0.5,
    backgroundColor: 'white',
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    borderTopWidth: 5,
  },
  header: {
    padding: 20,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    alignItems: 'center',
  },
  questionType: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  answer: {
    fontSize: 16,
    lineHeight: 24,
    color: '#333',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    marginBottom: 10,
  },
  reactionsContainer: {
    marginBottom: 20,
  },
  reactionButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  reactionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
  },
  reactionButtonActive: {
    backgroundColor: '#4285f4',
  },
  reactionEmoji: {
    fontSize: 16,
    marginRight: 4,
  },
  reactionCount: {
    fontSize: 12,
    color: '#666',
  },
  shareContainer: {
    marginBottom: 20,
  },
  shareButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  shareButton: {
    backgroundColor: '#28a745',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    marginRight: 8,
    marginBottom: 8,
  },
  shareButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  commentsContainer: {
    marginBottom: 20,
  },
  commentsToggle: {
    marginBottom: 10,
  },
  commentInput: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  textInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginRight: 8,
    maxHeight: 80,
  },
  commentButton: {
    backgroundColor: '#4285f4',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 10,
    justifyContent: 'center',
  },
  commentButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  comment: {
    backgroundColor: '#f8f9fa',
    padding: 10,
    borderRadius: 8,
    marginBottom: 8,
  },
  commentAuthor: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666',
    marginBottom: 4,
  },
  commentText: {
    fontSize: 14,
    color: '#333',
  },
});

export default NewsCard;
