import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Image,
  ScrollView,
  Dimensions,
  Alert,
  PanResponder,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Location, User } from '../types';

const { width } = Dimensions.get('window');

export default function PostLandingScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
  const [rating, setRating] = useState(5);
  const [images, setImages] = useState<string[]>([]);
  const [description, setDescription] = useState('');
  const [taggedFriends, setTaggedFriends] = useState<User[]>([]);
  
  // Animated value for slider
  const sliderWidth = width - 64;
  const animatedValue = new Animated.Value((rating / 10) * sliderWidth);

  // Handle selected location from SelectLocationScreen
  useEffect(() => {
    const routeParams = route.params as any;
    if (routeParams?.selectedLocation) {
      setSelectedLocation(routeParams.selectedLocation);
    }
  }, [route.params]);

  const handlePlacePress = () => {
    navigation.navigate('SelectLocation' as never);
  };

  const handleAddPhoto = () => {
    // Simulate photo picker
    Alert.alert(
      'Add Photo',
      'Choose photo source',
      [
        { text: 'Camera', onPress: () => console.log('Camera') },
        { text: 'Gallery', onPress: () => console.log('Gallery') },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const handleTagFriends = () => {
    navigation.navigate('TagFriendsSearch' as never);
  };

  const handlePost = () => {
    (navigation as any).navigate('PostPreview', {
      location: selectedLocation,
      rating,
      images,
      description,
      taggedFriends,
    });
  };

  // PanResponder for slider interaction
  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    onPanResponderGrant: (evt) => {
      // Handle touch start
    },
    onPanResponderMove: (evt, gestureState) => {
      const newPosition = Math.max(0, Math.min(sliderWidth, gestureState.moveX - 32));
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

  const renderRatingSlider = () => {
    return (
      <View style={styles.ratingContainer}>
        <Text style={styles.ratingLabel}>Rate it</Text>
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
          <Text style={styles.ratingValue}>{rating.toFixed(1)}</Text>
        </View>
      </View>
    );
  };

  const renderPhotoUpload = () => (
    <View style={styles.photoContainer}>
      <Text style={styles.photoLabel}>Attach pictures</Text>
      <TouchableOpacity style={styles.photoUpload} onPress={handleAddPhoto}>
        {images.length > 0 ? (
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {images.map((image, index) => (
              <Image key={index} source={{ uri: image }} style={styles.uploadedImage} />
            ))}
          </ScrollView>
        ) : (
          <View style={styles.photoPlaceholder}>
            <Ionicons name="camera-outline" size={48} color="#ccc" />
            <Text style={styles.photoPlaceholderText}>Tap to add photos</Text>
          </View>
        )}
      </TouchableOpacity>
    </View>
  );

  const renderTaggedFriends = () => (
    <View style={styles.taggedFriendsContainer}>
      <TouchableOpacity style={styles.tagFriendsButton} onPress={handleTagFriends}>
        <Text style={styles.tagFriendsText}>Tag friends</Text>
        <Ionicons name="add-circle" size={20} color="#007AFF" />
      </TouchableOpacity>
      {taggedFriends.length > 0 && (
        <View style={styles.taggedFriendsList}>
          {taggedFriends.map((friend, index) => (
            <View key={friend.id} style={styles.taggedFriend}>
              <Image source={{ uri: friend.avatar }} style={styles.friendAvatar} />
              <Text style={styles.friendName}>{friend.name}</Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Place Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Place</Text>
          <TouchableOpacity style={styles.placeInput} onPress={handlePlacePress}>
            <View style={styles.placeContent}>
              {selectedLocation ? (
                <View style={styles.selectedPlaceInfo}>
                  <Ionicons name="location-outline" size={20} color="#B36E6F" style={styles.placeIcon} />
                  <View style={styles.placeDetails}>
                    <Text style={styles.placeText}>{selectedLocation.name}</Text>
                    <Text style={styles.placeAddress}>{selectedLocation.address}</Text>
                  </View>
                </View>
              ) : (
                <View style={styles.placeContent}>
                  <Ionicons name="location-outline" size={20} color="#999" style={styles.placeIcon} />
                  <Text style={styles.placePlaceholder}>Choose a place</Text>
                </View>
              )}
            </View>
            <Ionicons name="chevron-forward" size={20} color="#ccc" />
          </TouchableOpacity>
        </View>

        {/* Rating Slider */}
        <View style={styles.section}>
          {renderRatingSlider()}
        </View>

        {/* Photo Upload */}
        <View style={styles.section}>
          {renderPhotoUpload()}
        </View>

        {/* Description */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Description</Text>
          <TextInput
            style={styles.descriptionInput}
            placeholder="Write something here..."
            placeholderTextColor="#999"
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
          />
        </View>

        {/* Tag Friends */}
        <View style={styles.section}>
          {renderTaggedFriends()}
        </View>
      </ScrollView>

      {/* Post Button */}
      <View style={styles.postButtonContainer}>
        <TouchableOpacity
          style={[styles.postButton, { opacity: images.length > 0 ? 1 : 0.5 }]}
          onPress={handlePost}
          disabled={images.length === 0}
        >
          <Text style={styles.postButtonText}>Post</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8f8',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  section: {
    marginBottom: 24,
  },
  sectionLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 8,
  },
  placeInput: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  placeContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  selectedPlaceInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  placeDetails: {
    flex: 1,
    marginLeft: 8,
  },
  placeIcon: {
    marginRight: 8,
  },
  placeText: {
    fontSize: 16,
    color: '#000',
    fontWeight: '500',
  },
  placeAddress: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  placePlaceholder: {
    fontSize: 16,
    color: '#999',
  },
  ratingContainer: {
    marginBottom: 16,
  },
  ratingLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 12,
  },
  sliderContainer: {
    alignItems: 'center',
  },
  sliderTrack: {
    width: width - 64,
    height: 4,
    backgroundColor: '#e0e0e0',
    borderRadius: 2,
    position: 'relative',
  },
  sliderFill: {
    height: 4,
    backgroundColor: '#B36E6F',
    borderRadius: 2,
  },
  sliderThumb: {
    position: 'absolute',
    top: -8,
    width: 24,
    height: 24,
    backgroundColor: '#B36E6F',
    borderRadius: 12,
    borderWidth: 3,
    borderColor: '#fff',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  sliderLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: width - 64,
    marginTop: 8,
  },
  sliderLabel: {
    fontSize: 12,
    color: '#666',
  },
  ratingValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#B36E6F',
    marginTop: 8,
  },
  photoContainer: {
    marginBottom: 16,
  },
  photoLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 8,
  },
  photoUpload: {
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    overflow: 'hidden',
  },
  photoPlaceholder: {
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
  },
  photoPlaceholderText: {
    fontSize: 14,
    color: '#999',
    marginTop: 8,
  },
  uploadedImage: {
    width: 100,
    height: 100,
    marginRight: 8,
    borderRadius: 8,
  },
  descriptionInput: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    fontSize: 16,
    color: '#000',
    minHeight: 100,
    textAlignVertical: 'top',
  },
  taggedFriendsContainer: {
    marginBottom: 16,
  },
  tagFriendsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  tagFriendsText: {
    fontSize: 16,
    color: '#B36E6F',
  },
  taggedFriendsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
  },
  taggedFriend: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 16,
    marginRight: 8,
    marginBottom: 4,
  },
  friendAvatar: {
    width: 20,
    height: 20,
    borderRadius: 10,
    marginRight: 4,
  },
  friendName: {
    fontSize: 12,
    color: '#666',
  },
  postButtonContainer: {
    padding: 16,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  postButton: {
    backgroundColor: '#B36E6F',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  postButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
}); 