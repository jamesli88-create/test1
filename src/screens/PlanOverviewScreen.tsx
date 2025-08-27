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
import { mockUsers } from '../data/mockData';
import MapView, { Marker } from 'react-native-maps';

const { width, height } = Dimensions.get('window');

export default function PlanOverviewScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  
  // Provide default values to prevent undefined errors
  const routeParams = route.params as any || {};
  const { trip = {
    name: 'New Trip',
    location: 'Chengdu, Sichuan, China',
    startDate: 'Sat, July 5',
    endDate: 'Sat July 12',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400&h=300&fit=crop',
    isCompleted: false,
  } } = routeParams;

  const [tripMembers] = useState([mockUsers[0], mockUsers[1], mockUsers[2]]);
  const [tripActivities] = useState([
    {
      id: '1',
      user: mockUsers[1],
      type: 'hotel',
      title: 'Elizabeth added a hotel...',
      subtitle: '🏨 Shangri-La Chengdu',
      description: '"I think this could be a good hotel"',
      timestamp: '11:35 AM',
    },
    {
      id: '2',
      user: mockUsers[2],
      type: 'restaurant',
      title: 'Elizabeth added a restaurant...',
      subtitle: '🍴 Silver Pot',
      timestamp: '11:35 AM',
    },
    {
      id: '3',
      user: mockUsers[0],
      type: 'attraction',
      title: 'John added an attraction...',
      subtitle: '📍 Chengdu Research Base of Giant Panda Breeding',
      description: '📅 July 1',
      timestamp: '11:35 AM',
    },
  ]);

  // Default coordinates for Chengdu, Sichuan, China
  const mapRegion = {
    latitude: 30.5728,
    longitude: 104.0668,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  };

  const handleChatPress = () => {
    (navigation as any).navigate('PlanChat', { trip });
  };

  const renderMemberAvatar = (member: any, index: number) => (
    <View key={member.id} style={[styles.memberAvatar, { zIndex: tripMembers.length - index }]}>
      <Image source={{ uri: member.avatar }} style={styles.avatarImage} />
    </View>
  );

  const renderActivity = (activity: any) => (
    <View key={activity.id} style={styles.activityItem}>
      <Image source={{ uri: activity.user.avatar }} style={styles.activityAvatar} />
      <View style={styles.activityContent}>
        <Text style={styles.activityTitle}>{activity.title}</Text>
        <Text style={styles.activitySubtitle}>{activity.subtitle}</Text>
        {activity.description && (
          <Text style={styles.activityDescription}>{activity.description}</Text>
        )}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Interactive Map Background */}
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
          <Marker
            coordinate={{
              latitude: mapRegion.latitude,
              longitude: mapRegion.longitude,
            }}
            title={trip.name}
            description={trip.location}
            pinColor="#B36E6F"
          />
        </MapView>
      </View>

      {/* Content */}
      <View style={styles.content}>
        {/* Trip Header */}
        <View style={styles.tripHeader}>
          <Text style={styles.tripTitle}>{trip.name}</Text>
          <View style={styles.tripInfo}>
            <View style={styles.infoRow}>
              <Ionicons name="location-outline" size={18} color="#000" />
              <Text style={styles.infoText}>{trip.location}</Text>
            </View>
            <View style={styles.infoRow}>
              <Ionicons name="calendar-outline" size={18} color="#000" />
              <Text style={styles.infoText}>{trip.startDate} - {trip.endDate}</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.editButton}>
            <Ionicons name="create-outline" size={20} color="#B36E6F" />
          </TouchableOpacity>
          </View>

          {/* Trip Members */}
          <View style={styles.membersSection}>
            <View style={styles.membersList}>
            {tripMembers.map((member, index) => renderMemberAvatar(member, index))}
          </View>
          <TouchableOpacity style={styles.chatButton} onPress={handleChatPress}>
            <Ionicons name="chatbubble-outline" size={18} color="#fff" />
            <Text style={styles.chatButtonText}>Chat</Text>
          </TouchableOpacity>
        </View>

        {/* Divider */}
        <View style={styles.divider} />

        {/* Trip Activities */}
        <ScrollView style={styles.activitiesContainer} showsVerticalScrollIndicator={false}>
          {tripActivities.map(renderActivity)}
      </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f6f6',
  },
  mapContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: height * 0.4,
  },
  map: {
    width: '100%',
    height: '100%',
  },
  content: {
    flex: 1,
    backgroundColor: '#fcf8f8',
    marginTop: height * 0.35,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
  },
  tripHeader: {
    marginBottom: 20,
  },
  tripTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#854e4e',
    marginBottom: 12,
  },
  tripInfo: {
    marginBottom: 8,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  infoText: {
    fontSize: 18,
    color: '#000',
    marginLeft: 8,
  },
  editButton: {
    position: 'absolute',
    top: 0,
    right: 0,
    padding: 4,
  },
  membersSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  membersList: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  memberAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: '#fff',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    borderRadius: 23,
  },
  chatButton: {
    backgroundColor: '#B36E6F',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  chatButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '500',
    marginLeft: 4,
  },
  divider: {
    height: 1,
    backgroundColor: '#e3e3e3',
    marginVertical: 20,
  },
  activitiesContainer: {
    flex: 1,
  },
  activityItem: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  activityAvatar: {
    width: 62,
    height: 62,
    borderRadius: 31,
    marginRight: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#121212',
    marginBottom: 4,
  },
  activitySubtitle: {
    fontSize: 13,
    color: '#121212',
    marginBottom: 2,
  },
  activityDescription: {
    fontSize: 13,
    color: '#121212',
  },
}); 