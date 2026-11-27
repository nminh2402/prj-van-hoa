import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

interface HeaderProps {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  rightAction?: React.ReactNode;
}

export const Header: React.FC<HeaderProps> = ({
  title,
  subtitle,
  onBack,
  rightAction,
}) => {
  return (
    <View style={styles.container}>
      {/* Họa tiết trang trí góc phải mang âm hưởng trống đồng */}
      <View style={styles.decorCircleOuter} pointerEvents="none" />
      <View style={styles.decorCircleInner} pointerEvents="none" />

      <View style={styles.row}>
        <View style={styles.left}>
          {onBack && (
            <TouchableOpacity
              onPress={onBack}
              style={styles.backButton}
              activeOpacity={0.8}
            >
              <Text style={styles.backText}>‹</Text>
            </TouchableOpacity>
          )}
          <View style={styles.titleBlock}>
            <View style={styles.titleRow}>
              {!onBack && <View style={styles.goldAccent} />}
              <Text style={styles.title} numberOfLines={1}>
                {title}
              </Text>
            </View>
            {subtitle && (
              <Text style={styles.subtitle} numberOfLines={1}>
                {subtitle}
              </Text>
            )}
          </View>
        </View>
        {rightAction && <View style={styles.right}>{rightAction}</View>}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#7D1919',
    paddingTop: 12,
    paddingBottom: 14,
    paddingHorizontal: 16,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    borderBottomWidth: 2,
    borderBottomColor: '#C8963E',
    overflow: 'hidden',
    elevation: 6,
    shadowColor: '#3A0A0A',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.28,
    shadowRadius: 6,
  },
  decorCircleOuter: {
    position: 'absolute',
    right: -24,
    top: -28,
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 1.5,
    borderColor: 'rgba(200, 150, 62, 0.22)',
  },
  decorCircleInner: {
    position: 'absolute',
    right: -6,
    top: -10,
    width: 74,
    height: 74,
    borderRadius: 37,
    backgroundColor: 'rgba(200, 150, 62, 0.08)',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  backButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(255, 248, 231, 0.16)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  backText: {
    color: '#FFF8E7',
    fontSize: 24,
    lineHeight: 26,
    marginTop: -2,
    fontWeight: '600',
  },
  titleBlock: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  goldAccent: {
    width: 4,
    height: 18,
    borderRadius: 2,
    backgroundColor: '#E5B45B',
    marginRight: 8,
  },
  title: {
    color: '#FFF8E7',
    fontSize: 19,
    fontWeight: '800',
    letterSpacing: 0.3,
    flexShrink: 1,
  },
  subtitle: {
    color: '#EAD7BA',
    fontSize: 12,
    marginTop: 3,
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 8,
  },
});
