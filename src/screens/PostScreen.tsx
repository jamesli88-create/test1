import React, { useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';

export default function PostScreen() {
  const navigation = useNavigation();

  useEffect(() => {
    // Redirect to the new PostLandingScreen
    navigation.navigate('PostMain' as never);
  }, [navigation]);

  return null;
} 