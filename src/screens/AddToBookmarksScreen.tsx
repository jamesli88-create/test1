import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { mockCollections } from '../data/mockData';
import { Collection, Location } from '../types';

const { width } = Dimensions.get('window');

export default function AddToBookmarksScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { location }: { location: Location } = route.params as any;
  const [selectedCollections, setSelectedCollections] = useState<Set<string>>(new Set());
  const [collections, setCollections] = useState(mockCollections);

  const handleCollectionToggle = (collectionId: string) => {
    setSelectedCollections(prev => {
      const newSet = new Set(prev);
      if (newSet.has(collectionId)) {
        newSet.delete(collectionId);
      } else {
        newSet.add(collectionId);
      }
      return newSet;
    });
  };

  const handleCreateNewCollection = () => {
    // Navigate to create collection screen
    console.log('Create new collection');
  };

  const handleDone = () => {
    // Save to selected collections and go back
    console.log('Saved to collections:', Array.from(selectedCollections));
    navigation.goBack();
  };

  const renderCollectionTile = (collection: Collection) => {
    const isSelected = selectedCollections.has(collection.id);
    
    return (
      <TouchableOpacity
        key={collection.id}
        style={styles.collectionTile}
        onPress={() => handleCollectionToggle(collection.id)}
      >
        <Image source={{ uri: collection.image }} style={styles.collectionImage} />
        <View style={styles.collectionOverlay}>
          <Text style={styles.collectionName}>{collection.name}</Text>
          <Text style={styles.collectionCount}>
            {collection.locations.length} locations
          </Text>
        </View>
        <View style={styles.collectionAction}>
          {isSelected ? (
            <View style={styles.checkmarkContainer}>
              <Ionicons name="checkmark" size={20} color="#fff" />
            </View>
          ) : (
            <View style={styles.plusContainer}>
              <Ionicons name="add" size={20} color="#007AFF" />
            </View>
          )}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="close" size={24} color="#007AFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Add to bookmarks</Text>
        <TouchableOpacity style={styles.doneButton} onPress={handleDone}>
          <Text style={styles.doneButtonText}>Done</Text>
        </TouchableOpacity>
      </View>

      {/* Confirmation */}
      <View style={styles.confirmationContainer}>
        <View style={styles.confirmationContent}>
          <Ionicons name="checkmark-circle" size={24} color="#34C759" />
          <Text style={styles.confirmationText}>Saved to bookmarks</Text>
        </View>
        <TouchableOpacity style={styles.allBookmarksLink}>
          <Text style={styles.allBookmarksText}>All bookmarks</Text>
        </TouchableOpacity>
      </View>

      {/* Collections Section */}
      <View style={styles.collectionsSection}>
        <Text style={styles.sectionTitle}>Add to Collections</Text>
        
        <View style={styles.collectionsGrid}>
          {collections.map(renderCollectionTile)}
        </View>

        <TouchableOpacity style={styles.createCollectionButton} onPress={handleCreateNewCollection}>
          <Ionicons name="add-circle-outline" size={24} color="#007AFF" />
          <Text style={styles.createCollectionText}>+ Create new collection</Text>
        </TouchableOpacity>
      </View>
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
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  doneButton: {
    padding: 4,
  },
  doneButtonText: {
    color: '#007AFF',
    fontSize: 16,
    fontWeight: '600',
  },
  confirmationContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#f8f8f8',
  },
  confirmationContent: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  confirmationText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginLeft: 8,
  },
  allBookmarksLink: {
    alignSelf: 'flex-start',
  },
  allBookmarksText: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '500',
  },
  collectionsSection: {
    flex: 1,
    padding: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 16,
  },
  collectionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  collectionTile: {
    width: (width - 48) / 2,
    height: 120,
    backgroundColor: '#f0f0f0',
    borderRadius: 12,
    marginBottom: 12,
    position: 'relative',
    overflow: 'hidden',
  },
  collectionImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  collectionOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
  },
  collectionName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 2,
  },
  collectionCount: {
    fontSize: 12,
    color: '#ccc',
  },
  collectionAction: {
    position: 'absolute',
    top: 8,
    right: 8,
  },
  checkmarkContainer: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#34C759',
    alignItems: 'center',
    justifyContent: 'center',
  },
  plusContainer: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  createCollectionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f0f0f0',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#007AFF',
    borderStyle: 'dashed',
  },
  createCollectionText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#007AFF',
    marginLeft: 8,
  },
}); 