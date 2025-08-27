import { NavigatorScreenParams } from '@react-navigation/native';
import { Location, User } from './index';

// Root Navigator Types
export type RootTabParamList = {
  Feed: NavigatorScreenParams<FeedStackParamList>;
  Explore: NavigatorScreenParams<ExploreStackParamList>;
  Post: NavigatorScreenParams<PostStackParamList>;
  Plan: NavigatorScreenParams<PlanStackParamList>;
  Profile: NavigatorScreenParams<ProfileStackParamList>;
};

// Feed Stack Types
export type FeedStackParamList = {
  FeedMain: undefined;
  Notifications: undefined;
  PhotoExpansion: { post: any };
  FriendRequest: { users: User[] };
};

// Explore Stack Types
export type ExploreStackParamList = {
  ExploreMain: undefined;
  ExploreSearch: undefined;
  ExploreLocation: { location: Location };
  AddToBookmarks: { location: Location };
};

// Post Stack Types
export type PostStackParamList = {
  PostMain: { selectedLocation?: Location; taggedFriends?: User[] };
  SelectLocation: undefined;
  TagFriendsSearch: undefined;
  TagFriendsSelect: { selectedUsers: User[] };
  PostPreview: {
    location?: Location;
    rating: number;
    images: string[];
    description: string;
    taggedFriends: User[];
  };
};

// Plan Stack Types
export type PlanStackParamList = {
  PlanMain: undefined;
  PlanMapSearch: undefined;
  PlanSelectLocation: { location: Location };
  PlanDetail: { location: Location };
  PlanCalendar: {
    startDate?: string;
    endDate?: string;
    onDateSelect: (startDate: string, endDate: string) => void;
  };
  PlanFriendSearch: {
    onMembersSelect: (members: User[]) => void;
  };
  PlanOverview: { trip: any };
};

// Profile Stack Types
export type ProfileStackParamList = {
  ProfileMain: undefined;
  PlacesTraveled: undefined;
  Bookmarks: undefined;
  AllBookmarks: undefined;
  UserFeed: undefined;
}; 