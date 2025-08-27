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
import { useNavigation, useRoute } from '@react-navigation/native';
import MapView, { Marker } from 'react-native-maps';
import { mockUsers, mockUserProfile } from '../data/mockData';

const { width, height } = Dimensions.get('window');

export default function FriendProfileScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  
  // Get friend data from route params, with fallback to first mock user
  const routeParams = route.params as any || {};
  const { friend = mockUsers[0] } = routeParams;

  const [activeTab, setActiveTab] = useState<'posts' | 'places'>('posts');

  // Mock data for friend's profile
  const friendProfile = {
    ...mockUserProfile,
    name: friend.name,
    username: friend.username,
    avatar: friend.avatar,
    mostRecentlyTraveled: 'Brazil',
    following: 32,
    followers: 28,
    placesVisited: 6,
    visitedPlaces: [
      {
        id: '1',
        name: 'Rio de Janeiro',
        country: 'Brazil',
        image: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=200&h=200&fit=crop',
        coordinates: { latitude: -22.9068, longitude: -43.1729 },
      },
      {
        id: '2',
        name: 'São Paulo',
        country: 'Brazil',
        image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=200&h=200&fit=crop',
        coordinates: { latitude: -23.5505, longitude: -46.6333 },
      },
      {
        id: '3',
        name: 'Salvador',
        country: 'Brazil',
        image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=200&h=200&fit=crop',
        coordinates: { latitude: -12.9716, longitude: -38.5011 },
      },
    ],
  };

  const mapRegion = {
    latitude: -22.9068,
    longitude: -43.1729,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  };

  const handleBackPress = () => {
    navigation.goBack();
  };

  const handleFollowPress = () => {
    // Toggle follow state
    console.log('Follow/Unfollow pressed');
  };

  const handleMessagePress = () => {
    // Navigate to chat
    console.log('Message pressed');
  };

  const renderVisitedPlace = (place: any) => (
    <TouchableOpacity key={place.id} style={styles.placeCard}>
      <Image source={{ uri: place.image }} style={styles.placeImage} />
      <View style={styles.placeInfo}>
        <Text style={styles.placeName}>{place.name}</Text>
        <Text style={styles.placeCountry}>{place.country}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBackPress}>
          <Ionicons name="chevron-back" size={24} color="#000" />
        </TouchableOpacity>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.messageButton} onPress={handleMessagePress}>
            <Ionicons name="chatbubble-outline" size={20} color="#B36E6F" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.moreButton}>
            <Ionicons name="ellipsis-horizontal" size={20} color="#000" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Profile Info */}
        <View style={styles.profileSection}>
          <Image source={{ uri: friendProfile.avatar }} style={styles.profileAvatar} />
          <Text style={styles.profileName}>{friendProfile.name}</Text>
          <Text style={styles.profileUsername}>@{friendProfile.username}</Text>
          
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{friendProfile.placesVisited}</Text>
              <Text style={styles.statLabel}>Places</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{friendProfile.followers}</Text>
              <Text style={styles.statLabel}>Followers</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{friendProfile.following}</Text>
              <Text style={styles.statLabel}>Following</Text>
            </View>
          </View>

          <View style={styles.actionButtons}>
            <TouchableOpacity style={styles.followButton} onPress={handleFollowPress}>
              <Text style={styles.followButtonText}>Follow</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.recentTravel}>
            <Text style={styles.recentTravelLabel}>Most recently traveled to</Text>
            <Text style={styles.recentTravelLocation}>{friendProfile.mostRecentlyTraveled}</Text>
          </View>
        </View>

        {/* Tab Selector */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tabButton, activeTab === 'posts' && styles.activeTab]}
            onPress={() => setActiveTab('posts')}
          >
            <Text style={[styles.tabText, activeTab === 'posts' && styles.activeTabText]}>
              Posts
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tabButton, activeTab === 'places' && styles.activeTab]}
            onPress={() => setActiveTab('places')}
          >
            <Text style={[styles.tabText, activeTab === 'places' && styles.activeTabText]}>
              Places
            </Text>
          </TouchableOpacity>
        </View>

        {/* Tab Content */}
        {activeTab === 'posts' ? (
          <View style={styles.postsContainer}>
            <Text style={styles.emptyText}>No posts yet</Text>
          </View>
        ) : (
          <View style={styles.placesContainer}>
            {/* Map */}
            <View style={styles.mapContainer}>
              <MapView
                style={styles.map}
                initialRegion={mapRegion}
                showsUserLocation={false}
                showsMyLocationButton={false}
                showsCompass={false}
                showsScale={false}
                showsBuildings={false}
                showsTraffic={false}
                showsIndoors={false}
                rotateEnabled={false}
                scrollEnabled={false}
                zoomEnabled={false}
                pitchEnabled={false}
              >
                {friendProfile.visitedPlaces.map((place) => (
                  <Marker
                    key={place.id}
                    coordinate={place.coordinates}
                    title={place.name}
                    description={place.country}
                    pinColor="#B36E6F"
                  />
                ))}
              </MapView>
            </View>

            {/* Places List */}
            <View style={styles.placesList}>
              <Text style={styles.placesTitle}>Places Traveled</Text>
              {friendProfile.visitedPlaces.map(renderVisitedPlace)}
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f6f6',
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
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  messageButton: {
    padding: 8,
    marginRight: 8,
  },
  moreButton: {
    padding: 8,
  },
  content: {
    flex: 1,
  },
  profileSection: {
    backgroundColor: '#fff',
    padding: 20,
    alignItems: 'center',
  },
  profileAvatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 16,
  },
  profileName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 4,
  },
  profileUsername: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
  },
  statsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: '#e0e0e0',
    marginHorizontal: 20,
  },
  actionButtons: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  followButton: {
    backgroundColor: '#B36E6F',
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 20,
  },
  followButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  recentTravel: {
    alignItems: 'center',
  },
  recentTravelLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  recentTravelLocation: {
    fontSize: 16,
    fontWeight: '600',
    color: '#B36E6F',
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    marginTop: 1,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 16,
    alignItems: 'center',
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: '#B36E6F',
  },
  tabText: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },
  activeTabText: {
    color: '#B36E6F',
    fontWeight: '600',
  },
  postsContainer: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
  },
  placesContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
  mapContainer: {
    height: 200,
    marginBottom: 20,
  },
  map: {
    width: '100%',
    height: '100%',
  },
  placesList: {
    padding: 20,
  },
  placesTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
    marginBottom: 16,
  },
  placeCard: {
    flexDirection: 'row',
    backgroundColor: '#f8f8f8',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
  placeImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 12,
  },
  placeInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  placeName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 2,
  },
  placeCountry: {
    fontSize: 14,
    color: '#666',
  },
}); 