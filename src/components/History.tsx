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

interface HistoryProps {
  userId: string;
  onViewSummary: (summaryId: string) => void;
}

const History: React.FC<HistoryProps> = ({ userId, onViewSummary }) => {
  const [summaries, setSummaries] = useState<Summary[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'date' | 'name' | 'size'>('date');

  useEffect(() => {
    const allSummaries = JSON.parse(localStorage.getItem('summaries') || '[]');
    const userSummaries = allSummaries.filter((s: Summary) => s.userId === userId);
    setSummaries(userSummaries);
  }, [userId]);

  const handleDelete = (summaryId: string) => {
    if (window.confirm('Are you sure you want to delete this summary? This action cannot be undone.')) {
      const allSummaries = JSON.parse(localStorage.getItem('summaries') || '[]');
      const updatedSummaries = allSummaries.filter((s: Summary) => s.id !== summaryId);
      localStorage.setItem('summaries', JSON.stringify(updatedSummaries));
      setSummaries(prev => prev.filter(s => s.id !== summaryId));
    }
  };

  const filteredAndSortedSummaries = summaries
    .filter(summary => 
      summary.fileName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      summary.summary.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      switch (sortBy) {
        case 'date':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case 'name':
          return a.fileName.localeCompare(b.fileName);
        case 'size':
          return b.fileSize - a.fileSize;
        default:
          return 0;
      }
    });

  const formatFileSize = (bytes: number) => {
    return (bytes / 1024 / 1024).toFixed(2) + ' MB';
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return {
      date: date.toLocaleDateString(),
      time: date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
  };

  if (summaries.length === 0) {
    return (
      <div className="row justify-content-center">
        <div className="col-lg-6">
          <div className="card card-custom text-center">
            <div className="card-body p-5">
              <div className="icon-circle">
                <i className="bi bi-clock-history fs-2"></i>
              </div>
              <h3 className="fw-bold text-gradient mb-2">No Summaries Yet</h3>
              <p className="text-muted mb-4">
                You haven't uploaded any documents yet. Start by uploading your first document to generate summaries.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="text-center mb-4">
        <h2 className="fw-bold text-gradient mb-2">Summary History</h2>
        <p className="text-muted">View and manage all your document summaries</p>
      </div>

      {/* Search and Filter */}
      <div className="card card-custom mb-4">
        <div className="card-body p-4">
          <div className="row align-items-center">
            <div className="col-md-6 mb-3 mb-md-0">
              <div className="input-group">
                <span className="input-group-text">
                  <i className="bi bi-search"></i>
                </span>
                <input
                  type="text"
                  className="form-control form-control-custom"
                  placeholder="Search summaries..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div className="col-md-4 mb-3 mb-md-0">
              <select
                className="form-select form-control-custom"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'date' | 'name' | 'size')}
              >
                <option value="date">Sort by Date</option>
                <option value="name">Sort by Name</option>
                <option value="size">Sort by Size</option>
              </select>
            </div>
            <div className="col-md-2">
              <div className="text-muted small">
                {filteredAndSortedSummaries.length} of {summaries.length} summaries
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Summaries Grid */}
      <div className="row">
        {filteredAndSortedSummaries.map((summary) => {
          const { date, time } = formatDate(summary.createdAt);
          
          return (
            <div key={summary.id} className="col-lg-6 mb-4">
              <div className="card history-item h-100">
                <div className="card-body p-4">
                  {/* Header */}
                  <div className="d-flex align-items-start justify-content-between mb-3">
                    <div className="d-flex align-items-center flex-grow-1">
                      <div className="icon-circle bg-primary me-3" style={{ width: '40px', height: '40px' }}>
                        <i className="bi bi-file-text fs-6"></i>
                      </div>
                      <div className="flex-grow-1 min-width-0">
                        <h6 className="fw-bold mb-1 text-truncate">{summary.fileName}</h6>
                        <small className="text-muted">
                          {formatFileSize(summary.fileSize)}
                        </small>
                      </div>
                    </div>
                    <div className="dropdown">
                      <button
                        className="btn btn-sm btn-outline-secondary dropdown-toggle"
                        type="button"
                        data-bs-toggle="dropdown"
                      >
                        <i className="bi bi-three-dots"></i>
                      </button>
                      <ul className="dropdown-menu">
                        <li>
                          <button
                            className="dropdown-item text-danger"
                            onClick={() => handleDelete(summary.id)}
                          >
                            <i className="bi bi-trash me-2"></i>
                            Delete
                          </button>
                        </li>
                      </ul>
                    </div>
                  </div>

                  {/* Summary Preview */}
                  <div className="mb-3">
                    <p className="text-muted small mb-0" style={{ 
                      display: '-webkit-box',
                      WebkitLineClamp: 3,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden'
                    }}>
                      {summary.summary.substring(0, 120)}...
                    </p>
                  </div>

                  {/* Date and Time */}
                  <div className="d-flex align-items-center text-muted small mb-3">
                    <i className="bi bi-calendar me-1"></i>
                    <span className="me-3">{date}</span>
                    <span className="me-3">•</span>
                    <span>{time}</span>
                  </div>

                  {/* Action Button */}
                  <button
                    onClick={() => onViewSummary(summary.id)}
                    className="btn btn-gradient w-100"
                  >
                    <i className="bi bi-shield-lock me-2"></i>
                    View Summary
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredAndSortedSummaries.length === 0 && searchTerm && (
        <div className="row justify-content-center">
          <div className="col-lg-6">
            <div className="card card-custom text-center">
              <div className="card-body p-5">
                <div className="icon-circle">
                  <i className="bi bi-search fs-2"></i>
                </div>
                <h4 className="fw-bold mb-2">No Results Found</h4>
                <p className="text-muted">
                  No summaries match your search term "{searchTerm}". Try adjusting your search.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default History;