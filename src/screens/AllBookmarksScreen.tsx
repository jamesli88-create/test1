import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { mockUserProfile } from '../data/mockData';

export default function AllBookmarksScreen() {
  const navigation = useNavigation();

  const renderBookmarkItem = (bookmark: any) => (
    <TouchableOpacity
      key={bookmark.id}
      style={styles.bookmarkItem}
      onPress={() => {
        // Navigate to location detail
        console.log('Navigate to location:', bookmark.location.name);
      }}
    >
      <Image source={{ uri: bookmark.location.image }} style={styles.bookmarkImage} />
      <View style={styles.bookmarkInfo}>
        <Text style={styles.bookmarkTitle}>{bookmark.location.name}</Text>
        <Text style={styles.bookmarkLocation}>{bookmark.location.address}</Text>
        <View style={styles.bookmarkMeta}>
          <Ionicons name="star" size={14} color="#FFD700" />
          <Text style={styles.bookmarkRating}>{bookmark.location.rating}</Text>
          <Text style={styles.bookmarkReviews}>({bookmark.location.totalRatings} reviews)</Text>
        </View>
      </View>
      <TouchableOpacity style={styles.bookmarkAction}>
        <Ionicons name="bookmark" size={20} color="#007AFF" />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="chevron-back" size={24} color="#007AFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>All / Recently saved...</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Bookmarks List */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {mockUserProfile.bookmarks.map(bookmark => renderBookmarkItem(bookmark))}
        
        {/* Additional mock bookmarks for demonstration */}
        <View style={styles.bookmarkItem}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1552733407-5d6c801c58e7?w=200&h=200&fit=crop' }}
            style={styles.bookmarkImage}
          />
          <View style={styles.bookmarkInfo}>
            <Text style={styles.bookmarkTitle}>Tulum Surf Spots</Text>
            <Text style={styles.bookmarkLocation}>Tulum, Mexico</Text>
            <View style={styles.bookmarkMeta}>
              <Ionicons name="star" size={14} color="#FFD700" />
              <Text style={styles.bookmarkRating}>4.8</Text>
              <Text style={styles.bookmarkReviews}>(42 reviews)</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.bookmarkAction}>
            <Ionicons name="bookmark" size={20} color="#007AFF" />
          </TouchableOpacity>
        </View>

        <View style={styles.bookmarkItem}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=200&h=200&fit=crop' }}
            style={styles.bookmarkImage}
          />
          <View style={styles.bookmarkInfo}>
            <Text style={styles.bookmarkTitle}>Fun eats</Text>
            <Text style={styles.bookmarkLocation}>New Orleans, LA</Text>
            <View style={styles.bookmarkMeta}>
              <Ionicons name="star" size={14} color="#FFD700" />
              <Text style={styles.bookmarkRating}>4.6</Text>
              <Text style={styles.bookmarkReviews}>(156 reviews)</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.bookmarkAction}>
            <Ionicons name="bookmark" size={20} color="#007AFF" />
          </TouchableOpacity>
        </View>

        <View style={styles.bookmarkItem}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=200&h=200&fit=crop' }}
            style={styles.bookmarkImage}
          />
          <View style={styles.bookmarkInfo}>
            <Text style={styles.bookmarkTitle}>Ulundanu Temple</Text>
            <Text style={styles.bookmarkLocation}>Bali, Indonesia</Text>
            <View style={styles.bookmarkMeta}>
              <Ionicons name="star" size={14} color="#FFD700" />
              <Text style={styles.bookmarkRating}>4.9</Text>
              <Text style={styles.bookmarkReviews}>(89 reviews)</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.bookmarkAction}>
            <Ionicons name="bookmark" size={20} color="#007AFF" />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8f8',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  backButton: {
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
    padding: 16,
  },
  bookmarkItem: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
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
  bookmarkImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 12,
  },
  bookmarkInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  bookmarkTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 4,
  },
  bookmarkLocation: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  bookmarkMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bookmarkRating: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#000',
    marginLeft: 4,
  },
  bookmarkReviews: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
  },
  bookmarkAction: {
    padding: 4,
    justifyContent: 'center',
  },
}); 