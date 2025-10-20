import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs/promises';
import upload from '../middleware/upload.js';
import ocrService from '../services/ocrService.js';

const router = express.Router();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Upload and process document
router.post('/upload', upload.single('document'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const filePath = req.file.path;
    const result = await ocrService.extractText(filePath);

    res.json({
      success: true,
      filename: req.file.filename,
      originalName: req.file.originalname,
      fileUrl: `/uploads/${req.file.filename}`,
      result: result
    });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({
      error: 'Failed to process document',
      message: error.message
    });
  }
});

// Process predefined sample document
router.post('/process-sample', async (req, res) => {
  try {
    const { sampleName } = req.body;

    if (!sampleName) {
      return res.status(400).json({ error: 'Sample name is required' });
    }

    const samplePath = path.join(__dirname, '../samples', sampleName);

    // Check if sample exists
    try {
      await fs.access(samplePath);
    } catch {
      return res.status(404).json({ error: 'Sample document not found' });
    }

    const result = await ocrService.extractText(samplePath);

    res.json({
      success: true,
      sampleName: sampleName,
      fileUrl: `/samples/${sampleName}`,
      result: result
    });
  } catch (error) {
    console.error('Sample processing error:', error);
    res.status(500).json({
      error: 'Failed to process sample document',
      message: error.message
    });
  }
});

// Get list of sample documents
router.get('/samples', async (req, res) => {
  try {
    const samplesDir = path.join(__dirname, '../samples');
    const files = await fs.readdir(samplesDir);

    const samples = files
      .filter(file => {
        const ext = path.extname(file).toLowerCase();
        return ['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.tiff'].includes(ext);
      })
      .map(file => ({
        name: file,
        url: `/samples/${file}`,
        displayName: file.replace(/\.[^/.]+$/, '').replace(/-/g, ' ')
      }));

    res.json({
      success: true,
      samples: samples
    });
  } catch (error) {
    console.error('Error listing samples:', error);
    res.status(500).json({
      error: 'Failed to list sample documents',
      message: error.message
    });
  }
});

// Get detailed OCR results with bounding boxes
router.post('/upload-detailed', upload.single('document'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const filePath = req.file.path;
    const result = await ocrService.extractTextWithDetails(filePath);

    res.json({
      success: true,
      filename: req.file.filename,
      originalName: req.file.originalname,
      fileUrl: `/uploads/${req.file.filename}`,
      result: result
    });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({
      error: 'Failed to process document',
      message: error.message
    });
  }
});

export default router;
