import { useState, useEffect } from 'react';
import { getSamples, processSample } from '../services/api';

function SamplesSection({ onResult, onError, loading, setLoading }) {
  const [samples, setSamples] = useState([]);
  const [loadingSamples, setLoadingSamples] = useState(true);
  const [selectedSample, setSelectedSample] = useState(null);

  useEffect(() => {
    loadSamples();
  }, []);

  const loadSamples = async () => {
    try {
      setLoadingSamples(true);
      const data = await getSamples();
      setSamples(data.samples || []);
    } catch (err) {
      console.error('Failed to load samples:', err);
      onError(err);
    } finally {
      setLoadingSamples(false);
    }
  };

  const handleProcessSample = async (sampleName) => {
    setLoading(true);
    setSelectedSample(sampleName);
    try {
      const result = await processSample(sampleName);
      onResult(result);
    } catch (err) {
      onError(err);
    } finally {
      setLoading(false);
    }
  };

  if (loadingSamples) {
    return <div className="loading">Loading sample documents...</div>;
  }

  if (samples.length === 0) {
    return (
      <div className="no-samples">
        <p>No sample documents available yet.</p>
        <p className="hint">Add sample images to the server/samples directory to get started.</p>
      </div>
    );
  }

  return (
    <div className="samples-section">
      <h2>Try our sample documents</h2>
      <p className="section-description">Click on any sample to extract text</p>

      <div className="samples-grid">
        {samples.map((sample) => (
          <div
            key={sample.name}
            className={`sample-card ${selectedSample === sample.name ? 'selected' : ''}`}
            onClick={() => !loading && handleProcessSample(sample.name)}
          >
            <div className="sample-image">
              <img src={sample.url} alt={sample.displayName} />
            </div>
            <div className="sample-info">
              <p className="sample-name">{sample.displayName}</p>
            </div>
            {loading && selectedSample === sample.name && (
              <div className="sample-loading">Processing...</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default SamplesSection;
