import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, Image } from 'react-native';
import { supabase } from '../lib/supabase';

const Friends = ({ currentUser, onClose }) => {
  const [users, setUsers] = useState([]);
  const [following, setFollowing] = useState([]);
  const [followers, setFollowers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('discover'); // discover, following, followers

  useEffect(() => {
    loadUsers();
    loadFollowing();
    loadFollowers();
  }, []);

  const loadUsers = async () => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('id, name, email, avatar_url')
        .neq('id', currentUser.id)
        .limit(20);
      
      if (error) throw error;
      setUsers(data || []);
    } catch (error) {
      console.error('Error loading users:', error);
      // Mock data for demo
      setUsers([
        { id: '1', name: 'John Doe', email: 'john@example.com', avatar_url: null },
        { id: '2', name: 'Jane Smith', email: 'jane@example.com', avatar_url: null },
        { id: '3', name: 'Mike Johnson', email: 'mike@example.com', avatar_url: null },
        { id: '4', name: 'Sarah Wilson', email: 'sarah@example.com', avatar_url: null },
      ]);
    }
  };

  const loadFollowing = async () => {
    try {
      const { data, error } = await supabase
        .from('follows')
        .select('following_id, profiles!follows_following_id_fkey(id, name, email, avatar_url)')
        .eq('follower_id', currentUser.id);
      
      if (error) throw error;
      setFollowing(data?.map(f => f.profiles) || []);
    } catch (error) {
      console.error('Error loading following:', error);
      setFollowing([]);
    }
  };

  const loadFollowers = async () => {
    try {
      const { data, error } = await supabase
        .from('follows')
        .select('follower_id, profiles!follows_follower_id_fkey(id, name, email, avatar_url)')
        .eq('following_id', currentUser.id);
      
      if (error) throw error;
      setFollowers(data?.map(f => f.profiles) || []);
    } catch (error) {
      console.error('Error loading followers:', error);
      setFollowers([]);
    }
  };

  const followUser = async (userId) => {
    try {
      const { error } = await supabase
        .from('follows')
        .insert({
          follower_id: currentUser.id,
          following_id: userId
        });
      
      if (error) throw error;
      loadFollowing();
    } catch (error) {
      console.error('Error following user:', error);
      // Mock follow for demo
      const user = users.find(u => u.id === userId);
      if (user) {
        setFollowing(prev => [...prev, user]);
      }
    }
  };

  const unfollowUser = async (userId) => {
    try {
      const { error } = await supabase
        .from('follows')
        .delete()
        .eq('follower_id', currentUser.id)
        .eq('following_id', userId);
      
      if (error) throw error;
      loadFollowing();
    } catch (error) {
      console.error('Error unfollowing user:', error);
      // Mock unfollow for demo
      setFollowing(prev => prev.filter(u => u.id !== userId));
    }
  };

  const isFollowing = (userId) => {
    return following.some(u => u.id === userId);
  };

  const filteredUsers = users.filter(user => 
    user.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderUser = (user, showFollowButton = true) => (
    <View key={user.id} style={styles.userItem}>
      <View style={styles.userInfo}>
        <View style={styles.avatar}>
          {user.avatar_url ? (
            <Image source={{ uri: user.avatar_url }} style={styles.avatarImage} />
          ) : (
            <Text style={styles.avatarText}>{user.name?.[0] || user.email?.[0] || '?'}</Text>
          )}
        </View>
        <View style={styles.userDetails}>
          <Text style={styles.userName}>{user.name || 'Anonymous'}</Text>
          <Text style={styles.userEmail}>{user.email}</Text>
        </View>
      </View>
      {showFollowButton && (
        <TouchableOpacity
          style={[styles.followButton, isFollowing(user.id) && styles.followingButton]}
          onPress={() => isFollowing(user.id) ? unfollowUser(user.id) : followUser(user.id)}
        >
          <Text style={[styles.followButtonText, isFollowing(user.id) && styles.followingButtonText]}>
            {isFollowing(user.id) ? 'Following' : 'Follow'}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Friends & Following</Text>
        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
          <Text style={styles.closeButtonText}>✕</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'discover' && styles.activeTab]}
          onPress={() => setActiveTab('discover')}
        >
          <Text style={[styles.tabText, activeTab === 'discover' && styles.activeTabText]}>
            Discover
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'following' && styles.activeTab]}
          onPress={() => setActiveTab('following')}
        >
          <Text style={[styles.tabText, activeTab === 'following' && styles.activeTabText]}>
            Following ({following.length})
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'followers' && styles.activeTab]}
          onPress={() => setActiveTab('followers')}
        >
          <Text style={[styles.tabText, activeTab === 'followers' && styles.activeTabText]}>
            Followers ({followers.length})
          </Text>
        </TouchableOpacity>
      </View>

      {activeTab === 'discover' && (
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search users..."
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      )}

      <ScrollView style={styles.usersList}>
        {activeTab === 'discover' && filteredUsers.map(user => renderUser(user))}
        {activeTab === 'following' && following.map(user => renderUser(user, false))}
        {activeTab === 'followers' && followers.map(user => renderUser(user, false))}
        
        {activeTab === 'discover' && filteredUsers.length === 0 && (
          <Text style={styles.emptyText}>No users found</Text>
        )}
        {activeTab === 'following' && following.length === 0 && (
          <Text style={styles.emptyText}>You're not following anyone yet</Text>
        )}
        {activeTab === 'followers' && followers.length === 0 && (
          <Text style={styles.emptyText}>No followers yet</Text>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'white',
    zIndex: 1000,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 50,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  closeButton: {
    padding: 10,
  },
  closeButtonText: {
    fontSize: 20,
    color: '#666',
  },
  tabs: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  tab: {
    flex: 1,
    paddingVertical: 15,
    alignItems: 'center',
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: '#4285f4',
  },
  tabText: {
    fontSize: 14,
    color: '#666',
  },
  activeTabText: {
    color: '#4285f4',
    fontWeight: '600',
  },
  searchContainer: {
    padding: 15,
  },
  searchInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 10,
    fontSize: 16,
  },
  usersList: {
    flex: 1,
    padding: 15,
  },
  userItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#4285f4',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  avatarText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  userDetails: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  userEmail: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  followButton: {
    backgroundColor: '#4285f4',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },
  followingButton: {
    backgroundColor: '#f0f0f0',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  followButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  followingButtonText: {
    color: '#666',
  },
  emptyText: {
    textAlign: 'center',
    color: '#666',
    fontSize: 16,
    marginTop: 50,
  },
});

export default Friends;
