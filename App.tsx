import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';

// Import screens
import FeedScreen from './src/screens/FeedScreen';
import ExploreScreen from './src/screens/ExploreScreen';
import ExploreLandingScreen from './src/screens/ExploreLandingScreen';
import ExploreSearchResultScreen from './src/screens/ExploreSearchResultScreen';
import ExploreLocationScreen from './src/screens/ExploreLocationScreen';
import AddToBookmarksScreen from './src/screens/AddToBookmarksScreen';
import PostScreen from './src/screens/PostScreen';
import PostLandingScreen from './src/screens/PostLandingScreen';
import SelectLocationScreen from './src/screens/SelectLocationScreen';
import TagFriendsSearchScreen from './src/screens/TagFriendsSearchScreen';
import TagFriendsSelectScreen from './src/screens/TagFriendsSelectScreen';
import PostPreviewScreen from './src/screens/PostPreviewScreen';
import PlanScreen from './src/screens/PlanScreen';
import PlanHomeScreen from './src/screens/PlanHomeScreen';
import PlanMapSearchScreen from './src/screens/PlanMapSearchScreen';
import PlanSelectLocationScreen from './src/screens/PlanSelectLocationScreen';
import PlanDetailScreen from './src/screens/PlanDetailScreen';
import PlanCalendarScreen from './src/screens/PlanCalendarScreen';
import PlanFriendSearchScreen from './src/screens/PlanFriendSearchScreen';
import PlanOverviewScreen from './src/screens/PlanOverviewScreen';
import PlanChatScreen from './src/screens/PlanChatScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import ProfileHomeScreen from './src/screens/ProfileHomeScreen';
import PlacesTraveledScreen from './src/screens/PlacesTraveledScreen';
import BookmarksScreen from './src/screens/BookmarksScreen';
import AllBookmarksScreen from './src/screens/AllBookmarksScreen';
import UserFeedScreen from './src/screens/UserFeedScreen';
import NotificationsScreen from './src/screens/NotificationsScreen';
import PhotoExpansionScreen from './src/screens/PhotoExpansionScreen';
import FriendProfileScreen from './src/screens/FriendProfileScreen';
import FriendRequestModal from './src/components/FriendRequestModal';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

// Feed Stack Navigator
function FeedStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="FeedMain" component={FeedScreen} />
      <Stack.Screen name="Notifications" component={NotificationsScreen} />
      <Stack.Screen name="PhotoExpansion" component={PhotoExpansionScreen} />
      <Stack.Screen name="FriendRequest" component={FriendRequestModal} />
      <Stack.Screen name="FriendProfile" component={FriendProfileScreen} />
    </Stack.Navigator>
  );
}

// Explore Stack Navigator
function ExploreStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ExploreMain" component={ExploreLandingScreen} />
      <Stack.Screen name="ExploreSearch" component={ExploreSearchResultScreen} />
      <Stack.Screen name="ExploreLocation" component={ExploreLocationScreen} />
      <Stack.Screen name="AddToBookmarks" component={AddToBookmarksScreen} />
    </Stack.Navigator>
  );
}

// Post Stack Navigator
function PostStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="PostMain" component={PostLandingScreen} />
      <Stack.Screen name="SelectLocation" component={SelectLocationScreen} />
      <Stack.Screen name="TagFriendsSearch" component={TagFriendsSearchScreen} />
      <Stack.Screen name="TagFriendsSelect" component={TagFriendsSelectScreen} />
      <Stack.Screen name="PostPreview" component={PostPreviewScreen} />
    </Stack.Navigator>
  );
}

// Plan Stack Navigator
function PlanStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="PlanMain" component={PlanHomeScreen} />
      <Stack.Screen name="PlanMapSearch" component={PlanMapSearchScreen} />
      <Stack.Screen name="PlanSelectLocation" component={PlanSelectLocationScreen} />
      <Stack.Screen name="PlanDetail" component={PlanDetailScreen} />
      <Stack.Screen name="PlanCalendar" component={PlanCalendarScreen} />
      <Stack.Screen name="PlanFriendSearch" component={PlanFriendSearchScreen} />
      <Stack.Screen name="PlanOverview" component={PlanOverviewScreen} />
      <Stack.Screen name="PlanChat" component={PlanChatScreen} />
    </Stack.Navigator>
  );
}

// Profile Stack Navigator
function ProfileStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ProfileMain" component={ProfileHomeScreen} />
      <Stack.Screen name="PlacesTraveled" component={PlacesTraveledScreen} />
      <Stack.Screen name="Bookmarks" component={BookmarksScreen} />
      <Stack.Screen name="AllBookmarks" component={AllBookmarksScreen} />
      <Stack.Screen name="UserFeed" component={UserFeedScreen} />
    </Stack.Navigator>
  );
}

// Main Tab Navigator
function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap;

          if (route.name === 'Feed') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Explore') {
            iconName = focused ? 'search' : 'search-outline';
          } else if (route.name === 'Post') {
            iconName = focused ? 'add-circle' : 'add-circle-outline';
          } else if (route.name === 'Plan') {
            iconName = focused ? 'calendar' : 'calendar-outline';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'person' : 'person-outline';
          } else {
            iconName = 'help-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#B36E6F', // Updated color palette for active icons
        tabBarInactiveTintColor: '#999999', // Gray for inactive icons
        tabBarStyle: {
          backgroundColor: '#FFFFFF', // White background
          borderTopWidth: 0, // Remove default border
          elevation: 8, // Android shadow
          shadowColor: '#000000', // iOS shadow
          shadowOffset: {
            width: 0,
            height: -2,
          },
          shadowOpacity: 0.1,
          shadowRadius: 4,
          height: 80, // Slightly taller for floating effect
          paddingBottom: 10, // Add padding to lift from bottom
          paddingTop: 10,
          marginHorizontal: 16, // Add horizontal margin for floating effect
          marginBottom: 20, // Lift from bottom of screen
          borderRadius: 20, // Rounded corners
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
        headerShown: false,
      })}
    >
      <Tab.Screen name="Feed" component={FeedStack} />
      <Tab.Screen name="Explore" component={ExploreStack} />
      <Tab.Screen name="Post" component={PostStack} />
      <Tab.Screen name="Plan" component={PlanStack} />
      <Tab.Screen name="Profile" component={ProfileStack} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="auto" />
      <TabNavigator />
    </NavigationContainer>
  );
}
