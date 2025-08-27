import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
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

export default function PlanDetailScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { location }: { location: any } = route.params as any;

  const [tripName, setTripName] = useState('Chengdu Trip!!!');
  const [startDate, setStartDate] = useState('Sat, July 5 - Sat July 12');
  const [endDate, setEndDate] = useState('Sat July 12');
  const [tripMembers, setTripMembers] = useState([mockUsers[0], mockUsers[1], mockUsers[2]]);

  // Default coordinates for Chengdu, Sichuan, China
  const mapRegion = {
    latitude: 30.5728,
    longitude: 104.0668,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  };

  const handleDatePress = () => {
    (navigation as any).navigate('PlanCalendar', {
      startDate: startDate,
      endDate: endDate,
      onDateSelect: (start: string, end: string) => {
        setStartDate(start);
        setEndDate(end);
      }
    });
  };

  const handleMembersPress = () => {
    (navigation as any).navigate('PlanFriendSearch');
  };

  const handleDoneEditing = () => {
    (navigation as any).navigate('PlanOverview', { 
      trip: {
        id: 'new-trip',
        name: tripName,
        location: location.name,
        startDate: startDate,
        endDate: endDate,
        image: location.image || 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400&h=300&fit=crop',
        isCompleted: false,
      }
    });
  };

  const renderMemberAvatar = (member: any, index: number) => (
    <View key={member.id} style={[styles.memberAvatar, { zIndex: tripMembers.length - index }]}>
      <Image source={{ uri: member.avatar }} style={styles.avatarImage} />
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
            title={location.name}
            description={location.description}
            pinColor="#B36E6F"
          />
        </MapView>
      </View>

      {/* Scrollable Content */}
      <ScrollView 
        style={styles.scrollContainer}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Trip Name */}
        <View style={styles.inputSection}>
          <Text style={styles.sectionLabel}>Trip Name</Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              value={tripName}
              onChangeText={setTripName}
              placeholder="Enter trip name"
            />
            <TouchableOpacity style={styles.editButton}>
              <Ionicons name="create-outline" size={20} color="#B36E6F" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Location */}
        <View style={styles.inputSection}>
          <Text style={styles.sectionLabel}>Location</Text>
          <View style={styles.inputContainer}>
            <Text style={styles.locationText}>{location.name}</Text>
            <TouchableOpacity style={styles.editButton}>
              <Ionicons name="location-outline" size={20} color="#B36E6F" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Dates */}
        <View style={styles.inputSection}>
          <Text style={styles.sectionLabel}>Dates</Text>
          <TouchableOpacity style={styles.inputContainer} onPress={handleDatePress}>
            <Text style={styles.input}>{startDate} - {endDate}</Text>
            <TouchableOpacity style={styles.editButton}>
              <Ionicons name="calendar-outline" size={20} color="#B36E6F" />
            </TouchableOpacity>
          </TouchableOpacity>
        </View>

        {/* Trip Members */}
        <View style={styles.inputSection}>
          <Text style={styles.sectionLabel}>Trip members</Text>
          <View style={styles.membersContainer}>
            <View style={styles.membersList}>
              {tripMembers.map((member, index) => renderMemberAvatar(member, index))}
            </View>
            <TouchableOpacity style={styles.editButton} onPress={handleMembersPress}>
              <Ionicons name="add-circle-outline" size={20} color="#B36E6F" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Done Editing Button */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.doneButton} onPress={handleDoneEditing}>
            <Text style={styles.doneButtonText}>Done editing</Text>
          </TouchableOpacity>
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
  scrollContainer: {
    flex: 1,
    marginTop: height * 0.35,
  },
  scrollContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 18,
    paddingBottom: 100, // Extra padding for bottom navigation
  },
  inputSection: {
    marginBottom: 24,
  },
  sectionLabel: {
    fontSize: 18,
    fontWeight: '500',
    color: '#000',
    marginBottom: 8,
    marginLeft: 5,
  },
  inputContainer: {
    backgroundColor: 'rgba(255,255,255,0.24)',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5e5e5',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#000',
  },
  locationText: {
    flex: 1,
    fontSize: 16,
    color: '#000',
  },
  editButton: {
    padding: 4,
  },
  membersContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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
  buttonContainer: {
    padding: 20,
    backgroundColor: '#fff',
  },
  doneButton: {
    backgroundColor: '#B36E6F',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  doneButtonText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '600',
  },
}); 