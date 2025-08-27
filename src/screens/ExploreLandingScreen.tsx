import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  FlatList,
  ActivityIndicator,
  Dimensions,
  Animated,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import MapView, { Marker } from 'react-native-maps';
import { searchLocations, LocationSearchResult } from '../services/locationService';
import { Location, Recommendation, User } from '../types';
import { mockLocations, mockRecommendations, mockUsers } from '../data/mockData';

const { width, height } = Dimensions.get('window');

export default function ExploreLandingScreen() {
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<LocationSearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [mapRegion, setMapRegion] = useState({
    latitude: 40.7128,
    longitude: -74.0060,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  });
  const [isMapExpanded, setIsMapExpanded] = useState(false);
  const [mapAnimation] = useState(new Animated.Value(0));
  const [isRecommendationsExpanded, setIsRecommendationsExpanded] = useState(true);
  const recommendationsAnim = useRef(new Animated.Value(1)).current;

  // Mock friends' recent trips
  const mockFriendsTrips = [
    {
      id: '1',
      user: mockUsers[0],
      location: 'Paris, France',
      image: 'https://images.unsplash.com/photo-1502602898534-861d6a3e1b1a?w=400&h=300&fit=crop',
      rating: 4.8,
      timestamp: '2 days ago',
    },
    {
      id: '2',
      user: mockUsers[1],
      location: 'Tokyo, Japan',
      image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400&h=300&fit=crop',
      rating: 4.5,
      timestamp: '1 week ago',
    },
    {
      id: '3',
      user: mockUsers[2],
      location: 'New York, USA',
      image: 'https://images.unsplash.com/photo-1526773622000-3f88f10405ff?w=400&h=300&fit=crop',
      rating: 4.2,
      timestamp: '3 days ago',
    },
  ];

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

  const handleSearch = (text: string) => {
    setSearchQuery(text);
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    setSearchResults([]);
  };

  const handleLocationPress = (location: Location) => {
    (navigation as any).navigate('ExploreLocation', { location });
  };

  const handleSearchResultPress = (result: LocationSearchResult) => {
    const location: Location = {
      id: result.id,
      name: result.name,
      description: result.description,
      image: 'https://images.unsplash.com/photo-1526773622000-3f88f10405ff?w=400&h=300&fit=crop',
      rating: result.rating || 4.5,
      totalRatings: 120,
      tags: [result.type],
      coordinates: result.coordinates,
      address: result.address,
      isBookmarked: false,
      friendRatings: 3,
      images: [],
      reviews: [],
      type: result.type,
    };
    (navigation as any).navigate('ExploreLocation', { location });
  };

  const toggleMapExpansion = () => {
    const toValue = isMapExpanded ? 0 : 1;
    setIsMapExpanded(!isMapExpanded);
    
    Animated.timing(mapAnimation, {
      toValue,
      duration: 300,
      useNativeDriver: false,
    }).start();
  };

  const toggleRecommendations = () => {
    setIsRecommendationsExpanded((prev) => {
      Animated.timing(recommendationsAnim, {
        toValue: prev ? 0 : 1,
        duration: 300,
        useNativeDriver: false,
      }).start();
      return !prev;
    });
  };

  const renderSearchResult = ({ item }: { item: LocationSearchResult }) => (
    <TouchableOpacity style={styles.searchResultItem} onPress={() => handleSearchResultPress(item)}>
      <View style={styles.searchResultContent}>
        <View style={styles.searchResultIcon}>
          <Ionicons name="location-outline" size={20} color="#B36E6F" />
        </View>
        <View style={styles.searchResultDetails}>
          <Text style={styles.searchResultName}>{item.name}</Text>
          <Text style={styles.searchResultAddress}>{item.address}</Text>
          {item.description && (
            <Text style={styles.searchResultDescription}>{item.description}</Text>
          )}
        </View>
      </View>
      <Ionicons name="chevron-forward" size={20} color="#ccc" />
    </TouchableOpacity>
  );

  const renderRecommendationCard = (recommendation: Recommendation) => (
    <TouchableOpacity
      key={recommendation.id}
      style={styles.recommendationCard}
      onPress={() => handleLocationPress(recommendation.location)}
    >
      <Image source={{ uri: recommendation.location.image }} style={styles.recommendationImage} />
      <View style={styles.recommendationContent}>
        <Text style={styles.recommendationName}>{recommendation.location.name}</Text>
        <View style={styles.recommendationRating}>
          <Ionicons name="star" size={12} color="#B36E6F" />
          <Text style={styles.recommendationRatingText}>{recommendation.location.rating}</Text>
          <Text style={styles.recommendationRatingCount}>({recommendation.location.totalRatings})</Text>
        </View>
        <View style={styles.recommendationTags}>
          {recommendation.location.tags.slice(0, 2).map((tag: string, index: number) => (
            <View key={index} style={styles.recommendationTag}>
              <Text style={styles.recommendationTagText}>{tag}</Text>
            </View>
          ))}
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderFriendTrip = ({ item }: { item: any }) => (
    <TouchableOpacity style={styles.friendTripCard}>
      <Image source={{ uri: item.image }} style={styles.friendTripImage} />
      <View style={styles.friendTripContent}>
        <View style={styles.friendTripHeader}>
          <Image source={{ uri: item.user.avatar }} style={styles.friendTripAvatar} />
          <View style={styles.friendTripInfo}>
            <Text style={styles.friendTripName}>{item.user.name}</Text>
            <Text style={styles.friendTripLocation}>{item.location}</Text>
          </View>
        </View>
        <View style={styles.friendTripRating}>
          <Ionicons name="star" size={12} color="#B36E6F" />
          <Text style={styles.friendTripRatingText}>{item.rating}</Text>
          <Text style={styles.friendTripTimestamp}>{item.timestamp}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const filteredRecommendations = mockRecommendations.slice(0, 6);

  return (
    <SafeAreaView style={styles.container}>
      {/* Floating Search Bar */}
      <View style={styles.floatingSearchContainer}>
        <View style={styles.searchInputContainer}>
          <Ionicons name="search" size={20} color="#666" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search places worldwide..."
            placeholderTextColor="#999"
            value={searchQuery}
            onChangeText={handleSearch}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={handleClearSearch} style={styles.clearButton}>
              <Ionicons name="close-circle" size={20} color="#666" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Interactive Map */}
      <Animated.View 
        style={[
          styles.mapContainer,
          {
            height: mapAnimation.interpolate({
              inputRange: [0, 1],
              outputRange: [height * 0.45, height],
            }),
          },
        ]}
      >
        <MapView
          style={styles.map}
          region={mapRegion}
          onRegionChangeComplete={setMapRegion}
          showsUserLocation={true}
          showsMyLocationButton={true}
        >
          {mockLocations.map((location) => (
            <Marker
              key={location.id}
              coordinate={location.coordinates}
              title={location.name}
              description={location.description}
              pinColor="#B36E6F"
              onPress={() => handleLocationPress(location)}
            />
          ))}
        </MapView>
        
        {/* Map Expansion Button - always visible at top of content area */}
        <TouchableOpacity
          style={{
            position: 'absolute',
            top: isMapExpanded ? 40 : height * 0.45 - 28, // 40 when expanded, just above content when not
            left: (width - 60) / 2,
            zIndex: 100, // Ensure always on top
            backgroundColor: '#fff',
            borderRadius: 30,
            width: 60,
            height: 60,
            justifyContent: 'center',
            alignItems: 'center',
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 8 },
            shadowOpacity: 0.15,
            shadowRadius: 16,
            elevation: 20,
            borderWidth: 2,
            borderColor: '#eee', // Subtle border for visibility
          }}
          pointerEvents="auto"
          onPress={toggleMapExpansion}
        >
          <Ionicons
            name={isMapExpanded ? 'chevron-down' : 'chevron-up'}
            size={28}
            color="#B36E6F"
          />
        </TouchableOpacity>
        
        {/* Map Minimize Button (when expanded) */}
        {isMapExpanded && (
          <TouchableOpacity style={styles.mapMinimizeButton} onPress={toggleMapExpansion}>
            <Ionicons name="chevron-down" size={24} color="#B36E6F" />
          </TouchableOpacity>
        )}
      </Animated.View>

      {/* Search Results */}
      {searchQuery.length > 0 && (
        <View style={styles.searchResultsContainer}>
          {isLoading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#B36E6F" />
              <Text style={styles.loadingText}>Searching...</Text>
            </View>
          ) : searchResults.length > 0 ? (
            <FlatList
              data={searchResults}
              renderItem={renderSearchResult}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
              style={styles.searchResultsList}
            />
          ) : (
            <View style={styles.noResultsContainer}>
              <Ionicons name="search-outline" size={48} color="#ccc" />
              <Text style={styles.noResultsText}>No places found</Text>
              <Text style={styles.noResultsSubtext}>Try a different search term</Text>
            </View>
          )}
        </View>
      )}

      {/* Content Sections - only show when map is not expanded */}
      {searchQuery.length === 0 && !isMapExpanded && (
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Arrow above Recommendations for You */}
          <View style={{ alignItems: 'center', marginTop: -30, marginBottom: 4 }}>
            <TouchableOpacity
              style={{
                backgroundColor: '#fff',
                borderRadius: 30,
                width: 60,
                height: 60,
                justifyContent: 'center',
                alignItems: 'center',
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 8 },
                shadowOpacity: 0.15,
                shadowRadius: 16,
                elevation: 20,
                borderWidth: 2,
                borderColor: '#eee',
              }}
              pointerEvents="auto"
              onPress={toggleMapExpansion}
            >
              <Ionicons
                name={'chevron-up'}
                size={28}
                color="#B36E6F"
              />
            </TouchableOpacity>
          </View>
          {/* Recommendations Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Recommendations for You</Text>
            <View style={styles.gridContainer}>
              {filteredRecommendations.map(renderRecommendationCard)}
            </View>
          </View>
          {/* Friends' Recent Trips Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Friends' Recent Trips</Text>
            <FlatList
              data={mockFriendsTrips}
              renderItem={renderFriendTrip}
              keyExtractor={(item) => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.friendsTripsList}
            />
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  floatingSearchContainer: {
    position: 'absolute',
    top: 80, // Lowered for iPhone notch
    left: 20,
    right: 20,
    zIndex: 10,
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 24, // Reduced from 30
    paddingHorizontal: 14, // Reduced from 20
    paddingVertical: 8, // Reduced from 16
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 }, // Reduced shadow
    shadowOpacity: 0.10,
    shadowRadius: 8,
    elevation: 6,
    borderWidth: 1,
    borderColor: '#f8f8f8',
  },
  searchIcon: {
    marginRight: 8, // Reduced from 12
  },
  searchInput: {
    flex: 1,
    fontSize: 15, // Slightly smaller
    color: '#000',
    fontFamily: 'Poppins-Medium',
    paddingVertical: 0, // Remove extra vertical padding
  },
  clearButton: {
    padding: 2, // Reduced from 4
  },
  mapContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: -1,
  },
  map: {
    width: '100%',
    height: '100%',
  },
  mapExpandButton: {
    position: 'absolute',
    bottom: 30,
    left: (width - 60) / 2,
    backgroundColor: '#fff',
    borderRadius: 30,
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 12,
  },
  searchResultsContainer: {
    position: 'absolute',
    top: 140,
    left: 20,
    right: 20,
    maxHeight: 450,
    backgroundColor: '#fff',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 12,
    zIndex: 10,
  },
  loadingContainer: {
    padding: 30,
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#666',
    fontFamily: 'Poppins-Medium',
  },
  noResultsContainer: {
    padding: 40,
    alignItems: 'center',
  },
  noResultsText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#666',
    marginTop: 16,
    fontFamily: 'Poppins-Bold',
  },
  noResultsSubtext: {
    fontSize: 14,
    color: '#999',
    marginTop: 8,
    fontFamily: 'Poppins-Light',
  },
  searchResultsList: {
    maxHeight: 400,
  },
  searchResultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f5f5f5',
  },
  searchResultContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchResultIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#f8f8f8',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  searchResultDetails: {
    flex: 1,
  },
  searchResultName: {
    fontSize: 16,
    fontFamily: 'Poppins-Bold',
    color: '#000',
    marginBottom: 6,
  },
  searchResultAddress: {
    fontSize: 14,
    fontFamily: 'Poppins-Light',
    color: '#666',
    marginBottom: 4,
  },
  searchResultDescription: {
    fontSize: 12,
    color: '#999',
    fontFamily: 'Poppins-Light',
  },
  content: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
    marginTop: 100, // Lowered to match new search bar position
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 22,
    fontFamily: 'Poppins-Bold',
    color: '#000',
    marginBottom: 20,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  recommendationCard: {
    width: (width - 60) / 2,
    backgroundColor: '#fff',
    borderRadius: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 6,
    borderWidth: 1,
    borderColor: '#f8f8f8',
  },
  recommendationImage: {
    width: '100%',
    height: 140,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  recommendationContent: {
    padding: 16,
  },
  recommendationName: {
    fontSize: 16,
    fontFamily: 'Poppins-Bold',
    color: '#000',
    marginBottom: 12,
  },
  recommendationRating: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  recommendationRatingText: {
    fontSize: 14,
    color: '#000',
    marginLeft: 6,
    fontFamily: 'Poppins-Medium',
  },
  recommendationRatingCount: {
    fontSize: 14,
    color: '#666',
    marginLeft: 6,
    fontFamily: 'Poppins-Light',
  },
  recommendationTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  recommendationTag: {
    backgroundColor: '#f0f0f0',
    borderRadius: 12,
    paddingVertical: 6,
    paddingHorizontal: 10,
    marginRight: 8,
    marginBottom: 8,
  },
  recommendationTagText: {
    fontSize: 11,
    color: '#666',
    fontFamily: 'Poppins-Medium',
  },
  friendTripCard: {
    width: width * 0.85,
    backgroundColor: '#fff',
    borderRadius: 16,
    marginRight: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 6,
    borderWidth: 1,
    borderColor: '#f8f8f8',
  },
  friendTripImage: {
    width: '100%',
    height: 140,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  friendTripContent: {
    padding: 16,
  },
  friendTripHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  friendTripAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 12,
  },
  friendTripInfo: {
    flex: 1,
  },
  friendTripName: {
    fontSize: 16,
    fontFamily: 'Poppins-Bold',
    color: '#000',
  },
  friendTripLocation: {
    fontSize: 14,
    fontFamily: 'Poppins-Light',
    color: '#666',
  },
  friendTripRating: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  friendTripRatingText: {
    fontSize: 14,
    color: '#000',
    marginLeft: 6,
    fontFamily: 'Poppins-Medium',
  },
  friendTripTimestamp: {
    fontSize: 12,
    color: '#999',
    marginLeft: 12,
    fontFamily: 'Poppins-Light',
  },
  friendsTripsList: {
    paddingVertical: 10,
  },
  mapMinimizeButton: {
    position: 'absolute',
    bottom: 100,
    left: (width - 60) / 2,
    backgroundColor: '#fff',
    borderRadius: 30,
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 12,
  },
}); 