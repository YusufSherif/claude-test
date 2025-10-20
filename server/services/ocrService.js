import Tesseract from 'tesseract.js';
import fs from 'fs/promises';
import path from 'path';

class OCRService {
  constructor() {
    this.worker = null;
  }

  async initialize() {
    if (!this.worker) {
      this.worker = await Tesseract.createWorker('eng');
    }
    return this.worker;
  }

  async extractText(imagePath, options = {}) {
    try {
      await this.initialize();

      const { data } = await this.worker.recognize(imagePath);

      return {
        text: data.text,
        confidence: data.confidence,
        words: data.words.length,
        lines: data.lines.length,
        blocks: data.blocks.length,
        processingTime: Date.now()
      };
    } catch (error) {
      console.error('OCR extraction error:', error);
      throw new Error(`Failed to extract text: ${error.message}`);
    }
  }

  async extractTextWithDetails(imagePath) {
    try {
      await this.initialize();

      const { data } = await this.worker.recognize(imagePath);

      return {
        text: data.text,
        confidence: data.confidence,
        words: data.words.map(word => ({
          text: word.text,
          confidence: word.confidence,
          bbox: word.bbox
        })),
        lines: data.lines.map(line => ({
          text: line.text,
          confidence: line.confidence,
          bbox: line.bbox
        })),
        blocks: data.blocks.map(block => ({
          text: block.text,
          confidence: block.confidence,
          bbox: block.bbox
        })),
        processingTime: Date.now()
      };
    } catch (error) {
      console.error('OCR extraction error:', error);
      throw new Error(`Failed to extract text with details: ${error.message}`);
    }
  }

  async terminate() {
    if (this.worker) {
      await this.worker.terminate();
      this.worker = null;
    }
  }
}

export default new OCRService();
