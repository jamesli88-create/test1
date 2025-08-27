import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  Dimensions,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { mockUserProfile } from '../data/mockData';
import MapView, { Marker } from 'react-native-maps';
import UserFeedScreen from './UserFeedScreen';

const { width, height } = Dimensions.get('window');

export default function ProfileHomeScreen() {
  const navigation = useNavigation();
  const [activeTab, setActiveTab] = useState<'map' | 'feed'>('map');
  const [profileImage, setProfileImage] = useState(mockUserProfile.avatar);

  const handlePlacesTraveled = () => {
    (navigation as any).navigate('PlacesTraveled');
  };

  const handleBookmarks = () => {
    (navigation as any).navigate('Bookmarks');
  };

  const handleImageUpload = () => {
    Alert.alert(
      'Upload Profile Picture',
      'Choose an option',
      [
        {
          text: 'Camera',
          onPress: () => {
            // Simulate camera capture
            Alert.alert('Camera', 'Camera functionality would be implemented here');
          },
        },
        {
          text: 'Photo Library',
          onPress: () => {
            // Simulate photo library selection
            Alert.alert('Photo Library', 'Photo library functionality would be implemented here');
          },
        },
        {
          text: 'Cancel',
          style: 'cancel',
        },
      ]
    );
  };

  const renderMapView = () => (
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
        {/* User's visited places markers */}
        {mockUserProfile.visitedPlaces.map((place) => (
          <Marker
            key={place.id}
            coordinate={place.location.coordinates}
            title={place.location.name}
            description={place.location.address}
            pinColor="#B36E6F"
          />
        ))}
      </MapView>
    </View>
  );

  const renderFeedView = () => (
    <UserFeedScreen />
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <TouchableOpacity style={styles.profileImageContainer} onPress={handleImageUpload}>
            {profileImage ? (
              <Image source={{ uri: profileImage }} style={styles.profileImage} />
            ) : (
              <View style={styles.profileImagePlaceholder}>
                <Ionicons name="person" size={40} color="#ccc" />
              </View>
            )}
            <View style={styles.uploadOverlay}>
              <Ionicons name="camera" size={16} color="#fff" />
            </View>
          </TouchableOpacity>
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{mockUserProfile.name}</Text>
            <Text style={styles.profileUsername}>@{mockUserProfile.username}</Text>
            <Text style={styles.recentTravel}>
              Most Recently Traveled: {mockUserProfile.mostRecentlyTraveled}
            </Text>
          </View>
        </View>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{mockUserProfile.following}</Text>
            <Text style={styles.statLabel}>Following</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{mockUserProfile.followers}</Text>
            <Text style={styles.statLabel}>Followers</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{mockUserProfile.placesVisited}</Text>
            <Text style={styles.statLabel}>Places visited</Text>
          </View>
        </View>

        {/* Navigation Buttons */}
        <View style={styles.navigationButtons}>
          <TouchableOpacity style={styles.navButton} onPress={handlePlacesTraveled}>
            <Ionicons name="location" size={20} color="#121212" />
            <Text style={styles.navButtonText}>Places Traveled</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navButton} onPress={handleBookmarks}>
            <Ionicons name="bookmark" size={20} color="#121212" />
            <Text style={styles.navButtonText}>Bookmarks</Text>
          </TouchableOpacity>
        </View>

        {/* Tab Selector */}
        <View style={styles.tabSelector}>
          <TouchableOpacity
            style={[styles.tabButton, activeTab === 'map' && styles.activeTabButton]}
            onPress={() => setActiveTab('map')}
          >
            <Text style={[styles.tabButtonText, activeTab === 'map' && styles.activeTabButtonText]}>Map</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tabButton, activeTab === 'feed' && styles.activeTabButton]}
            onPress={() => setActiveTab('feed')}
          >
            <Text style={[styles.tabButtonText, activeTab === 'feed' && styles.activeTabButtonText]}>My Feed</Text>
          </TouchableOpacity>
        </View>

        {/* Content Area */}
        <View style={styles.contentArea}>
          {activeTab === 'map' ? renderMapView() : renderFeedView()}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f6f6',
  },
  content: {
    flex: 1,
  },
  profileHeader: {
    backgroundColor: '#fff',
    padding: 16,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#e3e3e3',
  },
  profileImageContainer: {
    position: 'relative',
    width: 125,
    height: 125,
    borderRadius: 62.5,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  profileImage: {
    width: '100%',
    height: '100%',
    borderRadius: 62.5,
  },
  profileImagePlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    borderRadius: 62.5,
  },
  uploadOverlay: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#B36E6F',
    borderRadius: 15,
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  },
  profileInfo: {
    alignItems: 'center',
  },
  profileName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#B36E6F',
    marginBottom: 4,
  },
  profileUsername: {
    fontSize: 14,
    color: '#888888',
    marginBottom: 8,
  },
  recentTravel: {
    fontSize: 16,
    color: '#854e4e',
    textAlign: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e3e3e3',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#B36E6F',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    color: '#121212',
    fontWeight: '500',
  },
  navigationButtons: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e3e3e3',
  },
  navButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  navButtonText: {
    fontSize: 14,
    color: '#121212',
    marginLeft: 8,
    fontWeight: '400',
  },
  tabSelector: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e3e3e3',
  },
  tabButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    height: 28,
    justifyContent: 'center',
  },
  activeTabButton: {
    borderBottomWidth: 2,
    borderBottomColor: '#B36E6F',
  },
  tabButtonText: {
    fontSize: 16,
    color: '#aeabab',
    fontWeight: '500',
  },
  activeTabButtonText: {
    color: '#B36E6F',
    fontWeight: '500',
  },
  contentArea: {
    flex: 1,
  },
  mapContainer: {
    height: 400,
  },
  map: {
    flex: 1,
  },
}); 