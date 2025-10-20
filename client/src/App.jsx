import { useState } from 'react'
import UploadSection from './components/UploadSection'
import SamplesSection from './components/SamplesSection'
import ResultsDisplay from './components/ResultsDisplay'
import './App.css'

function App() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('upload');

  const handleResult = (data) => {
    setResult(data);
    setError(null);
  };

  const handleError = (err) => {
    setError(err.message || 'An error occurred');
    setResult(null);
  };

  const handleClear = () => {
    setResult(null);
    setError(null);
  };

  return (
    <div className="app">
      <header className="header">
        <div className="container">
          <h1 className="title">OCR Extractor SaaS</h1>
          <p className="subtitle">Extract text from images and documents with AI-powered OCR</p>
        </div>
      </header>

      <main className="main">
        <div className="container">
          <div className="tabs">
            <button
              className={`tab ${activeTab === 'upload' ? 'active' : ''}`}
              onClick={() => setActiveTab('upload')}
            >
              Upload Document
            </button>
            <button
              className={`tab ${activeTab === 'samples' ? 'active' : ''}`}
              onClick={() => setActiveTab('samples')}
            >
              Try Sample Documents
            </button>
          </div>

          <div className="content">
            {activeTab === 'upload' && (
              <UploadSection
                onResult={handleResult}
                onError={handleError}
                loading={loading}
                setLoading={setLoading}
              />
            )}

            {activeTab === 'samples' && (
              <SamplesSection
                onResult={handleResult}
                onError={handleError}
                loading={loading}
                setLoading={setLoading}
              />
            )}

            {error && (
              <div className="error-message">
                <strong>Error:</strong> {error}
              </div>
            )}

            {result && (
              <ResultsDisplay
                result={result}
                onClear={handleClear}
              />
            )}
          </div>
        </div>
      </main>

      <footer className="footer">
        <div className="container">
          <p>Powered by Tesseract.js OCR Engine</p>
        </div>
      </footer>
    </div>
  )
}

export default App
