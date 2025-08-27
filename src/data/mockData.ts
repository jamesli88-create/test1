import { User, Post, Notification, Story, Location, Recommendation, Review, Collection, SearchLocation, Trip, TripItem, TripMessage, UserProfile, VisitedPlace, UserActivity } from '../types';

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    username: 'sarah.johnson',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    isFollowing: true,
  },
  {
    id: '2',
    name: 'Mike Chen',
    username: 'mike.chen',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    isFollowing: false,
  },
  {
    id: '3',
    name: 'Emma Davis',
    username: 'emma.davis',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    isFollowing: true,
  },
  {
    id: '4',
    name: 'Alex Rodriguez',
    username: 'alex.rodriguez',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    isFollowing: false,
  },
  {
    id: '5',
    name: 'Lisa Wang',
    username: 'lisa.wang',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
    isFollowing: true,
  },
  {
    id: '6',
    name: 'Josh Apple',
    username: 'josh.apple',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    isFollowing: true,
  },
  {
    id: '7',
    name: 'Josh Pear',
    username: 'josh.pear',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    isFollowing: false,
  },
  {
    id: '8',
    name: 'Elizabeth',
    username: 'elizabeth',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    isFollowing: true,
  },
  {
    id: '9',
    name: 'John',
    username: 'john.doe',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    isFollowing: true,
  },
  {
    id: '10',
    name: 'Grace',
    username: 'grace',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    isFollowing: true,
  },
  {
    id: '11',
    name: 'Jack',
    username: 'jack',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    isFollowing: true,
  },
];

export const mockPosts: Post[] = [
  {
    id: '1',
    users: [mockUsers[7], mockUsers[8]], // Elizabeth and John
    location: 'Hilton Hotel',
    city: 'Barcelona, Spain',
    images: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=400&fit=crop',
    ],
    description: 'Really good hotel',
    rating: 8.5,
    likes: 24,
    comments: [
      { id: 'c1', user: mockUsers[0], text: 'Looks amazing!', timestamp: '1h' },
      { id: 'c2', user: mockUsers[1], text: 'I want to visit next time.', timestamp: '45m' },
    ],
    timestamp: '2 hours ago',
    isLiked: true,
  },
  {
    id: '2',
    users: [mockUsers[0]], // Sarah Johnson - Single person post
    location: 'Central Park Cafe',
    city: 'New York, USA',
    images: [
      'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&h=400&fit=crop',
    ],
    description: 'Amazing coffee and atmosphere! Perfect spot for morning walks.',
    rating: 7.2,
    likes: 18,
    comments: [
      { id: 'c3', user: mockUsers[2], text: 'Love this place!', timestamp: '2h' },
    ],
    timestamp: '4 hours ago',
    isLiked: false,
  },
  {
    id: '3',
    users: [mockUsers[1], mockUsers[2], mockUsers[3]], // Mike, Emma, Alex
    location: 'Eiffel Tower Restaurant',
    city: 'Paris, France',
    images: [
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&h=400&fit=crop',
    ],
    description: 'Incredible dining experience with a view!',
    rating: 9.1,
    likes: 32,
    comments: [
      { id: 'c4', user: mockUsers[4], text: 'The view is stunning!', timestamp: '3h' },
      { id: 'c5', user: mockUsers[5], text: 'Food looks delicious.', timestamp: '2h' },
    ],
    timestamp: '1 day ago',
    isLiked: true,
  },
];

export const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'like',
    user: {
      id: '8',
      name: 'Elizabeth',
      username: 'elizabeth',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      isFollowing: true,
    },
    postImage: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=400&fit=crop',
    timestamp: '18h',
    isRead: false,
  },
  {
    id: '2',
    type: 'follow',
    user: {
      id: '8',
      name: 'Elizabeth',
      username: 'elizabeth',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      isFollowing: true,
    },
    timestamp: '18h',
    isRead: false,
  },
  {
    id: '3',
    type: 'follow',
    user: {
      id: '9',
      name: 'John',
      username: 'john.doe',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      isFollowing: false,
    },
    timestamp: '19h',
    isRead: false,
  },
];

export const mockStories: Story[] = [
  {
    id: '1',
    user: mockUsers[0],
    image: 'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=150&h=150&fit=crop',
    timestamp: '2 hours ago',
  },
  {
    id: '2',
    user: mockUsers[1],
    image: 'https://images.unsplash.com/photo-1552733407-5d6c801c58e7?w=150&h=150&fit=crop',
    timestamp: '4 hours ago',
  },
  {
    id: '3',
    user: mockUsers[2],
    image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=150&h=150&fit=crop',
    timestamp: '6 hours ago',
  },
  {
    id: '4',
    user: mockUsers[3],
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=150&h=150&fit=crop',
    timestamp: '1 day ago',
  },
];

