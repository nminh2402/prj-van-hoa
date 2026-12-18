import Sound from 'react-native-sound';

// Cho phép phát âm thanh ở chế độ im lặng của iOS
Sound.setCategory('Playback');

export class AudioService {
  private static soundInstance: Sound | null = null;
  private static currentSpeed = 1.0;
  private static onCompleteCallback?: () => void;

  static playAudio(
    url: string,
    onComplete?: () => void,
    onError?: (error: any) => void,
    onReady?: (durationSeconds: number) => void
  ) {
    this.stopAudio();
    this.onCompleteCallback = onComplete;

    const sound = new Sound(url, undefined, error => {
      // Bỏ qua nếu đã có bài khác thay thế hoặc đã gọi stopAudio()
      if (this.soundInstance !== sound) {
        sound.release();
        return;
      }

      if (error) {
        console.log('[AudioService] Lỗi nạp audio:', error);
        sound.release();
        this.soundInstance = null;
        onError?.(error);
        return;
      }

      const duration = sound.getDuration() || 0;
      onReady?.(duration);

      if (this.currentSpeed !== 1.0) {
        try {
          sound.setSpeed(this.currentSpeed);
        } catch {}
      }

      sound.play(success => {
        if (this.soundInstance !== sound) return;
        if (success) {
          this.onCompleteCallback?.();
        } else {
          console.log('[AudioService] Phát audio bị gián đoạn');
        }
      });
    });

    this.soundInstance = sound;
  }

  static pauseAudio() {
    if (this.soundInstance) {
      this.soundInstance.pause();
    }
  }

  static resumeAudio() {
    const sound = this.soundInstance;
    if (sound) {
      if (this.currentSpeed !== 1.0) {
        try {
          sound.setSpeed(this.currentSpeed);
        } catch {}
      }
      sound.play(success => {
        if (this.soundInstance !== sound) return;
        if (success) {
          this.onCompleteCallback?.();
        }
      });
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
    const prev = this.soundInstance;
    this.soundInstance = null;
    this.onCompleteCallback = undefined;
    if (prev) {
      prev.stop(() => {
        prev.release();
      });
    }
  }
}
