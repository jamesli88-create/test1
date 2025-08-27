import React, { useState } from 'react';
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
import MapView, { Marker } from 'react-native-maps';
import { mockUserProfile } from '../data/mockData';
import { VisitedPlace } from '../types';

const { width } = Dimensions.get('window');

export default function PlacesTraveledScreen() {
  const navigation = useNavigation();
  const [selectedPlace, setSelectedPlace] = useState<VisitedPlace | null>(null);

  const handlePlacePress = (place: VisitedPlace) => {
    setSelectedPlace(place);
    // Navigate to location details
    (navigation as any).navigate('ExploreLocation', { 
      location: place.location 
    });
  };

  const renderStars = (rating: number) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Ionicons
          key={i}
          name={i <= rating ? 'star' : 'star-outline'}
          size={16}
          color={i <= rating ? '#FFD700' : '#ccc'}
        />
      );
    }
    return <View style={styles.starsContainer}>{stars}</View>;
  };

  const renderLocationCard = (place: VisitedPlace) => (
    <TouchableOpacity
      key={place.id}
      style={styles.locationCard}
      onPress={() => handlePlacePress(place)}
    >
      <View style={styles.cardHeader}>
        <Text style={styles.locationName}>{place.location.name}</Text>
        <View style={styles.cardActions}>
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="add-circle-outline" size={20} color="#007AFF" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="bookmark-outline" size={20} color="#007AFF" />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.ratingSection}>
        <View style={styles.ratingRow}>
          <Text style={styles.ratingLabel}>Your rating:</Text>
          <Text style={styles.ratingValue}>{place.userRating}/10</Text>
        </View>
        <View style={styles.ratingRow}>
          <Text style={styles.ratingLabel}>Friend rating:</Text>
          <Text style={styles.friendRatingValue}>
            {place.location.friendRatings > 0 ? `${place.location.friendRatings}/10` : 'No ratings'}
          </Text>
        </View>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.photosContainer}>
        {place.photos.map((photo, index) => (
          <Image key={index} source={{ uri: photo }} style={styles.photoThumbnail} />
        ))}
      </ScrollView>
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
        <Text style={styles.headerTitle}>Places Traveled</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Map */}
      <View style={styles.mapContainer}>
        <MapView
          style={styles.map}
          initialRegion={{
            latitude: 40.7128,
            longitude: -74.0060,
            latitudeDelta: 0.0922,
            longitudeDelta: 0.0421,
          }}
        >
          {mockUserProfile.visitedPlaces.map((place) => (
            <Marker
              key={place.id}
              coordinate={place.location.coordinates}
              title={place.location.name}
              description={place.location.address}
              pinColor="#FF3B30"
              onPress={() => handlePlacePress(place)}
            />
          ))}
        </MapView>
      </View>

      {/* Location Cards */}
      <View style={styles.cardsContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {mockUserProfile.visitedPlaces.map(place => renderLocationCard(place))}
        </ScrollView>
      </View>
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
  mapContainer: {
    height: 300,
  },
  map: {
    flex: 1,
  },
  cardsContainer: {
    flex: 1,
    paddingVertical: 16,
  },
  locationCard: {
    width: width * 0.8,
    backgroundColor: '#fff',
    borderRadius: 12,
    marginHorizontal: 8,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  locationName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  cardActions: {
    flexDirection: 'row',
  },
  actionButton: {
    padding: 4,
    marginLeft: 8,
  },
  ratingSection: {
    marginBottom: 12,
  },
  ratingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  ratingLabel: {
    fontSize: 14,
    color: '#666',
  },
  ratingValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FF3B30',
  },
  friendRatingValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#8A2BE2',
  },
  starsContainer: {
    flexDirection: 'row',
    marginTop: 4,
  },
  photosContainer: {
    flexDirection: 'row',
    marginTop: 16,
    alignItems: 'center', // Center images vertically
},
photoThumbnail: {
  width: 180, // Much larger
  height: 180,
  borderRadius: 18,
  marginRight: 16,
  backgroundColor: '#eee',
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.12,
  shadowRadius: 8,
  elevation: 6,
  borderWidth: 2,
  borderColor: '#fff', // Polished border
},
}); 