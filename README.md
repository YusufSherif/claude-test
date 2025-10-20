# OCR Extractor SaaS

A modern web application that provides OCR (Optical Character Recognition) as a service, allowing users to extract text from images and documents.

## Features

- **Upload Documents**: Drag and drop or browse to upload images and PDFs
- **Sample Documents**: Test the service with predefined sample documents
- **Real-time OCR**: Extract text using Tesseract.js OCR engine
- **Rich Results**: View confidence scores, word count, and detailed statistics
- **Export Options**: Copy to clipboard or download extracted text as .txt file
- **Modern UI**: Responsive design that works on desktop and mobile devices

## Tech Stack

### Backend
- **Node.js** with Express
- **Tesseract.js** for OCR processing
- **Multer** for file uploads
- **Sharp** for image processing

### Frontend
- **React 18** for UI
- **Vite** for fast development and building
- **Axios** for API calls
- **CSS3** for styling

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ocr-saas-extractor
   ```

2. **Install dependencies**

   Install root dependencies:
   ```bash
   npm install
   ```

   Install client dependencies:
   ```bash
   cd client
   npm install
   cd ..
   ```

3. **Generate sample documents** (optional)

   Generate sample test documents:
   ```bash
   node server/samples/sample-generator.js
   ```

   Or manually add your own sample images to the `server/samples/` directory.

## Usage

### Development Mode

Run both the backend server and frontend development server concurrently:

```bash
npm run dev
```

This will start:
- Backend API server on `http://localhost:3001`
- Frontend development server on `http://localhost:3000`

### Production Build

Build the frontend for production:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

### Individual Commands

Run backend server only:
```bash
npm run server
```

Run frontend development server only:
```bash
npm run client
```

## API Endpoints

### Upload Document
```
POST /api/ocr/upload
Content-Type: multipart/form-data
Body: { document: <file> }
```

### Process Sample Document
```
POST /api/ocr/process-sample
Content-Type: application/json
Body: { sampleName: "filename.png" }
```

### Get Sample Documents
```
GET /api/ocr/samples
```

### Upload Document (Detailed)
```
POST /api/ocr/upload-detailed
Content-Type: multipart/form-data
Body: { document: <file> }
```
Returns detailed OCR results including word positions and bounding boxes.

## Project Structure

```
ocr-saas-extractor/
├── server/
│   ├── index.js              # Express server
│   ├── routes/
│   │   └── ocr.js            # OCR API routes
│   ├── services/
│   │   └── ocrService.js     # Tesseract OCR service
│   ├── middleware/
│   │   └── upload.js         # Multer file upload config
│   ├── uploads/              # User uploaded files
│   └── samples/              # Predefined sample documents
│       └── sample-generator.js
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── UploadSection.jsx
│   │   │   ├── SamplesSection.jsx
│   │   │   └── ResultsDisplay.jsx
│   │   ├── services/
│   │   │   └── api.js        # API client
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── package.json
└── README.md
```

## Supported File Formats

- **Images**: JPEG, JPG, PNG, GIF, BMP, TIFF
- **Documents**: PDF
- **Max file size**: 10MB

## How It Works

1. **Upload**: Users upload an image or select a sample document
2. **Processing**: The backend receives the file and passes it to Tesseract.js
3. **OCR Extraction**: Tesseract analyzes the image and extracts text
4. **Results**: The extracted text, confidence score, and statistics are returned
5. **Display**: Users can view, copy, or download the extracted text

## Features Breakdown

### Upload Section
- Drag and drop interface
- File browser fallback
- Image preview before processing
- File size and type validation

### Sample Documents Section
- Grid view of available samples
- Click to process any sample
- Visual feedback during processing

### Results Display
- Side-by-side view of original and extracted text
- Statistics dashboard (confidence, word count, line count, block count)
- Copy to clipboard functionality
- Download as .txt file
- Clean, readable text formatting

## Configuration

### Backend Port
Default: `3001`
Change in `server/index.js`:
```javascript
const PORT = process.env.PORT || 3001;
```

### Frontend Port
Default: `3000`
Change in `client/vite.config.js`:
```javascript
server: {
  port: 3000
}
```

### Upload Limits
Change in `server/middleware/upload.js`:
```javascript
limits: {
  fileSize: 10 * 1024 * 1024 // 10MB
}
```

## Troubleshooting

### Tesseract Worker Issues
If you encounter issues with Tesseract initialization, ensure you have a stable internet connection as it downloads language data files on first use.

### Upload Errors
- Check file size is under 10MB
- Verify file format is supported
- Ensure `server/uploads/` directory exists and is writable

### Sample Documents Not Showing
- Run the sample generator: `node server/samples/sample-generator.js`
- Or manually add image files to `server/samples/` directory

## Future Enhancements

- User authentication and document management
- Support for multiple languages
- Batch processing
- PDF page-by-page processing
- Advanced image preprocessing (rotation, noise reduction)
- Cloud storage integration
- API key authentication for programmatic access
- Webhook support for async processing

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Support

For issues and questions, please create an issue in the GitHub repository.
