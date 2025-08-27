import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { mockUserProfile } from '../data/mockData';

const { width } = Dimensions.get('window');

export default function BookmarksScreen() {
  const navigation = useNavigation();

  const handleAllBookmarks = () => {
    navigation.navigate('AllBookmarks' as never);
  };

  const handleCollectionPress = (collectionId: string) => {
    // Navigate to collection detail view
    console.log('Navigate to collection:', collectionId);
  };

  const renderCollectionCard = (collection: any, index: number) => (
    <TouchableOpacity
      key={collection.id}
      style={styles.collectionCard}
      onPress={() => handleCollectionPress(collection.id)}
    >
      <Image source={{ uri: collection.image }} style={styles.collectionImage} />
      <View style={styles.collectionInfo}>
        <Text style={styles.collectionName}>{collection.name}</Text>
        <Text style={styles.collectionDescription}>{collection.description}</Text>
      </View>
    </TouchableOpacity>
  );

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
          <Text style={styles.headerTitle}>Bookmarks</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Your Bookmarks Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Your bookmarks</Text>
          <TouchableOpacity style={styles.allBookmarksCard} onPress={handleAllBookmarks}>
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200&h=200&fit=crop' }}
              style={styles.allBookmarksImage}
            />
            <View style={styles.allBookmarksInfo}>
              <Text style={styles.allBookmarksTitle}>All</Text>
              <Text style={styles.allBookmarksSubtitle}>All Bookmarks</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Collections Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Collections</Text>
          <View style={styles.collectionsGrid}>
            {mockUserProfile.collections.map((collection, index) => renderCollectionCard(collection, index))}
          </View>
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
  content: {
    flex: 1,
    padding: 16,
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
    marginBottom: 16,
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
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 12,
  },
  allBookmarksCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  allBookmarksImage: {
    width: '100%',
    height: 120,
  },
  allBookmarksInfo: {
    padding: 16,
  },
  allBookmarksTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 4,
  },
  allBookmarksSubtitle: {
    fontSize: 14,
    color: '#666',
  },
  collectionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  collectionCard: {
    width: (width - 48) / 2,
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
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
  collectionImage: {
    width: '100%',
    height: 100,
  },
  collectionInfo: {
    padding: 12,
  },
  collectionName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 2,
  },
  collectionDescription: {
    fontSize: 12,
    color: '#666',
  },
}); 