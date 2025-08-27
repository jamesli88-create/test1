import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { User } from '../types';

export default function TagFriendsSelectScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { selectedUsers }: { selectedUsers: User[] } = route.params as any;
  const [finalSelectedUsers, setFinalSelectedUsers] = useState<User[]>(selectedUsers);

  const handleUserToggle = (user: User) => {
    setFinalSelectedUsers(prev => {
      const isSelected = prev.some(u => u.id === user.id);
      if (isSelected) {
        return prev.filter(u => u.id !== user.id);
      } else {
        return [...prev, user];
      }
    });
  };

  const handleConfirm = () => {
    // Navigate back to post screen with selected users
    (navigation as any).navigate('PostMain', { taggedFriends: finalSelectedUsers });
  };

  const renderUserItem = ({ item }: { item: User }) => {
    const isSelected = finalSelectedUsers.some(u => u.id === item.id);
    
    return (
      <TouchableOpacity
        style={styles.userItem}
        onPress={() => handleUserToggle(item)}
      >
        <View style={styles.userInfo}>
          <Image source={{ uri: item.avatar }} style={styles.userAvatar} />
          <View style={styles.userDetails}>
            <Text style={styles.userName}>{item.name}</Text>
            <Text style={styles.userUsername}>@{item.name.toLowerCase().replace(' ', '_')}</Text>
          </View>
        </View>
        <View style={styles.selectionIndicator}>
          {isSelected ? (
            <Ionicons name="checkmark-circle" size={24} color="#34C759" />
          ) : (
            <Ionicons name="add-circle-outline" size={24} color="#007AFF" />
          )}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="close" size={24} color="#007AFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Tag friends</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Selected Friends Count */}
      <View style={styles.countContainer}>
        <Text style={styles.countText}>
          {finalSelectedUsers.length} friend{finalSelectedUsers.length !== 1 ? 's' : ''} selected
        </Text>
      </View>

      {/* Friends List */}
      <FlatList
        data={selectedUsers}
        renderItem={renderUserItem}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        style={styles.friendsList}
      />

      {/* Confirm Button */}
      <View style={styles.confirmContainer}>
        <TouchableOpacity 
          style={[
            styles.confirmButton, 
            { opacity: finalSelectedUsers.length > 0 ? 1 : 0.5 }
          ]} 
          onPress={handleConfirm}
          disabled={finalSelectedUsers.length === 0}
        >
          <Text style={styles.confirmButtonText}>Confirm</Text>
        </TouchableOpacity>
      </View>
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
    paddingVertical: 12,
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
  countContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#f8f8f8',
  },
  countText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  friendsList: {
    flex: 1,
  },
  userItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  userAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  userDetails: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 2,
  },
  userUsername: {
    fontSize: 14,
    color: '#666',
  },
  selectionIndicator: {
    padding: 4,
  },
  confirmContainer: {
    padding: 16,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  confirmButton: {
    backgroundColor: '#FF3B30',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  confirmButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
}); 