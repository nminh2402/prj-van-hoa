import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { Alert } from 'react-native';
import { AudioService } from '../services/audioService';
import { AudioMiniPlayer } from '../components/audio/AudioMiniPlayer';

interface AudioPlayerContextValue {
  isPlaying: boolean;
  currentTrack: { title: string; url: string } | null;
  currentTime: number;
  duration: number;
  playbackRate: number;
  play: (title: string, url: string) => void;
  togglePlay: () => void;
  seekTo: (seconds: number) => void;
  cycleSpeed: () => void;
  stop: () => void;
}

const SPEED_OPTIONS = [1.0, 1.25, 1.5, 2.0];

const AudioPlayerContext = createContext<AudioPlayerContextValue | null>(null);

export const AudioPlayerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState<{ title: string; url: string } | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1.0);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      AudioService.getCurrentTime(sec => {
        setCurrentTime(sec);
      });
    }, 350);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const play = useCallback((title: string, url: string) => {
    setCurrentTrack({ title, url });
    setCurrentTime(0);
    setDuration(0);
    setIsPlaying(true);
    AudioService.playAudio(
      url,
      () => {
        setIsPlaying(false);
        setCurrentTime(0);
      },
      () => {
        setIsPlaying(false);
        setCurrentTrack(null);
        setCurrentTime(0);
        setDuration(0);
        Alert.alert(
          'Không phát được thuyết minh',
          'Không thể tải âm thanh từ máy chủ. Vui lòng kiểm tra kết nối Backend và thử lại.'
        );
      },
      dur => setDuration(dur)
    );
  }, []);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      AudioService.pauseAudio();
      setIsPlaying(false);
    } else {
      AudioService.resumeAudio();
      setIsPlaying(true);
    }
  }, [isPlaying]);

  const seekTo = useCallback(
    (seconds: number) => {
      const clamped = Math.max(0, duration > 0 ? Math.min(seconds, duration) : seconds);
      AudioService.seekTo(clamped);
      setCurrentTime(clamped);
    },
    [duration]
  );

  const cycleSpeed = useCallback(() => {
    const idx = SPEED_OPTIONS.indexOf(playbackRate);
    const next = SPEED_OPTIONS[(idx + 1) % SPEED_OPTIONS.length];
    setPlaybackRate(next);
    AudioService.setSpeed(next);
  }, [playbackRate]);

  const stop = useCallback(() => {
    AudioService.stopAudio();
    setIsPlaying(false);
    setCurrentTrack(null);
    setCurrentTime(0);
    setDuration(0);
  }, []);

  return (
    <AudioPlayerContext.Provider
      value={{
        isPlaying,
        currentTrack,
        currentTime,
        duration,
        playbackRate,
        play,
        togglePlay,
        seekTo,
        cycleSpeed,
        stop,
      }}
    >
      {children}
      {currentTrack && (
        <AudioMiniPlayer
          title={currentTrack.title}
          isPlaying={isPlaying}
          currentTime={currentTime}
          duration={duration}
          playbackRate={playbackRate}
          onPlayPause={togglePlay}
          onSeek={seekTo}
          onCycleSpeed={cycleSpeed}
          onClose={stop}
        />
      )}
    </AudioPlayerContext.Provider>
  );
};

export const useAudioPlayerContext = () => {
  const ctx = useContext(AudioPlayerContext);
  if (!ctx) {
    throw new Error('useAudioPlayer must be used within AudioPlayerProvider');
  }
  return ctx;
};

