import React, { useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';

export default function ExploreScreen() {
  const navigation = useNavigation();

  useEffect(() => {
    // Redirect to the new ExploreLandingScreen
    navigation.navigate('ExploreMain' as never);
  }, [navigation]);

  return null;
} 