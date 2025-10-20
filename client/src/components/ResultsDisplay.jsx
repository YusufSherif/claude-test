import { useState } from 'react';

function ResultsDisplay({ result, onClear }) {
  const [copied, setCopied] = useState(false);

  const handleCopyText = () => {
    navigator.clipboard.writeText(result.result.text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([result.result.text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `extracted-text-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="results-display">
      <div className="results-header">
        <h2>Extraction Results</h2>
        <button className="btn btn-small" onClick={onClear}>
          New Extraction
        </button>
      </div>

      <div className="results-content">
        <div className="results-left">
          <h3>Original Document</h3>
          <div className="document-preview">
            <img src={result.fileUrl} alt="Processed document" />
          </div>
        </div>

        <div className="results-right">
          <div className="stats">
            <h3>Statistics</h3>
            <div className="stats-grid">
              <div className="stat">
                <span className="stat-label">Confidence:</span>
                <span className="stat-value">{result.result.confidence?.toFixed(2)}%</span>
              </div>
              <div className="stat">
                <span className="stat-label">Words:</span>
                <span className="stat-value">{result.result.words}</span>
              </div>
              <div className="stat">
                <span className="stat-label">Lines:</span>
                <span className="stat-value">{result.result.lines}</span>
              </div>
              <div className="stat">
                <span className="stat-label">Blocks:</span>
                <span className="stat-value">{result.result.blocks}</span>
              </div>
            </div>
          </div>

          <div className="extracted-text">
            <div className="text-header">
              <h3>Extracted Text</h3>
              <div className="text-actions">
                <button
                  className="btn btn-small btn-secondary"
                  onClick={handleCopyText}
                >
                  {copied ? 'Copied!' : 'Copy'}
                </button>
                <button
                  className="btn btn-small btn-secondary"
                  onClick={handleDownload}
                >
                  Download
                </button>
              </div>
            </div>
            <div className="text-content">
              <pre>{result.result.text || 'No text detected'}</pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ResultsDisplay;
