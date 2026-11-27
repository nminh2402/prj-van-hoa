import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  GestureResponderEvent,
} from 'react-native';

interface AudioMiniPlayerProps {
  title: string;
  isPlaying: boolean;
  currentTime?: number;
  duration?: number;
  playbackRate?: number;
  onPlayPause: () => void;
  onSeek?: (seconds: number) => void;
  onCycleSpeed?: () => void;
  onClose?: () => void;
  onPressCard?: () => void;
}

function formatSeconds(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

export const AudioMiniPlayer: React.FC<AudioMiniPlayerProps> = ({
  title,
  isPlaying,
  currentTime = 0,
  duration = 0,
  playbackRate = 1.0,
  onPlayPause,
  onSeek,
  onCycleSpeed,
  onClose,
  onPressCard,
}) => {
  const [barWidth, setBarWidth] = useState(0);
  const progress = duration > 0 ? Math.min(1, Math.max(0, currentTime / duration)) : 0;

  const handleBarTouch = (e: GestureResponderEvent) => {
    if (!onSeek || barWidth <= 0 || duration <= 0) return;
    const x = Math.max(0, Math.min(e.nativeEvent.locationX, barWidth));
    onSeek((x / barWidth) * duration);
  };

  return (
    <View style={styles.wrapper}>
      {/* Thanh tua tiến độ */}
      <View style={styles.progressSection}>
        <Text style={styles.timeText}>{formatSeconds(currentTime)}</Text>
        <View
          style={styles.barTouchArea}
          onLayout={e => setBarWidth(e.nativeEvent.layout.width)}
          onStartShouldSetResponder={() => true}
          onMoveShouldSetResponder={() => true}
          onResponderGrant={handleBarTouch}
          onResponderMove={handleBarTouch}
        >
          <View style={styles.barTrack}>
            <View style={[styles.barFill, { width: `${progress * 100}%` }]} />
          </View>
          <View style={[styles.barThumb, { left: `${progress * 100}%` }]} />
        </View>
        <Text style={styles.timeText}>{formatSeconds(duration)}</Text>
      </View>

      {/* Hàng điều khiển */}
      <View style={styles.container}>
        <TouchableOpacity
          activeOpacity={0.9}
          style={styles.left}
          onPress={onPressCard}
        >
          <View style={styles.info}>
            <Text style={styles.label}>Thuyết minh tự động</Text>
            <Text style={styles.title} numberOfLines={1}>
              {title}
            </Text>
          </View>
        </TouchableOpacity>

        <View style={styles.actions}>
          {onSeek && (
            <TouchableOpacity
              style={styles.smallBtn}
              onPress={() => onSeek(currentTime - 5)}
            >
              <Text style={styles.smallBtnText}>-5s</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity style={styles.playButton} onPress={onPlayPause}>
            <Text style={styles.playIcon}>{isPlaying ? '⏸' : '▶'}</Text>
          </TouchableOpacity>

          {onSeek && (
            <TouchableOpacity
              style={styles.smallBtn}
              onPress={() => onSeek(currentTime + 5)}
            >
              <Text style={styles.smallBtnText}>+5s</Text>
            </TouchableOpacity>
          )}

          {onCycleSpeed && (
            <TouchableOpacity style={styles.speedBtn} onPress={onCycleSpeed}>
              <Text style={styles.speedText}>{playbackRate}x</Text>
            </TouchableOpacity>
          )}

          {onClose && (
            <TouchableOpacity style={styles.closeButton} onPress={onClose}>
              <Text style={styles.closeIcon}>✕</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: '#2A1B16',
    borderTopWidth: 2,
    borderTopColor: '#C8963E',
    paddingTop: 8,
    paddingBottom: 10,
    paddingHorizontal: 14,
    elevation: 8,
  },
  progressSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  timeText: {
    fontSize: 10,
    color: '#E0C9A6',
    fontWeight: '600',
    width: 34,
    textAlign: 'center',
  },
  barTouchArea: {
    flex: 1,
    height: 20,
    justifyContent: 'center',
    position: 'relative',
  },
  barTrack: {
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.2)',
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    backgroundColor: '#C8963E',
  },
  barThumb: {
    position: 'absolute',
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#FFF8E7',
    marginLeft: -6,
    borderWidth: 2,
    borderColor: '#C8963E',
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  left: {
    flex: 1,
    marginRight: 8,
  },
  info: {
    flex: 1,
  },
  label: {
    color: '#E0C9A6',
    fontSize: 10,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  title: {
    color: '#FFF8E7',
    fontSize: 13,
    fontWeight: '700',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  smallBtn: {
    paddingHorizontal: 6,
    paddingVertical: 5,
    borderRadius: 6,
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
  smallBtnText: {
    color: '#FFF8E7',
    fontSize: 11,
    fontWeight: '700',
  },
  playButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#C8963E',
    justifyContent: 'center',
    alignItems: 'center',
  },
  playIcon: {
    color: '#FFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
  speedBtn: {
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#C8963E',
    backgroundColor: 'rgba(200,150,62,0.18)',
  },
  speedText: {
    color: '#FFF8E7',
    fontSize: 11,
    fontWeight: '800',
  },
  closeButton: {
    padding: 4,
  },
  closeIcon: {
    color: '#A8968A',
    fontSize: 16,
  },
});
