import React, { useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';

export default function ProfileScreen() {
  const navigation = useNavigation();

  useEffect(() => {
    // Redirect to the new ProfileHomeScreen
    navigation.navigate('ProfileMain' as never);
  }, [navigation]);

  return null;
} 