// Explore Section Mock Data
export const mockLocations: Location[] = [
  {
    id: '1',
    name: 'Four Seasons Hotel Bangkok at Chao Phraya River',
    description: 'Luxury hotel with stunning river views and world-class amenities',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop',
    rating: 4.8,
    totalRatings: 85,
    tags: ['Wellness', 'Design', 'Luxury'],
    coordinates: {
      latitude: 13.7563,
      longitude: 100.5018,
    },
    address: '300/1 Charoen Krung Road, Bangkok, Thailand',
    isBookmarked: false,
    userRating: undefined,
    friendRatings: 3,
    images: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=300&fit=crop',
    ],
    reviews: [
      {
        id: '1',
        user: mockUsers[0],
        rating: 5,
        text: 'Absolutely stunning views and impeccable service!',
        timestamp: '3d',
      },
      {
        id: '2',
        user: mockUsers[1],
        rating: 4,
        text: 'Great location and amenities, highly recommend.',
        timestamp: '1w',
      },
      {
        id: '3',
        user: mockUsers[2],
        rating: 5,
        text: 'Perfect for a luxury getaway in Bangkok.',
        timestamp: '2w',
      },
    ],
  },
  {
    id: '2',
    name: 'Tamarine Beach Bar',
    description: 'Beachfront bar with amazing sunset views and fresh cocktails',
    image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=400&h=300&fit=crop',
    rating: 4.5,
    totalRatings: 42,
    tags: ['Beach', 'Bar', 'Sunset'],
    coordinates: {
      latitude: 13.7563,
      longitude: 100.5018,
    },
    address: 'Beach Road, Koh Samui, Thailand',
    isBookmarked: true,
    userRating: 5,
    friendRatings: 2,
    images: [
      'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=400&h=300&fit=crop',
    ],
    reviews: [],
  },
  {
    id: '3',
    name: 'Summer House Paris',
    description: 'Charming boutique hotel in the heart of Paris',
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&h=300&fit=crop',
    rating: 4.7,
    totalRatings: 67,
    tags: ['Boutique', 'Romantic', 'Historic'],
    coordinates: {
      latitude: 48.8566,
      longitude: 2.3522,
    },
    address: '15 Rue de Rivoli, Paris, France',
    isBookmarked: false,
    userRating: undefined,
    friendRatings: 1,
    images: [
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&h=300&fit=crop',
    ],
    reviews: [],
  },
  {
    id: '4',
    name: 'Miami Beach Resort',
    description: 'Modern beachfront resort with infinity pools',
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=300&fit=crop',
    rating: 4.3,
    totalRatings: 28,
    tags: ['Beach', 'Resort', 'Pool'],
    coordinates: {
      latitude: 25.7617,
      longitude: -80.1918,
    },
    address: 'Ocean Drive, Miami Beach, FL',
    isBookmarked: true,
    userRating: 4,
    friendRatings: 0,
    images: [
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=300&fit=crop',
    ],
    reviews: [],
  },
  {
    id: '5',
    name: 'Cafe du Monde',
    description: 'Famous cafe known for beignets and coffee',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400&h=300&fit=crop',
    rating: 4.6,
    totalRatings: 156,
    tags: ['Cafe', 'Historic', 'Dessert'],
    coordinates: {
      latitude: 29.9511,
      longitude: -90.0715,
    },
    address: '800 Decatur St, New Orleans, LA',
    isBookmarked: false,
    userRating: undefined,
    friendRatings: 4,
    images: [
      'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400&h=300&fit=crop',
    ],
    reviews: [],
  },
  {
    id: '6',
    name: 'Hudson Yards',
    description: 'Modern development with shopping, dining, and cultural attractions',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400&h=300&fit=crop',
    rating: 4.2,
    totalRatings: 89,
    tags: ['Shopping', 'Modern', 'Architecture'],
    coordinates: {
      latitude: 40.7505,
      longitude: -74.0060,
    },
    address: 'Hudson Yards, New York, NY',
    isBookmarked: true,
    userRating: 7.5,
    friendRatings: 9.1,
    images: [
      'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1513407030348-c983a97b98d8?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=400&h=300&fit=crop',
    ],
    reviews: [],
  },
];

export const mockRecommendations: Recommendation[] = [
  {
    id: '1',
    location: mockLocations[0],
    type: 'recommendation',
  },
  {
    id: '2',
    location: mockLocations[1],
    type: 'friends-trip',
    user: mockUsers[0],
  },
  {
    id: '3',
    location: mockLocations[2],
    type: 'recommendation',
  },
  {
    id: '4',
    location: mockLocations[3],
    type: 'memory',
  },
  {
    id: '5',
    location: mockLocations[4],
    type: 'memory',
  },
];

