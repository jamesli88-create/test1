import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
  Modal,
  FlatList,
  PanResponder,
  Animated,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import MapView, { Marker } from 'react-native-maps';
import { Location } from '../types';

const { width, height } = Dimensions.get('window');

export default function ExploreLocationScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { location }: { location: Location } = route.params as any;
  
  const [isBookmarked, setIsBookmarked] = useState(location.isBookmarked);
  const [userRating, setUserRating] = useState(location.userRating);
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [rating, setRating] = useState(5);
  const [locationPhotos, setLocationPhotos] = useState<string[]>([]);
  const [isLoadingPhotos, setIsLoadingPhotos] = useState(true);

  // Animated value for slider
  const sliderWidth = width - 80;
  const animatedValue = new Animated.Value((rating / 10) * sliderWidth);

  // PanResponder for slider interaction
  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    onPanResponderGrant: (evt) => {
      // Handle touch start
    },
    onPanResponderMove: (evt, gestureState) => {
      const newPosition = Math.max(0, Math.min(sliderWidth, gestureState.moveX - 40));
      const newRating = Math.round((newPosition / sliderWidth) * 10 * 10) / 10; // Round to 1 decimal
      setRating(newRating);
      Animated.timing(animatedValue, {
        toValue: newPosition,
        duration: 0,
        useNativeDriver: false,
      }).start();
    },
    onPanResponderRelease: () => {
      // Handle touch end
    },
  });

  // Fetch location photos from API
  useEffect(() => {
    fetchLocationPhotos();
  }, []);

  const fetchLocationPhotos = async () => {
    setIsLoadingPhotos(true);
    try {
      // Try to fetch photos from Unsplash API (requires API key)
      // For now, we'll use a fallback system with curated photos based on location type
      const locationType = location.type || 'attraction';
      const locationName = location.name.toLowerCase();
      
      // Curated photo sets based on location type
      const photoSets: { [key: string]: string[] } = {
        restaurant: [
          'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=400&h=300&fit=crop',
        ],
        hotel: [
          'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400&h=300&fit=crop',
        ],
        attraction: [
          'https://images.unsplash.com/photo-1526773622000-3f88f10405ff?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
        ],
        cafe: [
          'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=400&h=300&fit=crop',
        ],
        bar: [
          'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&h=300&fit=crop',
        ],
        shopping: [
          'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop',
        ],
        other: [
          'https://images.unsplash.com/photo-1526773622000-3f88f10405ff?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
        ],
      };

      // Select photos based on location type
      const selectedPhotos = photoSets[locationType] || photoSets.other;
      
      // Add some variety by shuffling the photos
      const shuffledPhotos = selectedPhotos.sort(() => Math.random() - 0.5);
      
      setLocationPhotos(shuffledPhotos);
    } catch (error) {
      console.error('Error fetching photos:', error);
      // Fallback to generic photos
      setLocationPhotos([
        'https://images.unsplash.com/photo-1526773622000-3f88f10405ff?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
      ]);
    } finally {
      setIsLoadingPhotos(false);
    }
  };

  const handleBookmarkToggle = () => {
    setIsBookmarked(!isBookmarked);
  };

  const handleRatingPress = () => {
    setShowRatingModal(true);
  };

  const handleRatingSubmit = () => {
    setUserRating(rating);
    setShowRatingModal(false);
  };

  const renderPhoto = ({ item }: { item: string }) => (
    <Image source={{ uri: item }} style={styles.photoItem} />
  );

  const renderRatingSlider = () => {
    return (
      <View style={styles.ratingSliderContainer}>
        <Text style={styles.ratingSliderLabel}>Rate this place</Text>
        <View style={styles.sliderContainer}>
          <View style={styles.sliderTrack}>
            <Animated.View 
              style={[
                styles.sliderFill, 
                { width: animatedValue }
              ]} 
            />
            <Animated.View 
              style={[
                styles.sliderThumb, 
                { 
                  left: Animated.subtract(animatedValue, 12),
                  transform: [{ scale: 1.1 }]
                }
              ]} 
              {...panResponder.panHandlers}
            />
          </View>
          <View style={styles.sliderLabels}>
            <Text style={styles.sliderLabel}>0</Text>
            <Text style={styles.sliderLabel}>10</Text>
          </View>
          <Text style={styles.ratingSliderValue}>{rating.toFixed(1)}</Text>
        </View>
      </View>
    );
  };

  const renderRatingModal = () => (
    <Modal
      visible={showRatingModal}
      transparent={true}
      animationType="slide"
      onRequestClose={() => setShowRatingModal(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Rate this place</Text>
            <TouchableOpacity onPress={() => setShowRatingModal(false)}>
              <Ionicons name="close" size={24} color="#000" />
            </TouchableOpacity>
          </View>
          
          <ScrollView style={styles.ratingScrollView}>
            {renderRatingSlider()}
          </ScrollView>
          
          <View style={styles.modalActions}>
            <TouchableOpacity
              style={styles.submitButton}
              onPress={handleRatingSubmit}
            >
              <Text style={styles.submitButtonText}>Submit Rating</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{location.name}</Text>
        <TouchableOpacity style={styles.bookmarkButton} onPress={handleBookmarkToggle}>
          <Ionicons
            name={isBookmarked ? "bookmark" : "bookmark-outline"}
            size={24}
            color={isBookmarked ? "#B36E6F" : "#000"}
          />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Map Section */}
        <View style={styles.mapSection}>
          <MapView
            style={styles.map}
            initialRegion={{
              latitude: location.coordinates.latitude,
              longitude: location.coordinates.longitude,
              latitudeDelta: 0.01,
              longitudeDelta: 0.01,
            }}
            scrollEnabled={false}
            zoomEnabled={false}
            rotateEnabled={false}
            pitchEnabled={false}
          >
            <Marker
              coordinate={location.coordinates}
              title={location.name}
              description={location.description}
              pinColor="#B36E6F"
            />
          </MapView>
        </View>

        {/* Location Info */}
        <View style={styles.locationInfo}>
          <Text style={styles.locationName}>{location.name}</Text>
          <Text style={styles.locationAddress}>{location.address}</Text>
          <Text style={styles.locationDescription}>{location.description}</Text>
        </View>

        {/* Ratings Section */}
        <View style={styles.ratingsSection}>
          <View style={styles.ratingRow}>
            <View style={styles.ratingItem}>
              <Text style={styles.ratingLabel}>General Rating</Text>
              <View style={styles.ratingStars}>
                <Ionicons name="star" size={16} color="#FFD700" />
                <Text style={styles.ratingText}>{location.rating}</Text>
                <Text style={styles.ratingCount}>({location.totalRatings})</Text>
              </View>
            </View>
            
            <View style={styles.ratingItem}>
              <Text style={styles.ratingLabel}>Your Rating</Text>
              {userRating ? (
                <View style={styles.ratingStars}>
                  <Ionicons name="star" size={16} color="#FFD700" />
                  <Text style={styles.ratingText}>{userRating}</Text>
                </View>
              ) : (
                <TouchableOpacity style={styles.addRatingButton} onPress={handleRatingPress}>
                  <Ionicons name="add" size={16} color="#B36E6F" />
                  <Text style={styles.addRatingText}>Add Rating</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
          
          <View style={styles.friendRatings}>
            <Text style={styles.friendRatingsLabel}>Friends' Ratings</Text>
            <Text style={styles.friendRatingsCount}>{location.friendRatings} friends rated</Text>
          </View>
        </View>

        {/* Photos Section */}
        <View style={styles.photosSection}>
          <Text style={styles.photosTitle}>Photos</Text>
          {isLoadingPhotos ? (
            <View style={styles.photosLoadingContainer}>
              <ActivityIndicator size="large" color="#B36E6F" />
              <Text style={styles.photosLoadingText}>Loading photos...</Text>
            </View>
          ) : locationPhotos.length > 0 ? (
            <FlatList
              data={locationPhotos}
              renderItem={renderPhoto}
              keyExtractor={(item, index) => index.toString()}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.photosList}
            />
          ) : (
            <View style={styles.photosEmptyContainer}>
              <Ionicons name="images-outline" size={48} color="#ccc" />
              <Text style={styles.photosEmptyText}>No photos available</Text>
            </View>
          )}
        </View>

        {/* Minimized Map */}
        <View style={styles.minimizedMapSection}>
          <Text style={styles.minimizedMapTitle}>Location</Text>
          <View style={styles.minimizedMap}>
            <MapView
              style={styles.minimizedMapView}
              initialRegion={{
                latitude: location.coordinates.latitude,
                longitude: location.coordinates.longitude,
                latitudeDelta: 0.02,
                longitudeDelta: 0.02,
              }}
              scrollEnabled={false}
              zoomEnabled={false}
              rotateEnabled={false}
              pitchEnabled={false}
            >
              <Marker
                coordinate={location.coordinates}
                title={location.name}
                description={location.description}
                pinColor="#B36E6F"
              />
            </MapView>
          </View>
        </View>
      </ScrollView>

      {renderRatingModal()}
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
    paddingTop: 12,
    paddingBottom: 8,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
    flex: 1,
    textAlign: 'center',
  },
  bookmarkButton: {
    padding: 8,
  },
  content: {
    flex: 1,
  },
  mapSection: {
    height: 200,
    backgroundColor: '#f0f0f0',
    marginBottom: 16,
  },
  map: {
    width: '100%',
    height: '100%',
  },
  locationInfo: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  locationName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 4,
  },
  locationAddress: {
    fontSize: 16,
    color: '#666',
    marginBottom: 8,
  },
  locationDescription: {
    fontSize: 14,
    color: '#000',
    lineHeight: 22,
  },
  ratingsSection: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    backgroundColor: '#f0f0f0',
    borderRadius: 12,
    marginBottom: 16,
  },
  ratingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  ratingItem: {
    flex: 1,
  },
  ratingLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  ratingStars: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginLeft: 8,
  },
  ratingCount: {
    fontSize: 14,
    color: '#666',
    marginLeft: 4,
  },
  addRatingButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f0f0f0',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  addRatingText: {
    color: '#B36E6F',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 8,
  },
  friendRatings: {
    alignItems: 'center',
  },
  friendRatingsLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  friendRatingsCount: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  photosSection: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  photosTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 12,
  },
  photosList: {
    height: 150,
  },
  photoItem: {
    width: 120,
    height: 100,
    borderRadius: 8,
    marginRight: 12,
  },
  photosLoadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
  },
  photosLoadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
  photosEmptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
  },
  photosEmptyText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
  minimizedMapSection: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  minimizedMapTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 12,
  },
  minimizedMap: {
    height: 100,
    backgroundColor: '#f0f0f0',
    borderRadius: 12,
  },
  minimizedMapView: {
    width: '100%',
    height: '100%',
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    width: '80%',
    alignItems: 'center',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
  },
  ratingScrollView: {
    width: '100%',
    marginBottom: 20,
  },
  ratingSliderContainer: {
    alignItems: 'center',
    marginBottom: 15,
  },
  ratingSliderLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 8,
  },
  sliderContainer: {
    width: '100%',
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  sliderTrack: {
    width: '100%',
    height: 10,
    backgroundColor: '#ccc',
    borderRadius: 5,
    position: 'relative',
  },
  sliderFill: {
    height: '100%',
    backgroundColor: '#B36E6F',
    borderRadius: 5,
    position: 'absolute',
    top: 0,
    left: 0,
  },
  sliderThumb: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#B36E6F',
    position: 'absolute',
    top: -7,
    zIndex: 1,
  },
  sliderLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 10,
  },
  sliderLabel: {
    fontSize: 12,
    color: '#666',
  },
  ratingSliderValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#B36E6F',
  },
  modalActions: {
    width: '100%',
  },
  submitButton: {
    backgroundColor: '#B36E6F',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignItems: 'center',
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
}); 