import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppNavigator } from './navigation/AppNavigator';
import { AudioPlayerProvider } from './contexts/AudioPlayerContext';
import { ItineraryProvider } from './contexts/ItineraryContext';

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor="#8B1E1E" />
      <ItineraryProvider>
        <AudioPlayerProvider>
          <AppNavigator />
        </AudioPlayerProvider>
      </ItineraryProvider>
    </SafeAreaProvider>
  );
}
