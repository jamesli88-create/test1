import React from 'react';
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
import { useNavigation } from '@react-navigation/native';
import { mockNotifications } from '../data/mockData';

export default function NotificationsScreen() {
  const navigation = useNavigation();

  const renderNotification = (notification: any) => (
    <View key={notification.id} style={styles.notificationItem}>
      <View style={styles.notificationContent}>
        <Image source={{ uri: notification.user.avatar }} style={styles.avatar} />
        <View style={styles.notificationText}>
          <Text style={styles.notificationTextContent}>
            <Text style={styles.userHandle}>@{notification.user.username}</Text>
            {notification.type === 'like' && ' liked your post. '}
            {notification.type === 'follow' && ' started following you. '}
            <Text style={styles.timestamp}>{notification.timestamp}</Text>
          </Text>
        </View>
      </View>
      <View style={styles.actionSection}>
        {notification.type === 'like' && notification.postImage && (
          <Image source={{ uri: notification.postImage }} style={styles.postThumbnail} />
        )}
        {notification.type === 'follow' && (
          <TouchableOpacity 
            style={[
              styles.followButton,
              notification.user.isFollowing && styles.followingButton
            ]}
          >
            <Text style={[
              styles.followButtonText,
              notification.user.isFollowing && styles.followingButtonText
            ]}>
              {notification.user.isFollowing ? 'Following' : 'Follow'}
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="chevron-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notifications</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Notifications List */}
      <ScrollView style={styles.content}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Today</Text>
        </View>
        {mockNotifications.map(renderNotification)}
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
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
  },
  placeholder: {
    width: 32,
  },
  content: {
    flex: 1,
  },
  sectionHeader: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  notificationItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  notificationContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  notificationText: {
    flex: 1,
  },
  notificationTextContent: {
    fontSize: 14,
    color: '#000',
    lineHeight: 20,
  },
  userHandle: {
    fontWeight: '600',
  },
  timestamp: {
    color: '#666',
  },
  actionSection: {
    alignItems: 'flex-end',
  },
  postThumbnail: {
    width: 40,
    height: 40,
    borderRadius: 4,
  },
  followButton: {
    backgroundColor: '#B36E6F',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#B36E6F',
  },
  followingButton: {
    backgroundColor: '#fff',
    borderColor: '#000',
  },
  followButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  followingButtonText: {
    color: '#000',
  },
}); 