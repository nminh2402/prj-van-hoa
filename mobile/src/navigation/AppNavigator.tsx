import React from 'react';
import {
  NavigationContainer,
  createNavigationContainerRef,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './types';
import { BottomTabNavigator } from './BottomTabNavigator';
import { ArtifactDetailScreen } from '../screens/ArtifactDetail/ArtifactDetailScreen';
import { ItineraryDetailScreen } from '../screens/Itinerary/ItineraryDetailScreen';
import { TripBuilderScreen } from '../screens/Itinerary/TripBuilderScreen';
import { SmartRecommendScreen } from '../screens/Recommendation/SmartRecommendScreen';
import { PlaceSearchDetailScreen } from '../screens/Search/PlaceSearchDetailScreen';
import { ActiveItineraryWidget } from '../contexts/ItineraryContext';
import { TravelSearchScreen } from '../screens/TravelSearch/TravelSearchScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();
export const navigationRef = createNavigationContainerRef<RootStackParamList>();

export const AppNavigator = () => {
  return (
    <NavigationContainer ref={navigationRef}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="MainTabs" component={BottomTabNavigator} />
        <Stack.Screen name="TravelSearch" component={TravelSearchScreen} />
        <Stack.Screen name="ArtifactDetail" component={ArtifactDetailScreen} />
        <Stack.Screen name="ItineraryDetail" component={ItineraryDetailScreen} />
        <Stack.Screen name="TripBuilder" component={TripBuilderScreen} />
        <Stack.Screen name="SmartRecommend" component={SmartRecommendScreen} />
        <Stack.Screen name="PlaceSearchDetail" component={PlaceSearchDetailScreen} />
      </Stack.Navigator>
      <ActiveItineraryWidget
        onPress={plan => {
          if (navigationRef.isReady()) {
            navigationRef.navigate('ItineraryDetail', { plan });
          }
        }}
        onPressRecommendation={saved => {
          if (navigationRef.isReady()) {
            navigationRef.navigate('SmartRecommend', {
              sites: saved.existingSites,
              initialRegion: saved.lastRequest.region,
            });
          }
        }}
      />
    </NavigationContainer>
  );
};
