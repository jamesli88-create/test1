export interface User {
  id: string;
  name: string;
  username: string;
  avatar: string;
  isFollowing: boolean;
}

export interface Post {
  id: string;
  users: User[];
  location: string;
  city: string;
  images: string[];
  description: string;
  rating: number;
  likes: number;
  comments: number;
  timestamp: string;
  isLiked: boolean;
}

export interface Notification {
  id: string;
  type: 'follow' | 'like' | 'comment';
  user: User;
  post?: Post;
  postImage?: string;
  timestamp: string;
  isRead: boolean;
}

export interface Story {
  id: string;
  user: User;
  image: string;
  timestamp: string;
}

// Explore Section Types
export interface Location {
  id: string;
  name: string;
  description: string;
  image: string;
  rating: number;
  totalRatings: number;
  tags: string[];
  coordinates: {
    latitude: number;
    longitude: number;
  };
  address: string;
  isBookmarked: boolean;
  userRating?: number;
  friendRatings: number;
  images: string[];
  reviews: Review[];
  type?: 'restaurant' | 'hotel' | 'attraction' | 'cafe' | 'bar' | 'shopping' | 'other';
}

export interface Recommendation {
  id: string;
  location: Location;
  type: 'recommendation' | 'friends-trip' | 'memory';
  user?: User;
}

export interface Review {
  id: string;
  user: User;
  rating: number;
  text: string;
  timestamp: string;
}

export interface Collection {
  id: string;
  name: string;
  description: string;
  image: string;
  locations: Location[];
  createdAt: string;
}

export interface Bookmark {
  id: string;
  location: Location;
  addedAt: string;
  collections: string[]; // Collection IDs
}

// Post Section Types
export interface DraftPost {
  id: string;
  location?: Location;
  images: string[];
  description: string;
  rating: number;
  taggedFriends: User[];
  createdAt: string;
}

export interface SearchLocation {
  id: string;
  name: string;
  address: string;
  coordinates: {
    latitude: number;
    longitude: number;
  };
  type: 'city' | 'country' | 'landmark' | 'region';
}

// Plan Section Types
export interface Trip {
  id: string;
  name: string;
  location: string;
  image: string;
  isCompleted: boolean;
  startDate?: string;
  endDate?: string;
  members?: User[];
  status?: 'planning' | 'active' | 'completed';
  createdAt?: string;
  savedItems?: TripItem[];
}

export interface TripItem {
  id: string;
  type: 'post' | 'location' | 'message';
  title: string;
  description?: string;
  image?: string;
  timestamp: string;
  user?: User;
}

export interface TripMessage {
  id: string;
  user: User;
  message: string;
  timestamp: string;
  image?: string;
}

// Profile Section Types
export interface UserProfile {
  id: string;
  name: string;
  username: string;
  avatar: string;
  mostRecentlyTraveled: string;
  following: number;
  followers: number;
  placesVisited: number;
  visitedPlaces: VisitedPlace[];
  bookmarks: Bookmark[];
  collections: Collection[];
  activity: UserActivity[];
}

export interface VisitedPlace {
  id: string;
  location: Location;
  userRating: number;
  visitDate: string;
  photos: string[];
  review?: string;
}

export interface UserActivity {
  id: string;
  type: 'rating' | 'review' | 'checkin';
  user: User;
  location: Location;
  rating?: number;
  review?: string;
  timestamp: string;
  friends?: User[];
} 