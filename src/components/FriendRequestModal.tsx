import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { User } from '../types';

export default function FriendRequestModal() {
  const navigation = useNavigation();
  const route = useRoute();
  const { users }: { users: User[] } = route.params as any;
  const [followedUsers, setFollowedUsers] = useState<Set<string>>(
    new Set(users.filter(user => user.isFollowing).map(user => user.id))
  );

  const handleFollowToggle = (userId: string) => {
    setFollowedUsers(prev => {
      const newSet = new Set(prev);
      if (newSet.has(userId)) {
        newSet.delete(userId);
      } else {
        newSet.add(userId);
      }
      return newSet;
    });
  };

  const renderUser = (user: User) => {
    const isFollowing = followedUsers.has(user.id);
    
    const handleUserPress = () => {
      (navigation as any).navigate('FriendProfile', { friend: user });
    };
    
    return (
      <View key={user.id} style={styles.userItem}>
        <TouchableOpacity style={styles.userInfo} onPress={handleUserPress}>
          <Image source={{ uri: user.avatar }} style={styles.avatar} />
          <View style={styles.userDetails}>
            <Text style={styles.userName}>{user.name}</Text>
            <Text style={styles.userStatus}>
              {isFollowing ? 'Following' : 'Not following'}
            </Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.followButton,
            { backgroundColor: isFollowing ? '#f0f0f0' : '#B36E6F' },
          ]}
          onPress={() => handleFollowToggle(user.id)}
        >
          <Text
            style={[
              styles.followButtonText,
              { color: isFollowing ? '#666' : '#fff' },
            ]}
          >
            {isFollowing ? 'Following' : 'Follow'}
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.closeButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="chevron-back" size={24} color="#B36E6F" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>People in this post</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Users List */}
      <ScrollView style={styles.content}>
        <View style={styles.usersContainer}>
          {users.map(renderUser)}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  closeButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  placeholder: {
    width: 32,
  },
  content: {
    flex: 1,
  },
  usersContainer: {
    paddingVertical: 8,
  },
  userItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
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
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  userDetails: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 2,
  },
  userStatus: {
    fontSize: 14,
    color: '#666',
  },
  followButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    minWidth: 80,
    alignItems: 'center',
  },
  followButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
}); 