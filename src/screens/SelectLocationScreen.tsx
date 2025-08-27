import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  FlatList,
  Dimensions,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import MapView, { Marker } from 'react-native-maps';
import { searchLocations, LocationSearchResult } from '../services/locationService';
import { SearchLocation } from '../types';

const { width, height } = Dimensions.get('window');

export default function SelectLocationScreen() {
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<LocationSearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState<LocationSearchResult | null>(null);

  useEffect(() => {
    const performSearch = async () => {
      if (searchQuery.trim().length < 2) {
        setSearchResults([]);
        return;
      }

      setIsLoading(true);
      try {
        const results = await searchLocations(searchQuery);
        setSearchResults(results);
      } catch (error) {
        console.error('Search error:', error);
        setSearchResults([]);
      } finally {
        setIsLoading(false);
      }
    };

    const timeoutId = setTimeout(performSearch, 300);
    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

  const handleLocationSelect = (location: LocationSearchResult) => {
    setSelectedLocation(location);
    
    // Convert LocationSearchResult to Location format for the post
    const selectedLocationData = {
      id: location.id,
      name: location.name,
      description: location.description,
      image: 'https://images.unsplash.com/photo-1526773622000-3f88f10405ff?w=400&h=300&fit=crop',
      rating: 0,
      totalRatings: 0,
      tags: [],
      coordinates: location.coordinates,
      address: location.address,
      isBookmarked: false,
      userRating: undefined,
      friendRatings: 0,
      images: [],
      reviews: [],
    };
    
    (navigation as any).navigate('PostMain', { selectedLocation: selectedLocationData });
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    setSearchResults([]);
    setSelectedLocation(null);
  };

  const renderLocationItem = ({ item }: { item: LocationSearchResult }) => (
    <TouchableOpacity
      style={styles.locationItem}
      onPress={() => handleLocationSelect(item)}
    >
      <View style={styles.locationInfo}>
        <View style={styles.locationIcon}>
          <Ionicons name="location-outline" size={20} color="#B36E6F" />
        </View>
        <View style={styles.locationDetails}>
          <Text style={styles.locationName}>{item.name}</Text>
          <Text style={styles.locationAddress}>{item.address}</Text>
          {item.description && (
            <Text style={styles.locationDescription}>{item.description}</Text>
          )}
          <View style={styles.locationMeta}>
            {item.rating && (
              <View style={styles.ratingContainer}>
                <Ionicons name="star" size={12} color="#FFD700" />
                <Text style={styles.ratingText}>{item.rating}</Text>
              </View>
            )}
            {item.distance && (
              <Text style={styles.distanceText}>{item.distance}</Text>
            )}
            <View style={styles.typeContainer}>
              <Text style={styles.typeText}>{item.type}</Text>
            </View>
            {item.coordinates && (
              <Text style={styles.coordinatesText}>
                {item.coordinates.latitude.toFixed(4)}, {item.coordinates.longitude.toFixed(4)}
              </Text>
            )}
          </View>
        </View>
      </View>
      <Ionicons name="chevron-forward" size={20} color="#ccc" />
    </TouchableOpacity>
  );

  const renderSearchResults = () => {
    if (isLoading) {
      return (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#B36E6F" />
          <Text style={styles.loadingText}>Searching...</Text>
        </View>
      );
    }

    if (searchQuery.length === 0) {
      return (
        <View style={styles.searchHintContainer}>
          <Ionicons name="search-outline" size={48} color="#ccc" />
          <Text style={styles.searchHintTitle}>Search worldwide</Text>
          <Text style={styles.searchHintText}>
            Find any place around the world - cities, landmarks, restaurants, hotels, and more
          </Text>
          <View style={styles.searchExamples}>
            <Text style={styles.exampleText}>Examples: "Eiffel Tower", "Tokyo restaurants", "Machu Picchu"</Text>
          </View>
        </View>
      );
    }

    if (searchQuery.length > 0 && searchResults.length === 0 && !isLoading) {
      return (
        <View style={styles.noResultsContainer}>
          <Ionicons name="search-outline" size={48} color="#ccc" />
          <Text style={styles.noResultsText}>No places found</Text>
          <Text style={styles.noResultsSubtext}>Try a different search term</Text>
        </View>
      );
    }

    return (
      <FlatList
        data={searchResults}
        renderItem={renderLocationItem}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        style={styles.searchResultsList}
      />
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
          <Ionicons name="chevron-back" size={24} color="#B36E6F" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Search worldwide</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <Ionicons name="search" size={20} color="#666" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search any place worldwide..."
            placeholderTextColor="#999"
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoFocus={true}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={handleClearSearch} style={styles.clearButton}>
              <Ionicons name="close-circle" size={20} color="#666" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Search Results */}
      <View style={styles.content}>
        {renderSearchResults()}
      </View>

      {/* Selected Location Preview */}
      {selectedLocation && (
        <View style={styles.selectedLocationContainer}>
          <View style={styles.selectedLocationInfo}>
            <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
            <Text style={styles.selectedLocationText}>
              Selected: {selectedLocation.name}
            </Text>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    marginTop: 32, // Add margin for notch
  },
  backButton: {
    padding: 4,
    marginBottom: 12,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  placeholder: {
    width: 32,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginTop: 8, // Add space below header
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#000',
  },
  clearButton: {
    padding: 4,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  searchResultsList: {
    flex: 1,
  },
  locationItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  locationInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  locationIcon: {
    marginRight: 12,
  },
  locationDetails: {
    flex: 1,
  },
  locationName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 2,
  },
  locationAddress: {
    fontSize: 14,
    color: '#666',
  },
  locationDescription: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
  },
  locationMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    gap: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 2,
  },
  distanceText: {
    fontSize: 12,
    color: '#666',
  },
  typeContainer: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  typeText: {
    fontSize: 10,
    color: '#666',
    textTransform: 'capitalize',
  },
  coordinatesText: {
    fontSize: 10,
    color: '#999',
    fontFamily: 'monospace',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
  },
  loadingText: {
    marginTop: 10,
    color: '#B36E6F',
    fontSize: 16,
  },
  noResultsContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
  },
  noResultsText: {
    fontSize: 18,
    color: '#666',
    marginTop: 10,
  },
  noResultsSubtext: {
    fontSize: 14,
    color: '#999',
    marginTop: 5,
  },
  searchHintContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  searchHintTitle: {
    fontSize: 18,
    color: '#666',
    marginTop: 16,
    fontWeight: '600',
  },
  searchHintText: {
    fontSize: 14,
    color: '#999',
    marginTop: 8,
    textAlign: 'center',
    lineHeight: 20,
  },
  searchExamples: {
    marginTop: 20,
    paddingHorizontal: 20,
  },
  exampleText: {
    fontSize: 12,
    color: '#B36E6F',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  selectedLocationContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#f0f0f0',
    borderTopWidth: 1,
    borderTopColor: '#ccc',
  },
  selectedLocationInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  selectedLocationText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginLeft: 8,
  },
}); 