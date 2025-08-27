import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
} from 'react-native';
import { mockUserProfile } from '../data/mockData';
import { User } from '../types';

export default function UserFeedScreen() {
  const renderActivityItem = (activity: any) => (
    <View key={activity.id} style={styles.activityItem}>
      <View style={styles.activityHeader}>
        <Image source={{ uri: activity.user.avatar }} style={styles.userAvatar} />
        <View style={styles.activityInfo}>
          <Text style={styles.activityTitle}>
            {activity.user.name} ranked {activity.location.name} {activity.rating}
          </Text>
          <Text style={styles.activityLocation}>
            {activity.location.name}, {activity.location.address}
          </Text>
          {activity.friends && activity.friends.length > 0 && (
            <Text style={styles.activityFriends}>
              {activity.friends.slice(0, 2).map((f: User) => f.name).join(', ')}
              {activity.friends.length > 2 && ` and ${activity.friends.length - 2} others`}
            </Text>
          )}
        </View>
        <View style={styles.ratingPill}>
          <Text style={styles.ratingText}>{activity.rating}</Text>
        </View>
      </View>
      
      {activity.review && (
        <Text style={styles.activityReview}>"{activity.review}"</Text>
      )}
    </View>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {mockUserProfile.activity.map(activity => renderActivityItem(activity))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8f8',
    padding: 16,
  },
  activityItem: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  activityHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  userAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  activityInfo: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 2,
  },
  activityLocation: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  activityFriends: {
    fontSize: 12,
    color: '#999',
  },
  ratingPill: {
    backgroundColor: '#FF3B30',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    minWidth: 32,
    alignItems: 'center',
  },
  ratingText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  activityReview: {
    fontSize: 14,
    color: '#666',
    fontStyle: 'italic',
    marginTop: 8,
  },
}); 