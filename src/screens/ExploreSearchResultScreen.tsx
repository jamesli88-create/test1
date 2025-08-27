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
import MapView, { Marker } from 'react-native-maps';
import { mockLocations } from '../data/mockData';
import { Location } from '../types';

const { width, height } = Dimensions.get('window');

export default function ExploreSearchResultScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { searchQuery }: { searchQuery: string } = route.params as any;
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
  const [bookmarkedLocations, setBookmarkedLocations] = useState<Set<string>>(
    new Set(mockLocations.filter(loc => loc.isBookmarked).map(loc => loc.id))
  );

  const handleLocationPress = (location: Location) => {
    (navigation as any).navigate('ExploreLocation', { location });
  };

  const handleBookmarkToggle = (locationId: string) => {
    setBookmarkedLocations(prev => {
      const newSet = new Set(prev);
      if (newSet.has(locationId)) {
        newSet.delete(locationId);
      } else {
        newSet.add(locationId);
      }
      return newSet;
    });
  };

  const handleCreatePlan = () => {
    // Navigate to plan creation
    console.log('Create new plan');
  };

  const handleAddToExistingPlan = () => {
    // Navigate to existing plans
    console.log('Add to existing plan');
  };

  const renderLocationCard = (location: Location) => (
    <TouchableOpacity
      key={location.id}
      style={styles.locationCard}
      onPress={() => handleLocationPress(location)}
    >
      <Image source={{ uri: location.image }} style={styles.locationImage} />
      <View style={styles.locationContent}>
        <View style={styles.locationHeader}>
          <Text style={styles.locationTitle} numberOfLines={1}>
            {location.name}
          </Text>
          <TouchableOpacity
            onPress={() => handleBookmarkToggle(location.id)}
            style={styles.bookmarkButton}
          >
            <Ionicons
              name={bookmarkedLocations.has(location.id) ? 'heart' : 'heart-outline'}
              size={20}
              color={bookmarkedLocations.has(location.id) ? '#FF3B30' : '#666'}
            />
          </TouchableOpacity>
        </View>
        <Text style={styles.locationDescription} numberOfLines={2}>
          {location.description}
        </Text>
        <View style={styles.locationTags}>
          {location.tags.slice(0, 2).map((tag, index) => (
            <View key={index} style={styles.tag}>
              <Text style={styles.tagText}>{tag}</Text>
            </View>
          ))}
        </View>
        <View style={styles.ratingContainer}>
          <Ionicons name="star" size={14} color="#FFD700" />
          <Text style={styles.ratingText}>{location.rating}</Text>
          <Text style={styles.ratingCount}>({location.totalRatings})</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Map */}
      <View style={styles.mapContainer}>
        <MapView
          style={styles.map}
          initialRegion={{
            latitude: 13.7563,
            longitude: 100.5018,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          }}
        >
          {mockLocations.map((location) => (
            <Marker
              key={location.id}
              coordinate={location.coordinates}
              title={location.name}
              description={location.description}
              onPress={() => setSelectedLocation(location)}
            />
          ))}
        </MapView>
      </View>

      {/* Bottom Sheet */}
      <View style={styles.bottomSheet}>
        <View style={styles.bottomSheetHandle} />
        
        {selectedLocation ? (
          <View style={styles.selectedLocationContainer}>
            <Text style={styles.selectedLocationTitle}>
              {selectedLocation.name}
            </Text>
            <View style={styles.ratingRow}>
              <View style={styles.starsContainer}>
                {[1, 2, 3, 4, 5].map(star => (
                  <Ionicons
                    key={star}
                    name={star <= selectedLocation.rating ? 'star' : 'star-outline'}
                    size={16}
                    color={star <= selectedLocation.rating ? '#FFD700' : '#C0C0C0'}
                  />
                ))}
              </View>
            </View>
            
            <View style={styles.ratingSection}>
              <View style={styles.ratingItem}>
                <Text style={styles.ratingLabel}>Your rating</Text>
                <View style={styles.starsContainer}>
                  {[1, 2, 3, 4, 5].map(star => (
                    <Ionicons
                      key={star}
                      name="star-outline"
                      size={16}
                      color="#C0C0C0"
                    />
                  ))}
                </View>
              </View>
              <View style={styles.ratingItem}>
                <Text style={styles.ratingLabel}>Friend rating</Text>
                <Text style={styles.friendRatingText}>{selectedLocation.friendRatings} friends</Text>
              </View>
            </View>

            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.imagesContainer}>
              {selectedLocation.images.map((image, index) => (
                <Image key={index} source={{ uri: image }} style={styles.locationThumbnail} />
              ))}
            </ScrollView>

            <View style={styles.actionButtons}>
              <TouchableOpacity style={styles.createPlanButton} onPress={handleCreatePlan}>
                <Text style={styles.createPlanButtonText}>+ Create new plan</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.addToPlanButton} onPress={handleAddToExistingPlan}>
                <Text style={styles.addToPlanButtonText}>+ Add to existing plan</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <View style={styles.nearbyContainer}>
            <Text style={styles.nearbyTitle}>Nearby Places</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {mockLocations.map(renderLocationCard)}
            </ScrollView>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  mapContainer: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  bottomSheet: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 12,
    paddingHorizontal: 16,
    paddingBottom: 20,
    maxHeight: height * 0.6,
  },
  bottomSheetHandle: {
    width: 40,
    height: 4,
    backgroundColor: '#E0E0E0',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 16,
  },
  selectedLocationContainer: {
    flex: 1,
  },
  selectedLocationTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 8,
  },
  ratingRow: {
    marginBottom: 16,
  },
  starsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  ratingItem: {
    flex: 1,
  },
  ratingLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  friendRatingText: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '500',
  },
  imagesContainer: {
    marginBottom: 16,
  },
  locationThumbnail: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 8,
  },
  actionButtons: {
    gap: 12,
  },
  createPlanButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  createPlanButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  addToPlanButton: {
    backgroundColor: '#f0f0f0',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  addToPlanButtonText: {
    color: '#007AFF',
    fontSize: 16,
    fontWeight: '600',
  },
  nearbyContainer: {
    flex: 1,
  },
  nearbyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 12,
  },
  locationCard: {
    width: 200,
    backgroundColor: '#fff',
    borderRadius: 12,
    marginRight: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  locationImage: {
    width: '100%',
    height: 120,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  locationContent: {
    padding: 12,
  },
  locationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  locationTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    flex: 1,
    marginRight: 8,
  },
  bookmarkButton: {
    padding: 4,
  },
  locationDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
    lineHeight: 18,
  },
  locationTags: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  tag: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 6,
  },
  tagText: {
    fontSize: 12,
    color: '#666',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#000',
    marginLeft: 4,
  },
  ratingCount: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
  },
}); 