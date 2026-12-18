import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export const SearchIcon = () => (
  <View style={styles.icon} accessible={false} importantForAccessibility="no">
    <View style={styles.lens} />
    <View style={styles.handle} />
  </View>
);

export const PlaceSearchButton = ({ onPress }: { onPress: () => void }) => (
  <Pressable
    accessibilityRole="button"
    accessibilityHint="Mở màn hình gợi ý du lịch"
    onPress={onPress}
    style={({ pressed }) => [styles.button, pressed && styles.pressed]}
  >
    <SearchIcon />
    <Text style={styles.label}>Tìm địa điểm du lịch</Text>
  </Pressable>
);

const styles = StyleSheet.create({
  button: {
    marginHorizontal: 16,
    marginTop: 12,
    minHeight: 48,
    paddingHorizontal: 14,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#FFFFFF',
    borderColor: '#E8DCC4',
    borderWidth: 1,
    borderRadius: 12,
  },
  pressed: { backgroundColor: '#F4EDE3' },
  label: { color: '#594B43', fontSize: 15, fontWeight: '500', flexShrink: 1 },
  icon: { width: 20, height: 20 },
  lens: {
    width: 14,
    height: 14,
    borderWidth: 2,
    borderRadius: 7,
    borderColor: '#8B1E1E',
  },
  handle: {
    position: 'absolute',
    top: 14,
    left: 11,
    width: 8,
    height: 2,
    borderRadius: 1,
    backgroundColor: '#8B1E1E',
    transform: [{ rotate: '45deg' }],
  },
});
