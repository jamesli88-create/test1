import React from 'react';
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
import { mockTrips } from '../data/mockData';

const { width } = Dimensions.get('window');

export default function PlanHomeScreen() {
  const navigation = useNavigation();

  const handleCreateNewTrip = () => {
    (navigation as any).navigate('PlanMapSearch');
  };

  const handleTripPress = (trip: any) => {
    (navigation as any).navigate('PlanOverview', { trip });
  };

  const renderTripCard = (trip: any, index: number) => (
    <TouchableOpacity
      key={trip.id}
      style={styles.tripCard}
      onPress={() => handleTripPress(trip)}
    >
      <Image source={{ uri: trip.image }} style={styles.tripImage} />
      <View style={styles.tripInfo}>
        <Text style={styles.tripName}>{trip.name}</Text>
        <Text style={styles.tripLocation}>{trip.location}</Text>
      </View>
    </TouchableOpacity>
  );

  const existingTrips = mockTrips.filter(trip => !trip.isCompleted);
  const completedTrips = mockTrips.filter(trip => trip.isCompleted);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Your trips</Text>
        </View>

        {/* Create New Trip */}
        <View style={styles.createNewTripSection}>
          <Text style={styles.sectionTitle}>Create new trip</Text>
          <TouchableOpacity style={styles.createNewTripCard} onPress={handleCreateNewTrip}>
            <View style={styles.createNewTripContent}>
              <Ionicons name="add-circle" size={40} color="#B36E6F" />
              <Text style={styles.createNewTripText}>+ Create new trip</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Existing Plans */}
        {existingTrips.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Existing plans</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.cardsContainer}>
              {existingTrips.map((trip, index) => renderTripCard(trip, index))}
            </ScrollView>
          </View>
        )}

        {/* Completed Plans */}
        {completedTrips.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Completed plans</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.cardsContainer}>
              {completedTrips.map((trip, index) => renderTripCard(trip, index))}
            </ScrollView>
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
  content: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 21,
    paddingVertical: 16,
  },
  headerTitle: {
    fontSize: 24,
    fontFamily: 'Poppins-Bold',
    color: '#B36E6F',
  },
  createNewTripSection: {
    paddingHorizontal: 21,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: 'Poppins-Bold',
    color: '#854e4e',
    marginBottom: 12,
    paddingLeft: 21, // Indent to align with "Your trips"
  },
  createNewTripCard: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  createNewTripContent: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 120,
  },
  createNewTripText: {
    fontSize: 16,
    color: '#B36E6F',
    marginTop: 8,
    fontFamily: 'Poppins-Medium',
  },
  section: {
    marginBottom: 24,
  },
  cardsContainer: {
    paddingLeft: 21,
  },
  tripCard: {
    width: 162,
    backgroundColor: '#fff',
    borderRadius: 15,
    marginRight: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    overflow: 'hidden',
  },
  tripImage: {
    width: '100%',
    height: 114,
    borderTopLeftRadius: 13,
    borderTopRightRadius: 13,
  },
  tripInfo: {
    padding: 8,
  },
  tripName: {
    fontSize: 12,
    fontFamily: 'Poppins-Bold',
    color: '#4b2c2c',
    marginBottom: 4,
  },
  tripLocation: {
    fontSize: 10,
    fontFamily: 'Poppins-Light',
    color: '#6f7789',
  },
}); 