export const mockCollections: Collection[] = [
  {
    id: '1',
    name: 'Tulum Trip',
    description: 'Beach vacation spots in Tulum',
    image: 'https://images.unsplash.com/photo-1552733407-5d6c801c58e7?w=200&h=200&fit=crop',
    locations: [mockLocations[1]],
    createdAt: '2024-01-15',
  },
  {
    id: '2',
    name: 'Yosemite Hikes',
    description: 'Best hiking trails in Yosemite',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200&h=200&fit=crop',
    locations: [],
    createdAt: '2024-02-20',
  },
  {
    id: '3',
    name: 'Paris Weekend',
    description: 'Perfect weekend getaway in Paris',
    image: 'https://images.unsplash.com/photo-1502602898534-860d6e92c2e9?w=200&h=200&fit=crop',
    locations: [mockLocations[2]],
    createdAt: '2024-03-10',
  },
  {
    id: '4',
    name: 'Tokyo Adventure',
    description: 'Exploring the best of Tokyo',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=200&h=200&fit=crop',
    locations: [],
    createdAt: '2024-01-05',
  },
];

// Post Section Mock Data
export const mockSearchLocations: SearchLocation[] = [
  {
    id: '1',
    name: 'Sichuan, China',
    address: 'Sichuan Province, China',
    coordinates: {
      latitude: 30.2638,
      longitude: 102.8055,
    },
    type: 'region',
  },
  {
    id: '2',
    name: 'Sicily, Italy',
    address: 'Sicily, Italy',
    coordinates: {
      latitude: 37.5994,
      longitude: 14.0154,
    },
    type: 'region',
  },
  {
    id: '3',
    name: 'Chengdu, China',
    address: 'Chengdu, Sichuan, China',
    coordinates: {
      latitude: 30.5728,
      longitude: 104.0668,
    },
    type: 'city',
  },
  {
    id: '4',
    name: 'Deyang, China',
    address: 'Deyang, Sichuan, China',
    coordinates: {
      latitude: 31.1311,
      longitude: 104.3980,
    },
    type: 'city',
  },
];

// Plan Section Mock Data
export const mockTrips: Trip[] = [
  {
    id: '1',
    name: 'Playas las Palmas',
    location: 'Tulum, Mexico',
    startDate: '2025-07-05',
    endDate: '2025-07-12',
    image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=400&h=300&fit=crop',
    isCompleted: false,
  },
  {
    id: '2',
    name: 'Cafe du Monde',
    location: 'New Orleans, Louisiana',
    startDate: '2025-08-15',
    endDate: '2025-08-22',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400&h=300&fit=crop',
    isCompleted: false,
  },
  {
    id: '3',
    name: 'Yosemite',
    location: 'Yosemite NP, CA',
    startDate: '2025-06-10',
    endDate: '2025-06-17',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400&h=300&fit=crop',
    isCompleted: false,
  },
  {
    id: '4',
    name: 'Banff Town',
    location: 'Banff, CAN',
    startDate: '2025-05-01',
    endDate: '2025-05-08',
    image: 'https://images.unsplash.com/photo-1513407030348-c983a97b98d8?w=400&h=300&fit=crop',
    isCompleted: true,
  },
  {
    id: '5',
    name: 'Ulundanu Temple',
    location: 'Bali, IN',
    startDate: '2025-04-15',
    endDate: '2025-04-22',
    image: 'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=400&h=300&fit=crop',
    isCompleted: true,
  },
  {
    id: '6',
    name: 'Almafi Coast',
    location: 'Almafi, It',
    startDate: '2025-03-20',
    endDate: '2025-03-27',
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=300&fit=crop',
    isCompleted: true,
  },
];

export const mockTripMessages: TripMessage[] = [
  {
    id: '1',
    user: mockUsers[0],
    message: 'Can\'t wait for this trip! 🐼',
    timestamp: '2024-12-20T10:30:00Z',
  },
  {
    id: '2',
    user: mockUsers[1],
    message: 'I heard the hot pot is incredible',
    timestamp: '2024-12-20T11:15:00Z',
  },
  {
    id: '3',
    user: mockUsers[2],
    message: 'Should we book the panda tour in advance?',
    timestamp: '2024-12-20T12:00:00Z',
    image: 'https://images.unsplash.com/photo-1513407030348-c983a97b98d8?w=200&h=200&fit=crop',
  },
];

