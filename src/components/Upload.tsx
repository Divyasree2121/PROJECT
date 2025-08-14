import React, { useState, useRef } from 'react';

interface UploadProps {
  userId: string;
}

const UploadPage: React.FC<UploadProps> = ({ userId }) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileContent, setFileContent] = useState<string>('');
  const [userPassword, setUserPassword] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const generateSummary = (content: string): string => {
    // Simulate AI summary generation based on content
    const summaries = [
      "This document provides a comprehensive analysis of market trends, highlighting key growth opportunities and potential risks. The research indicates a 15% increase in consumer demand over the next quarter, with particular strength in the technology and healthcare sectors.",
      "The report outlines strategic recommendations for operational efficiency improvements, including process automation and resource optimization. Implementation of these measures could result in cost savings of approximately 20-25% within the first year.",
      "This technical documentation covers system architecture and implementation guidelines. Key features include scalable infrastructure, security protocols, and performance monitoring capabilities designed to handle enterprise-level workloads.",
      "The financial analysis reveals positive cash flow projections and sustainable growth patterns. Investment opportunities are identified in emerging markets with projected ROI of 12-18% over a three-year period.",
      "This proposal presents innovative solutions for sustainable development and environmental impact reduction. The recommended approach could decrease carbon footprint by 30% while maintaining operational excellence."
    ];
    
    return summaries[Math.floor(Math.random() * summaries.length)];
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    const files = e.dataTransfer.files;
    if (files && files[0]) {
      handleFileSelection(files[0]);
    }
  };

  const handleFileSelection = async (file: File) => {
    const allowedTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'text/plain'
    ];

    if (!allowedTypes.includes(file.type)) {
      alert('Please select a PDF, Word document, or text file.');
      return;
    }

    if (file.size > 10 * 1024 * 1024) { // 10MB limit
      alert('File size must be less than 10MB.');
      return;
    }

    setSelectedFile(file);
    
    // Read file content (simulate for demo)
    if (file.type === 'text/plain') {
      const reader = new FileReader();
      reader.onload = (e) => {
        setFileContent(e.target?.result as string || 'File content loaded successfully.');
        setShowContent(true);
      };
      reader.readAsText(file);
    } else {
      // For PDF/Word files, simulate content extraction
      setFileContent(`Content extracted from ${file.name}. This is a simulation of the document content that would be processed by the AI summarization system.`);
      setShowContent(true);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files[0]) {
      handleFileSelection(files[0]);
    }
  };

  const handleSaveSummary = async () => {
    if (!selectedFile || !userPassword.trim()) {
      alert('Please select a file and enter a password.');
      return;
    }

    if (userPassword.length < 4) {
      alert('Password must be at least 4 characters long.');
      return;
    }

    setIsProcessing(true);

    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 2000));

    const summary = generateSummary(fileContent);

    const summaryData = {
      id: Date.now().toString(),
      userId,
      fileName: selectedFile.name,
      fileSize: selectedFile.size,
      fileType: selectedFile.type,
      content: fileContent,
      summary,
      password: userPassword,
      createdAt: new Date().toISOString()
    };

    // Save to localStorage
    const existingSummaries = JSON.parse(localStorage.getItem('summaries') || '[]');
    existingSummaries.push(summaryData);
    localStorage.setItem('summaries', JSON.stringify(existingSummaries));

    alert('Summary saved successfully! You can now view it in your history.');

    // Reset form
    setSelectedFile(null);
    setFileContent('');
    setUserPassword('');
    setShowContent(false);
    setIsProcessing(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-lg-8">
        <div className="card card-custom fade-in">
          <div className="card-body p-5">
            {/* Header */}
            <div className="text-center mb-4">
              <div className="icon-circle">
                <i className="bi bi-cloud-upload fs-2"></i>
              </div>
              <h2 className="fw-bold text-gradient mb-2">Upload Document</h2>
              <p className="text-muted">Upload your document and create a secure summary</p>
            </div>

            {!selectedFile ? (
              /* Upload Zone */
              <div
                className={`upload-zone ${dragActive ? 'dragover' : ''}`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <i className="bi bi-cloud-upload display-1 text-muted mb-3"></i>
                <h4 className="mb-3">Drop your file here</h4>
                <p className="text-muted mb-3">or</p>
                <button
                  className="btn btn-gradient"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <i className="bi bi-folder2-open me-2"></i>
                  Browse Files
                </button>
                <p className="text-muted mt-3 small">
                  Supports PDF, Word documents, and text files up to 10MB
                </p>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.doc,.docx,.txt"
                  onChange={handleFileChange}
                  className="d-none"
                />
              </div>
            ) : (
              /* File Processing */
              <div>
                {/* Selected File Info */}
                <div className="alert alert-info d-flex align-items-center mb-4">
                  <i className="bi bi-file-text fs-4 me-3"></i>
                  <div className="flex-grow-1">
                    <h6 className="mb-1">{selectedFile.name}</h6>
                    <small className="text-muted">
                      {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                    </small>
                  </div>
                  <button
                    className="btn btn-outline-secondary btn-sm"
                    onClick={() => {
                      setSelectedFile(null);
                      setFileContent('');
                      setShowContent(false);
                      if (fileInputRef.current) fileInputRef.current.value = '';
                    }}
                  >
                    <i className="bi bi-x-lg"></i>
                  </button>
                </div>

                {/* File Content Preview */}
                {showContent && (
                  <div className="mb-4">
                    <h5 className="mb-3">
                      <i className="bi bi-eye me-2"></i>
                      Document Content Preview
                    </h5>
                    <div className="summary-card">
                      <p className="mb-0" style={{ maxHeight: '200px', overflowY: 'auto' }}>
                        {fileContent}
                      </p>
                    </div>
                  </div>
                )}

                {/* Password Input */}
                <div className="mb-4">
                  <label htmlFor="userPassword" className="form-label fw-medium">
                    <i className="bi bi-shield-lock me-2"></i>
                    Create Password for Summary
                  </label>
                  <input
                    type="password"
                    className="form-control form-control-custom"
                    id="userPassword"
                    value={userPassword}
                    onChange={(e) => setUserPassword(e.target.value)}
                    placeholder="Enter a password to protect your summary"
                    minLength={4}
                  />
                  <div className="form-text">
                    <i className="bi bi-info-circle me-1"></i>
                    This password will be required to view your summary later
                  </div>
                </div>

                {/* Save Button */}
                <div className="text-center">
                  <button
                    onClick={handleSaveSummary}
                    disabled={isProcessing || !userPassword.trim()}
                    className="btn btn-gradient btn-lg"
                  >
                    {isProcessing ? (
                      <>
                        <div className="spinner-custom me-2"></div>
                        Processing & Saving...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-save me-2"></i>
                        Save Summary
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Instructions */}
        <div className="card card-custom mt-4">
          <div className="card-body p-4">
            <h5 className="mb-3">
              <i className="bi bi-lightbulb me-2"></i>
              How it works
            </h5>
            <div className="row">
              <div className="col-md-4 mb-3">
                <div className="d-flex align-items-start">
                  <div className="badge bg-primary rounded-circle me-3 p-2">1</div>
                  <div>
                    <h6 className="mb-1">Upload Document</h6>
                    <small className="text-muted">Select your PDF, Word, or text file</small>
                  </div>
                </div>
              </div>
              <div className="col-md-4 mb-3">
                <div className="d-flex align-items-start">
                  <div className="badge bg-primary rounded-circle me-3 p-2">2</div>
                  <div>
                    <h6 className="mb-1">Set Password</h6>
                    <small className="text-muted">Create a password to protect your summary</small>
                  </div>
                </div>
              </div>
              <div className="col-md-4 mb-3">
                <div className="d-flex align-items-start">
                  <div className="badge bg-primary rounded-circle me-3 p-2">3</div>
                  <div>
                    <h6 className="mb-1">AI Summary</h6>
                    <small className="text-muted">Get an intelligent summary with secure access</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadPage;