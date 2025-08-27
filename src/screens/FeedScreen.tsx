import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  RefreshControl,
  Alert,
  Dimensions,
  Modal,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { mockPosts, mockStories, mockUsers } from '../data/mockData';
import { Post, User } from '../types';

const { width } = Dimensions.get('window');

export default function FeedScreen() {
  const navigation = useNavigation();
  const [refreshing, setRefreshing] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState<{ [key: string]: number }>({});
  const [posts, setPosts] = useState(mockPosts);
  const [commentModalVisible, setCommentModalVisible] = useState(false);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [commentInput, setCommentInput] = useState('');

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  const handleUserPress = (users: User[]) => {
    if (users.length === 1) {
      // Direct navigation to single user's profile
      (navigation as any).navigate('FriendProfile', { friend: users[0] });
    } else {
      // Show modal for multiple users
      (navigation as any).navigate('FriendRequest', { users });
    }
  };

  const handlePhotoPress = (post: Post) => {
    (navigation as any).navigate('PhotoExpansion', { post });
  };

  const handleNotificationPress = () => {
    (navigation as any).navigate('Notifications');
  };

  const handleOpenComments = (post: Post) => {
    setSelectedPost(post);
    setCommentModalVisible(true);
  };

  const handleAddComment = () => {
    if (!commentInput.trim() || !selectedPost) return;
    const newComment = {
      id: `c${Date.now()}`,
      user: mockUsers[0], // Assume first user is current user for mock
      text: commentInput,
      timestamp: 'now',
    };
    setPosts(prevPosts =>
      prevPosts.map(post =>
        post.id === selectedPost.id
          ? { ...post, comments: [...post.comments, newComment] }
          : post
      )
    );
    setCommentInput('');
  };

  const renderHeader = () => (
    <View style={styles.header}>
      <Text style={styles.headerTitle}>Voya</Text>
      <TouchableOpacity style={styles.notificationButton} onPress={handleNotificationPress}>
        <Ionicons name="notifications-outline" size={24} color="#FFFFFF" />
      </TouchableOpacity>
    </View>
  );

  const renderPost = (post: Post) => {
    const currentIndex = currentImageIndex[post.id] || 0;
    const displayUsers = post.users.slice(0, 3); // Show up to 3 profiles
    
    return (
      <View key={post.id} style={styles.postContainer}>
        {/* Post Header */}
        <View style={styles.postHeader}>
          <View style={styles.userSection}>
            <View style={styles.userAvatars}>
              {displayUsers.map((user, index) => (
                <TouchableOpacity
                  key={user.id}
                  onPress={() => handleUserPress([user])} // Pass single user for direct navigation
                  style={[
                    styles.userAvatar,
                    index === 1 && styles.userAvatarSecond,
                    index === 2 && styles.userAvatarThird,
                    post.users.length === 1 && styles.userAvatarSingle,
                  ]}
                >
                  <Image source={{ uri: user.avatar }} style={styles.avatarImage} />
                  {post.users.length > 1 && index === 0 && (
                    <View style={styles.avatarOverlay}>
                      <Text style={styles.avatarOverlayText}>+{post.users.length - 1}</Text>
                    </View>
                  )}
                </TouchableOpacity>
              ))}
            </View>
            <View style={styles.postInfo}>
              <TouchableOpacity onPress={() => handleUserPress(post.users)}>
                <Text style={styles.postUsersText}>
                  {post.users[0].name} ranked
                </Text>
              </TouchableOpacity>
              <View style={styles.locationInfo}>
                <Ionicons name="business-outline" size={14} color="#666" />
                <Text style={styles.locationText}>{post.location}</Text>
              </View>
              <View style={styles.locationInfo}>
                <Ionicons name="location-outline" size={14} color="#666" />
                <Text style={styles.locationText}>{post.city}</Text>
              </View>
              {post.users.length > 1 && (
                <View style={styles.groupInfo}>
                  <Ionicons name="people-outline" size={14} color="#666" />
                  <Text style={styles.groupText}>
                    {post.users.slice(1).map(u => u.name).join(', ')} and {post.users.length - 2} others
                  </Text>
                </View>
              )}
              {post.description && (
                <Text style={styles.postQuote}>{post.description}</Text>
              )}
            </View>
          </View>
          <View style={styles.ratingContainer}>
            <View style={styles.ratingCircle}>
              <Text style={styles.ratingText}>{post.rating}</Text>
            </View>
            <View style={styles.ratingTriangle} />
          </View>
        </View>

        {/* Post Images */}
        <View style={styles.imagesContainer}>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={(event) => {
              const index = Math.round(event.nativeEvent.contentOffset.x / (width - 32));
              setCurrentImageIndex(prev => ({ ...prev, [post.id]: index }));
            }}
          >
            {post.images.map((image, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => handlePhotoPress(post)}
                style={styles.imageWrapper}
              >
                <Image source={{ uri: image }} style={styles.postImage} />
              </TouchableOpacity>
            ))}
          </ScrollView>
          
          {/* Image Indicators */}
          {post.images.length > 1 && (
            <View style={styles.imageIndicators}>
              {post.images.map((_, index) => (
                <View
                  key={index}
                  style={[
                    styles.indicator,
                    index === currentIndex && styles.indicatorActive
                  ]}
                />
              ))}
            </View>
          )}
        </View>
        <View style={styles.postActions}>
          <TouchableOpacity style={styles.actionButton} onPress={() => handleOpenComments(post)}>
            <Ionicons name="chatbubble-outline" size={24} color="#666" />
          </TouchableOpacity>
        </View>
        <TouchableOpacity onPress={() => handleOpenComments(post)}>
          <Text style={styles.commentsText}>
            View all {post.comments.length} comments
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {renderHeader()}
      <ScrollView
        style={styles.content}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        showsVerticalScrollIndicator={false}
      >
        {posts.map(renderPost)}
      </ScrollView>
      {/* Comment Modal */}
      <Modal
        visible={commentModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setCommentModalVisible(false)}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={{ flex: 1, justifyContent: 'flex-end' }}
        >
          <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.3)' }}>
            <TouchableOpacity style={{ flex: 1 }} onPress={() => setCommentModalVisible(false)} />
          </View>
          <View style={{ backgroundColor: '#fff', borderTopLeftRadius: 20, borderTopRightRadius: 20, maxHeight: '60%' }}>
            <View style={{ height: 4, width: 40, backgroundColor: '#eee', borderRadius: 2, alignSelf: 'center', marginVertical: 8 }} />
            <ScrollView style={{ paddingHorizontal: 16, paddingTop: 8 }}>
              {selectedPost?.comments.map(comment => (
                <View key={comment.id} style={{ flexDirection: 'row', alignItems: 'flex-start', marginBottom: 16 }}>
                  <Image source={{ uri: comment.user.avatar }} style={{ width: 36, height: 36, borderRadius: 18, marginRight: 12 }} />
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontWeight: 'bold', color: '#B36E6F' }}>{comment.user.name}</Text>
                    <Text style={{ color: '#222', marginTop: 2 }}>{comment.text}</Text>
                    <Text style={{ color: '#999', fontSize: 12, marginTop: 2 }}>{comment.timestamp}</Text>
                  </View>
                </View>
              ))}
            </ScrollView>
            <View style={{ flexDirection: 'row', alignItems: 'center', borderTopWidth: 1, borderTopColor: '#eee', padding: 12 }}>
              <TextInput
                style={{ flex: 1, height: 40, borderRadius: 20, backgroundColor: '#f6f6f6', paddingHorizontal: 16, fontSize: 15, marginRight: 8 }}
                placeholder="Add a comment..."
                value={commentInput}
                onChangeText={setCommentInput}
                onSubmitEditing={handleAddComment}
                returnKeyType="send"
              />
              <TouchableOpacity onPress={handleAddComment} style={{ backgroundColor: '#B36E6F', borderRadius: 20, padding: 8 }}>
                <Ionicons name="send" size={20} color="#fff" />
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8f8',
  },
  header: {
    backgroundColor: '#B36E6F', // Updated color palette
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  notificationButton: {
    padding: 4,
  },
  content: {
    flex: 1,
  },
  postContainer: {
    backgroundColor: '#fff',
    marginBottom: 16,
    paddingBottom: 16,
  },
  postHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 16, // Increased padding for more consistent spacing
  },
  userSection: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginRight: 16, // Added consistent margin
  },
  userAvatars: {
    flexDirection: 'row',
    marginRight: 16, // Increased margin for better spacing
    alignItems: 'center',
  },
  userAvatar: {
    width: 40, // Increased from 32
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#fff',
    overflow: 'hidden',
  },
  userAvatarSingle: {
    width: 64, // Increased from 56
    height: 64,
    borderRadius: 32,
    borderWidth: 2,
    borderColor: '#fff',
    overflow: 'hidden',
  },
  userAvatarSecond: {
    marginLeft: -10, // Adjusted for larger size
    marginTop: 8,
  },
  userAvatarThird: {
    marginLeft: -10, // Adjusted for larger size
    marginTop: 16,
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  avatarOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarOverlayText: {
    color: '#fff',
    fontSize: 12, // Increased font size
    fontWeight: 'bold',
  },
  postInfo: {
    flex: 1,
    justifyContent: 'center',
    minHeight: 80,
  },
  postUsersText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 8,
  },
  locationInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  locationText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 6,
  },
  groupInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  groupText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 6,
  },
  postQuote: {
    fontSize: 14,
    color: '#000', // Changed to black
    fontStyle: 'normal', // Removed italic
    marginTop: 8,
  },
  ratingContainer: {
    position: 'relative',
    marginLeft: 8,
    marginTop: 8,
  },
  ratingCircle: {
    backgroundColor: '#B36E6F',
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  ratingText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  ratingTriangle: {
    position: 'absolute',
    bottom: -8, // Raised to overlap with circle
    left: 18,
    width: 0,
    height: 0,
    borderLeftWidth: 12,
    borderRightWidth: 12,
    borderTopWidth: 12,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: '#B36E6F',
  },
  ratingPill: {
    backgroundColor: '#B36E6F',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    minWidth: 40,
    alignItems: 'center',
  },
  imagesContainer: {
    position: 'relative',
  },
  imageWrapper: {
    marginLeft: 16,
  },
  postImage: {
    width: width - 32,
    height: 200,
    borderRadius: 8,
  },
  imageIndicators: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    bottom: 8,
    left: 0,
    right: 0,
  },
  indicator: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#ccc',
    marginHorizontal: 3,
  },
  indicatorActive: {
    backgroundColor: '#B36E6F',
  },
  postActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  actionButton: {
    padding: 8,
  },
  commentsText: {
    color: '#666',
    fontSize: 14,
    textAlign: 'right',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
}); 