// Profile Section Mock Data
export const mockUserProfile: UserProfile = {
  id: '1',
  name: 'Elizabeth',
  username: 'liz1385',
  avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
  mostRecentlyTraveled: 'Brazil',
  following: 48,
  followers: 56,
  placesVisited: 8,
  visitedPlaces: [
    {
      id: '1',
      location: mockLocations[5], // Hudson Yards
      userRating: 7.5,
      visitDate: '2024-12-15',
      photos: [
        'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=200&h=200&fit=crop',
        'https://images.unsplash.com/photo-1513407030348-c983a97b98d8?w=200&h=200&fit=crop',
        'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=200&h=200&fit=crop',
      ],
      review: 'Amazing modern architecture and great shopping!',
    },
    {
      id: '2',
      location: mockLocations[2], // Summer House Paris
      userRating: 8.5,
      visitDate: '2024-11-20',
      photos: [
        'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=200&h=200&fit=crop',
      ],
      review: 'Perfect romantic getaway in the heart of Paris',
    },
    {
      id: '3',
      location: mockLocations[4], // Cafe du Monde
      userRating: 9.0,
      visitDate: '2024-10-15',
      photos: [
        'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=200&h=200&fit=crop',
      ],
      review: 'Best beignets I\'ve ever had!',
    },
  ],
  bookmarks: [
    {
      id: '1',
      location: mockLocations[1], // Tamarine Beach Bar
      addedAt: '2024-12-01',
      collections: ['1'],
    },
    {
      id: '2',
      location: mockLocations[3], // Miami Beach Resort
      addedAt: '2024-11-15',
      collections: ['2'],
    },
  ],
  collections: [
    {
      id: '1',
      name: 'Tulum Trip',
      description: 'Beach vacation spots in Tulum',
      image: 'https://images.unsplash.com/photo-1552733407-5d6c801c58e7?w=200&h=200&fit=crop',
      locations: [mockLocations[1]],
      createdAt: '2024-01-15',
    },
    {
      id: '2',
      name: 'Yosemite Hikes',
      description: 'Best hiking trails in Yosemite',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200&h=200&fit=crop',
      locations: [mockLocations[3]],
      createdAt: '2024-02-20',
    },
    {
      id: '3',
      name: 'Cafe du Monde',
      description: 'Famous cafe known for beignets and coffee',
      image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=200&h=200&fit=crop',
      locations: [mockLocations[4]],
      createdAt: '2024-03-10',
    },
    {
      id: '4',
      name: 'Fun eats',
      description: 'Delicious food spots around the world',
      image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=200&h=200&fit=crop',
      locations: [mockLocations[4]],
      createdAt: '2024-01-05',
    },
  ],
  activity: [
    {
      id: '1',
      type: 'rating',
      user: mockUsers[7], // Elizabeth
      location: {
        id: 'hilton-barcelona',
        name: 'Hilton Hotel',
        description: 'Luxury hotel in Barcelona',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop',
        rating: 8.5,
        totalRatings: 120,
        tags: ['Luxury', 'Hotel'],
        coordinates: {
          latitude: 41.3851,
          longitude: 2.1734,
        },
        address: 'Barcelona, Spain',
        isBookmarked: false,
        userRating: 8.5,
        friendRatings: 0,
        images: [],
        reviews: [],
      },
      rating: 8.5,
      review: 'Personally I really loved this spot',
      timestamp: '2024-12-20',
    },
    {
      id: '2',
      type: 'rating',
      user: mockUsers[8], // John
      location: {
        id: 'hilton-paris',
        name: 'Hilton Paris Opera',
        description: 'Historic hotel in Paris',
        image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&h=300&fit=crop',
        rating: 7.5,
        totalRatings: 89,
        tags: ['Historic', 'Hotel'],
        coordinates: {
          latitude: 48.8566,
          longitude: 2.3522,
        },
        address: 'Paris, France',
        isBookmarked: false,
        userRating: 7.5,
        friendRatings: 0,
        images: [],
        reviews: [],
      },
      rating: 7.5,
      review: 'Great show, great music',
      timestamp: '2024-12-18',
      friends: [mockUsers[7], mockUsers[0], mockUsers[1], mockUsers[2], mockUsers[3]],
    },
    {
      id: '3',
      type: 'rating',
      user: mockUsers[8], // John
      location: {
        id: 'eiffel-tower',
        name: 'Eiffel Tower',
        description: 'Iconic iron lattice tower',
        image: 'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=400&h=300&fit=crop',
        rating: 9.0,
        totalRatings: 156,
        tags: ['Landmark', 'Historic'],
        coordinates: {
          latitude: 48.8584,
          longitude: 2.2945,
        },
        address: 'Paris, France',
        isBookmarked: false,
        userRating: 9.0,
        friendRatings: 0,
        images: [],
        reviews: [],
      },
      rating: 9.0,
      timestamp: '2024-12-15',
    },
  ],
}; 