import { useAudioPlayerContext } from '../contexts/AudioPlayerContext';

export const useAudioPlayer = () => {
  return useAudioPlayerContext();
};
