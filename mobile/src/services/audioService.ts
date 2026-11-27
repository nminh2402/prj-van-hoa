import Sound from 'react-native-sound';

// Cho phép phát âm thanh ở chế độ im lặng của iOS
Sound.setCategory('Playback');

export class AudioService {
  private static soundInstance: Sound | null = null;
  private static currentSpeed = 1.0;

  static playAudio(
    url: string,
    onComplete?: () => void,
    onError?: (error: any) => void,
    onReady?: (durationSeconds: number) => void
  ) {
    this.stopAudio();

    this.soundInstance = new Sound(url, undefined, error => {
      if (error) {
        console.error('Lỗi nạp audio:', error);
        onError?.(error);
        return;
      }

      const duration = this.soundInstance?.getDuration() || 0;
      onReady?.(duration);

      if (this.currentSpeed !== 1.0) {
        try {
          this.soundInstance?.setSpeed(this.currentSpeed);
        } catch {}
      }

      this.soundInstance?.play(success => {
        if (success) {
          onComplete?.();
        } else {
          console.warn('Phát audio bị gián đoạn');
        }
      });
    });
  }

  static pauseAudio() {
    if (this.soundInstance) {
      this.soundInstance.pause();
    }
  }

  static resumeAudio() {
    if (this.soundInstance) {
      this.soundInstance.play();
    }
  }

  static seekTo(seconds: number) {
    if (this.soundInstance) {
      const clamped = Math.max(0, seconds);
      this.soundInstance.setCurrentTime(clamped);
    }
  }

  static setSpeed(rate: number) {
    this.currentSpeed = rate;
    if (this.soundInstance) {
      try {
        this.soundInstance.setSpeed(rate);
      } catch {}
    }
  }

  static getCurrentTime(cb: (seconds: number) => void) {
    if (this.soundInstance) {
      this.soundInstance.getCurrentTime(seconds => {
        cb(seconds);
      });
    }
  }

  static stopAudio() {
    if (this.soundInstance) {
      this.soundInstance.stop(() => {
        this.soundInstance?.release();
        this.soundInstance = null;
      });
    }
  }
}
