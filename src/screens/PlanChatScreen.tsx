import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Image,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { mockUsers } from '../data/mockData';
import MapView, { Marker } from 'react-native-maps';

const { width, height } = Dimensions.get('window');

export default function PlanChatScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { trip }: { trip: any } = route.params as any;

  const [message, setMessage] = useState('Looks cool!');
  const [messages] = useState([
    {
      id: '1',
      user: mockUsers[1],
      text: 'Any ideas??',
      timestamp: '11:35 AM',
    },
    {
      id: '2',
      user: mockUsers[0],
      text: 'What about here',
      timestamp: '11:35 AM',
      image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400&h=300&fit=crop',
    },
  ]);

  // Default coordinates for Chengdu, Sichuan, China
  const mapRegion = {
    latitude: 30.5728,
    longitude: 104.0668,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  };

  const renderMessage = (msg: any) => (
    <View key={msg.id} style={styles.messageContainer}>
      <Image source={{ uri: msg.user.avatar }} style={styles.messageAvatar} />
      <View style={styles.messageContent}>
        <Text style={styles.messageName}>{msg.user.name}</Text>
        <View style={styles.messageBubble}>
          <Text style={styles.messageText}>{msg.text}</Text>
        </View>
        {msg.image && (
          <Image source={{ uri: msg.image }} style={styles.messageImage} />
        )}
        <Text style={styles.messageTimestamp}>{msg.timestamp}</Text>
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
        <View style={styles.mapOverlay} />
      </View>

      {/* Chat Container */}
      <View style={styles.chatContainer}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color="#000" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{trip.name} (3)</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Messages */}
        <ScrollView style={styles.messagesContainer} showsVerticalScrollIndicator={false}>
          {messages.map(renderMessage)}
        </ScrollView>

        {/* Input */}
        <View style={styles.inputContainer}>
          <View style={styles.inputField}>
            <TextInput
              style={styles.textInput}
              value={message}
              onChangeText={setMessage}
              placeholder="Type a message..."
              multiline
            />
            <TouchableOpacity style={styles.emojiButton}>
              <Ionicons name="happy-outline" size={20} color="#666" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.photoButton}>
              <Ionicons name="camera-outline" size={20} color="#666" />
            </TouchableOpacity>
          </View>
        </View>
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
  mapOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(174,174,174,0.5)',
  },
  chatContainer: {
    flex: 1,
    backgroundColor: '#fff',
    marginTop: 32,
    marginHorizontal: 19,
    marginBottom: 32,
    borderRadius: 18,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '500',
    color: '#000',
  },
  placeholder: {
    width: 32,
  },
  messagesContainer: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  messageContainer: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  messageAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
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
  messageContent: {
    flex: 1,
  },
  messageName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#000',
    marginBottom: 4,
  },
  messageBubble: {
    backgroundColor: '#f8f8f8',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 4,
    maxWidth: '80%',
  },
  messageText: {
    fontSize: 12,
    color: '#000',
  },
  messageImage: {
    width: 194,
    height: 200,
    borderRadius: 8,
    marginBottom: 4,
  },
  messageTimestamp: {
    fontSize: 12,
    color: '#7d7d7d',
    alignSelf: 'flex-end',
  },
  inputContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  inputField: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f8f8',
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  textInput: {
    flex: 1,
    fontSize: 14,
    color: '#000',
    maxHeight: 80,
  },
  emojiButton: {
    padding: 4,
    marginLeft: 8,
  },
  photoButton: {
    padding: 4,
    marginLeft: 8,
  },
}); 