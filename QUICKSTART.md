# Quick Start Guide

Get up and running with OCR Extractor SaaS in 3 simple steps!

## Prerequisites
- Node.js v16+ installed
- npm or yarn

## Installation & Setup

### 1. Install Dependencies

```bash
# Install root dependencies
npm install

# Install client dependencies
cd client
npm install
cd ..
```

### 2. Generate Sample Documents (Optional)

```bash
node server/samples/sample-generator.js
```

This creates three sample documents:
- `invoice-sample.png` - Sample invoice document
- `receipt-sample.png` - Sample receipt
- `business-card.png` - Sample business card

### 3. Start the Application

```bash
npm run dev
```

This starts both the backend (port 3001) and frontend (port 3000) servers.

## Access the Application

Open your browser and navigate to:

```
http://localhost:3000
```

## What You Can Do

### Upload Your Own Documents
1. Click on the "Upload Document" tab
2. Drag and drop an image or click to browse
3. Supported formats: JPEG, PNG, GIF, BMP, TIFF, PDF
4. Click "Extract Text" to process
5. View results, copy text, or download as .txt

### Try Sample Documents
1. Click on the "Try Sample Documents" tab
2. Click on any sample document
3. OCR will process automatically
4. View extracted text and statistics

## Features Overview

- **Drag & Drop Upload**: Easy file upload interface
- **Real-time OCR**: Fast text extraction using Tesseract.js
- **Statistics Dashboard**: View confidence scores, word count, line count
- **Export Options**: Copy to clipboard or download as text file
- **Responsive Design**: Works on desktop and mobile

## API Endpoints

### Upload and Process
```bash
curl -X POST http://localhost:3001/api/ocr/upload \
  -F "document=@/path/to/image.png"
```

### Process Sample
```bash
curl -X POST http://localhost:3001/api/ocr/process-sample \
  -H "Content-Type: application/json" \
  -d '{"sampleName": "invoice-sample.png"}'
```

### List Samples
```bash
curl http://localhost:3001/api/ocr/samples
```

## Troubleshooting

**Port already in use?**
- Backend: Change port in `server/index.js`
- Frontend: Change port in `client/vite.config.js`

**Samples not showing?**
- Run: `node server/samples/sample-generator.js`
- Or add your own images to `server/samples/`

**Dependencies issues?**
- Delete `node_modules` folders and `package-lock.json`
- Run `npm install` again

## Next Steps

- Add your own sample documents to `server/samples/`
- Customize the UI in `client/src/App.css`
- Explore the API endpoints for integration
- Check out `README.md` for detailed documentation

## Need Help?

- See full documentation in `README.md`
- Check the project structure
- Review the code comments
- Create an issue on GitHub

Happy OCR processing!
