import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import MapView, { Marker } from 'react-native-maps';

const { width, height } = Dimensions.get('window');

export default function PlanSelectLocationScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { location }: { location: any } = route.params as any;

  // Use the location coordinates or default to Chengdu
  const mapRegion = {
    latitude: location?.coordinates?.latitude || 30.5728,
    longitude: location?.coordinates?.longitude || 104.0668,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  };

  const handleCreatePlan = () => {
    (navigation as any).navigate('PlanDetail', { location });
  };

  return (
    <SafeAreaView style={styles.container}>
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

      {/* Content */}
      <View style={styles.content}>
        <View style={styles.locationInfo}>
          <Text style={styles.locationName}>{location.name}</Text>
          <Text style={styles.locationDescription}>{location.description}</Text>
        </View>

        <TouchableOpacity style={styles.createPlanButton} onPress={handleCreatePlan}>
          <Text style={styles.createPlanButtonText}>Create Plan</Text>
        </TouchableOpacity>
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
    flex: 1,
  },
  map: {
    width: '100%',
    height: '100%',
  },
  content: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
  },
  locationInfo: {
    marginBottom: 20,
  },
  locationName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 8,
  },
  locationDescription: {
    fontSize: 16,
    color: '#666',
  },
  createPlanButton: {
    backgroundColor: '#B36E6F',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  createPlanButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
}); 