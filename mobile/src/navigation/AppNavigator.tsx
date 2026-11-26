import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './types';
import { BottomTabNavigator } from './BottomTabNavigator';
import { ArtifactDetailScreen } from '../screens/ArtifactDetail/ArtifactDetailScreen';
import { TravelSearchScreen } from '../screens/TravelSearch/TravelSearchScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="MainTabs" component={BottomTabNavigator} />
        <Stack.Screen name="TravelSearch" component={TravelSearchScreen} />
        <Stack.Screen name="ArtifactDetail" component={ArtifactDetailScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
