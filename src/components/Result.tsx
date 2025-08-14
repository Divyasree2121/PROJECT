import React, { useState, useEffect } from 'react';

interface Summary {
  id: string;
  userId: string;
  fileName: string;
  fileSize: number;
  fileType: string;
  content: string;
  summary: string;
  password: string;
  createdAt: string;
}

interface ResultProps {
  summaryId: string | null;
  onBack: () => void;
}

const Result: React.FC<ResultProps> = ({ summaryId, onBack }) => {
  const [summary, setSummary] = useState<Summary | null>(null);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (summaryId) {
      const summaries = JSON.parse(localStorage.getItem('summaries') || '[]');
      const foundSummary = summaries.find((s: Summary) => s.id === summaryId);
      setSummary(foundSummary || null);
    }
  }, [summaryId]);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!summary) {
      setError('Summary not found');
      return;
    }

    if (password === summary.password) {
      setIsUnlocked(true);
    } else {
      setError('Invalid password. Please try again.');
    }
  };

  if (!summary) {
    return (
      <div className="row justify-content-center">
        <div className="col-lg-6">
          <div className="card card-custom text-center">
            <div className="card-body p-5">
              <div className="icon-circle bg-danger">
                <i className="bi bi-exclamation-triangle fs-2"></i>
              </div>
              <h3 className="fw-bold mb-2">Summary Not Found</h3>
              <p className="text-muted mb-4">The requested summary could not be found.</p>
              <button onClick={onBack} className="btn btn-gradient">
                <i className="bi bi-arrow-left me-2"></i>
                Back to History
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!isUnlocked) {
    return (
      <div className="row justify-content-center">
        <div className="col-lg-6">
          <div className="card card-custom fade-in">
            <div className="card-body p-5">
              {/* Header */}
              <div className="text-center mb-4">
                <button onClick={onBack} className="btn btn-link text-decoration-none mb-3">
                  <i className="bi bi-arrow-left me-2"></i>
                  Back to History
                </button>
                
                <div className="icon-circle">
                  <i className="bi bi-shield-lock fs-2"></i>
                </div>
                <h3 className="fw-bold text-gradient mb-2">Enter Password</h3>
                <p className="text-muted">This summary is password protected</p>
              </div>

              {/* File Info */}
              <div className="alert alert-info d-flex align-items-center mb-4">
                <i className="bi bi-file-text fs-4 me-3"></i>
                <div>
                  <h6 className="mb-1">{summary.fileName}</h6>
                  <small className="text-muted">
                    Created on {new Date(summary.createdAt).toLocaleDateString()} at{' '}
                    {new Date(summary.createdAt).toLocaleTimeString()}
                  </small>
                </div>
              </div>

              {/* Password Form */}
              <form onSubmit={handleUnlock}>
                {error && (
                  <div className="alert alert-danger d-flex align-items-center mb-3">
                    <i className="bi bi-exclamation-triangle me-2"></i>
                    {error}
                  </div>
                )}

                <div className="mb-4">
                  <label htmlFor="password" className="form-label fw-medium">
                    Summary Password
                  </label>
                  <div className="input-group">
                    <span className="input-group-text">
                      <i className="bi bi-key"></i>
                    </span>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      className="form-control form-control-custom"
                      id="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter the password you created"
                      required
                    />
                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
                    </button>
                  </div>
                </div>

                <button type="submit" className="btn btn-gradient w-100">
                  <i className="bi bi-unlock me-2"></i>
                  Unlock Summary
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="row justify-content-center">
      <div className="col-lg-8">
        <div className="mb-3">
          <button onClick={onBack} className="btn btn-link text-decoration-none">
            <i className="bi bi-arrow-left me-2"></i>
            Back to History
          </button>
        </div>

        {/* Header Card */}
        <div className="card card-custom mb-4">
          <div className="card-body p-4">
            <div className="d-flex align-items-center justify-content-between">
              <div className="d-flex align-items-center">
                <div className="icon-circle bg-success me-3" style={{ width: '50px', height: '50px' }}>
                  <i className="bi bi-file-text fs-5"></i>
                </div>
                <div>
                  <h4 className="mb-1">{summary.fileName}</h4>
                  <div className="d-flex align-items-center text-muted small">
                    <i className="bi bi-calendar me-1"></i>
                    <span className="me-3">{new Date(summary.createdAt).toLocaleDateString()}</span>
                    <span className="me-3">•</span>
                    <span>{(summary.fileSize / 1024 / 1024).toFixed(2)} MB</span>
                  </div>
                </div>
              </div>
              <div className="badge bg-success fs-6">
                <i className="bi bi-shield-check me-1"></i>
                Unlocked
              </div>
            </div>
          </div>
        </div>

        {/* Summary Content */}
        <div className="card card-custom">
          <div className="card-body p-5">
            <div className="d-flex align-items-center mb-4">
              <div className="icon-circle bg-primary me-3" style={{ width: '40px', height: '40px' }}>
                <i className="bi bi-robot fs-6"></i>
              </div>
              <h3 className="fw-bold text-gradient mb-0">AI-Generated Summary</h3>
            </div>
            
            <div className="summary-card">
              <p className="fs-5 lh-lg mb-0">
                {summary.summary}
              </p>
            </div>

            {/* Summary Stats */}
            <div className="row mt-4 pt-4 border-top">
              <div className="col-md-4 text-center">
                <div className="p-3 bg-light rounded">
                  <div className="fs-3 fw-bold text-primary">
                    {summary.summary.split(' ').length}
                  </div>
                  <small className="text-muted">Words in Summary</small>
                </div>
              </div>
              <div className="col-md-4 text-center">
                <div className="p-3 bg-light rounded">
                  <div className="fs-3 fw-bold text-success">
                    {Math.round((summary.summary.length / summary.content.length) * 100)}%
                  </div>
                  <small className="text-muted">Compression Ratio</small>
                </div>
              </div>
              <div className="col-md-4 text-center">
                <div className="p-3 bg-light rounded">
                  <div className="fs-3 fw-bold text-info">
                    {new Date(summary.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                  <small className="text-muted">Generated At</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Result;