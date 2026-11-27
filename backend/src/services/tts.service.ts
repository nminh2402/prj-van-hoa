import axios from 'axios';
import { logger } from '../utils/logger';

const audioCache = new Map<string, Buffer>();

function splitTextIntoChunks(text: string, maxLen = 180): string[] {
  const sentences = text
    .replace(/\s+/g, ' ')
    .trim()
    .split(/(?<=[.!?])\s+/);

  const chunks: string[] = [];
  let current = '';

  for (const sentence of sentences) {
    if (sentence.length > maxLen) {
      if (current) {
        chunks.push(current.trim());
        current = '';
      }
      const words = sentence.split(' ');
      let part = '';
      for (const word of words) {
        if ((part + ' ' + word).trim().length > maxLen) {
          if (part) chunks.push(part.trim());
          part = word;
        } else {
          part = (part + ' ' + word).trim();
        }
      }
      if (part) chunks.push(part.trim());
    } else if ((current + ' ' + sentence).trim().length > maxLen) {
      if (current) chunks.push(current.trim());
      current = sentence;
    } else {
      current = (current + ' ' + sentence).trim();
    }
  }
  if (current) chunks.push(current.trim());
  return chunks;
}

export class TtsService {
  /**
   * Tổng hợp giọng đọc thuyết minh tiếng Việt từ nội dung văn bản
   */
  static async synthesizeSpeech(
    text: string,
    _voice: 'northern' | 'southern' = 'northern'
  ): Promise<Buffer | null> {
    try {
      const normalized = text.trim();
      if (!normalized) return null;

      if (audioCache.has(normalized)) {
        return audioCache.get(normalized)!;
      }

      const chunks = splitTextIntoChunks(normalized, 180);
      logger.info(`Đang tạo audio thuyết minh tiếng Việt (${chunks.length} đoạn)...`);

      const buffers: Buffer[] = [];
      for (const chunk of chunks) {
        const url = `https://translate.google.com/translate_tts?ie=UTF-8&tl=vi&client=tw-ob&q=${encodeURIComponent(
          chunk
        )}`;
        const resp = await axios.get<ArrayBuffer>(url, {
          responseType: 'arraybuffer',
          headers: { 'User-Agent': 'Mozilla/5.0' },
          timeout: 10000,
        });
        buffers.push(Buffer.from(resp.data));
      }

      const merged = Buffer.concat(buffers);
      audioCache.set(normalized, merged);
      return merged;
    } catch (error) {
      logger.error('Lỗi khi chuyển văn bản thành giọng nói:', error);
      return null;
    }
  }
}
