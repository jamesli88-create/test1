import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Location, User } from '../types';

export default function PostPreviewScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { 
    location, 
    rating, 
    images, 
    description, 
    taggedFriends 
  }: {
    location: Location;
    rating: number;
    images: string[];
    description: string;
    taggedFriends: User[];
  } = route.params as any;

  const handlePost = () => {
    Alert.alert(
      'Success!',
      'Your post has been published successfully!',
      [
        {
          text: 'OK',
          onPress: () => {
            // Navigate back to feed
            navigation.navigate('FeedMain' as never);
          },
        },
      ]
    );
  };

  const handleEdit = () => {
    // Navigate back to post screen for editing
    navigation.goBack();
  };

  const renderStars = (rating: number) => {
    return (
      <View style={styles.starsContainer}>
        {[1, 2, 3, 4, 5].map(star => (
          <Ionicons
            key={star}
            name={star <= rating ? 'star' : 'star-outline'}
            size={16}
            color={star <= rating ? '#FFD700' : '#C0C0C0'}
          />
        ))}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="chevron-back" size={24} color="#007AFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Preview Post</Text>
          <TouchableOpacity style={styles.editButton} onPress={handleEdit}>
            <Ionicons name="create-outline" size={24} color="#007AFF" />
          </TouchableOpacity>
        </View>

        {/* Location */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Place</Text>
          <View style={styles.locationContainer}>
            <Ionicons name="location" size={20} color="#007AFF" />
            <Text style={styles.locationText}>{location?.name || 'No location selected'}</Text>
          </View>
        </View>

        {/* Rating */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Rate it</Text>
          <View style={styles.ratingContainer}>
            {renderStars(rating)}
            <Text style={styles.ratingValue}>{rating.toFixed(1)}/5.0</Text>
          </View>
        </View>

        {/* Images */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Attach pictures</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {images.map((image, index) => (
              <Image key={index} source={{ uri: image }} style={styles.previewImage} />
            ))}
          </ScrollView>
        </View>

        {/* Description */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Description</Text>
          <View style={styles.descriptionContainer}>
            <Text style={styles.descriptionText}>{description || 'No description'}</Text>
            <TouchableOpacity style={styles.editIcon} onPress={handleEdit}>
              <Ionicons name="create-outline" size={16} color="#666" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Tagged Friends */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Tag friends</Text>
          {taggedFriends.length > 0 ? (
            <View style={styles.taggedFriendsContainer}>
              {taggedFriends.map((friend, index) => (
                <View key={friend.id} style={styles.taggedFriend}>
                  <Image source={{ uri: friend.avatar }} style={styles.friendAvatar} />
                  <Text style={styles.friendName}>{friend.name}</Text>
                </View>
              ))}
            </View>
          ) : (
            <Text style={styles.noFriendsText}>No friends tagged</Text>
          )}
        </View>
      </ScrollView>

      {/* Post Button */}
      <View style={styles.postButtonContainer}>
        <TouchableOpacity style={styles.postButton} onPress={handlePost}>
          <Text style={styles.postButtonText}>Post</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8f8',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
  },
  editButton: {
    padding: 4,
  },
  section: {
    marginBottom: 24,
  },
  sectionLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 8,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  locationText: {
    fontSize: 16,
    color: '#000',
    marginLeft: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  starsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginLeft: 8,
  },
  previewImage: {
    width: 120,
    height: 120,
    borderRadius: 8,
    marginRight: 8,
  },
  descriptionContainer: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    position: 'relative',
  },
  descriptionText: {
    fontSize: 16,
    color: '#000',
    lineHeight: 22,
    paddingRight: 24,
  },
  editIcon: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    padding: 4,
  },
  taggedFriendsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  taggedFriend: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 16,
    marginRight: 8,
    marginBottom: 4,
  },
  friendAvatar: {
    width: 20,
    height: 20,
    borderRadius: 10,
    marginRight: 4,
  },
  friendName: {
    fontSize: 12,
    color: '#666',
  },
  noFriendsText: {
    fontSize: 14,
    color: '#999',
    fontStyle: 'italic',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  postButtonContainer: {
    padding: 16,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  postButton: {
    backgroundColor: '#FF3B30',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  postButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
}); 