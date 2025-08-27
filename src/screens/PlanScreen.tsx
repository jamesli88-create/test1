import React, { useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';

export default function PlanScreen() {
  const navigation = useNavigation();

  useEffect(() => {
    // Redirect to the new PlanHomeScreen
    navigation.navigate('PlanMain' as never);
  }, [navigation]);

  return null;
} 