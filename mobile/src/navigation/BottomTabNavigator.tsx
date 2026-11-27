import React from 'react';
import { View, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { BottomTabParamList } from './types';
import { HomeScreen } from '../screens/Home/HomeScreen';
import { CulturalMapScreen } from '../screens/Map/CulturalMapScreen';
import { ScannerScreen } from '../screens/Scanner/ScannerScreen';
import { AudioTourScreen } from '../screens/AudioTour/AudioTourScreen';

const Tab = createBottomTabNavigator<BottomTabParamList>();

const TabIcon = ({
  type,
  focused,
  color,
}: {
  type: 'home' | 'map' | 'camera' | 'audio';
  focused: boolean;
  color: string;
}) => {
  return (
    <View style={[styles.iconPill, focused && styles.iconPillActive]}>
      {type === 'home' && (
        <View style={styles.iconBox}>
          <View
            style={{
              width: 0,
              height: 0,
              borderLeftWidth: 9,
              borderRightWidth: 9,
              borderBottomWidth: 7,
              borderLeftColor: 'transparent',
              borderRightColor: 'transparent',
              borderBottomColor: color,
            }}
          />
          <View
            style={{
              width: 13,
              height: 9,
              borderWidth: 2,
              borderTopWidth: 0,
              borderColor: color,
              borderBottomLeftRadius: 2,
              borderBottomRightRadius: 2,
              alignItems: 'center',
              justifyContent: 'flex-end',
            }}
          >
            <View style={{ width: 4, height: 4, backgroundColor: color }} />
          </View>
        </View>
      )}

      {type === 'map' && (
        <View style={styles.iconBox}>
          <View
            style={{
              width: 14,
              height: 14,
              borderRadius: 7,
              borderWidth: 2.2,
              borderColor: color,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <View
              style={{
                width: 4,
                height: 4,
                borderRadius: 2,
                backgroundColor: color,
              }}
            />
          </View>
          <View
            style={{
              width: 0,
              height: 0,
              borderLeftWidth: 4,
              borderRightWidth: 4,
              borderTopWidth: 5,
              borderLeftColor: 'transparent',
              borderRightColor: 'transparent',
              borderTopColor: color,
              marginTop: -1,
            }}
          />
        </View>
      )}

      {type === 'camera' && (
        <View style={styles.iconBox}>
          <View
            style={{
              width: 7,
              height: 3,
              backgroundColor: color,
              borderTopLeftRadius: 2,
              borderTopRightRadius: 2,
              marginBottom: -1,
            }}
          />
          <View
            style={{
              width: 18,
              height: 13,
              borderRadius: 3,
              borderWidth: 2,
              borderColor: color,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <View
              style={{
                width: 6,
                height: 6,
                borderRadius: 3,
                borderWidth: 1.8,
                borderColor: color,
              }}
            />
          </View>
        </View>
      )}

      {type === 'audio' && (
        <View style={styles.audioBox}>
          <View style={[styles.bar, { height: 7, backgroundColor: color }]} />
          <View style={[styles.bar, { height: 14, backgroundColor: color }]} />
          <View style={[styles.bar, { height: 10, backgroundColor: color }]} />
          <View style={[styles.bar, { height: 15, backgroundColor: color }]} />
          <View style={[styles.bar, { height: 8, backgroundColor: color }]} />
        </View>
      )}
    </View>
  );
};

export const BottomTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopWidth: 1,
          borderTopColor: '#EFE7DA',
          height: 66,
          paddingBottom: 8,
          paddingTop: 6,
          elevation: 10,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.08,
          shadowRadius: 6,
        },
        tabBarActiveTintColor: '#8B1E1E',
        tabBarInactiveTintColor: '#8E827A',
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '700',
          marginTop: 2,
        },
      }}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeScreen}
        options={{
          tabBarLabel: 'Trang chủ',
          tabBarIcon: ({ color, focused }) => (
            <TabIcon type="home" color={color} focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="MapTab"
        component={CulturalMapScreen}
        options={{
          tabBarLabel: 'Bản đồ',
          tabBarIcon: ({ color, focused }) => (
            <TabIcon type="map" color={color} focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="ScannerTab"
        component={ScannerScreen}
        options={{
          tabBarLabel: 'Tra cứu ảnh',
          tabBarIcon: ({ color, focused }) => (
            <TabIcon type="camera" color={color} focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="AudioTourTab"
        component={AudioTourScreen}
        options={{
          tabBarLabel: 'Thư viện',
          tabBarIcon: ({ color, focused }) => (
            <TabIcon type="audio" color={color} focused={focused} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  iconPill: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconPillActive: {
    backgroundColor: '#FDF0EE',
  },
  iconBox: {
    width: 20,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  audioBox: {
    width: 20,
    height: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  bar: {
    width: 2.5,
    borderRadius: 1.5,
  },
});
