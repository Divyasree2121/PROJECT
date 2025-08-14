import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import Register from './components/Register';
import UploadPage from './components/Upload';
import Result from './components/Result';
import History from './components/History';

interface User {
  id: string;
  email: string;
  name: string;
}

type Page = 'login' | 'register' | 'upload' | 'result' | 'history';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('login');
  const [user, setUser] = useState<User | null>(null);
  const [selectedSummary, setSelectedSummary] = useState<string | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setCurrentPage('upload');
    }
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
    localStorage.setItem('currentUser', JSON.stringify(userData));
    setCurrentPage('upload');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('currentUser');
    setCurrentPage('login');
  };

  const navigateToResult = (summaryId: string) => {
    setSelectedSummary(summaryId);
    setCurrentPage('result');
  };

  if (!user) {
    return (
      <div className="gradient-bg">
        {currentPage === 'login' ? (
          <Login onLogin={handleLogin} onSwitchToRegister={() => setCurrentPage('register')} />
        ) : (
          <Register onRegister={handleLogin} onSwitchToLogin={() => setCurrentPage('login')} />
        )}
      </div>
    );
  }

  return (
    <div className="gradient-bg">
      {/* Navigation */}
      <nav className="navbar navbar-expand-lg navbar-light navbar-custom sticky-top">
        <div className="container">
          <a className="navbar-brand fw-bold text-gradient fs-3" href="#">
            <i className="bi bi-file-text me-2"></i>
            SummaryAI
          </a>
          
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>
          
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav me-auto">
              <li className="nav-item">
                <button
                  className={`nav-link btn btn-link ${currentPage === 'upload' ? 'active fw-bold' : ''}`}
                  onClick={() => setCurrentPage('upload')}
                >
                  <i className="bi bi-cloud-upload me-1"></i>
                  Upload
                </button>
              </li>
              <li className="nav-item">
                <button
                  className={`nav-link btn btn-link ${currentPage === 'history' ? 'active fw-bold' : ''}`}
                  onClick={() => setCurrentPage('history')}
                >
                  <i className="bi bi-clock-history me-1"></i>
                  History
                </button>
              </li>
            </ul>
            
            <div className="d-flex align-items-center">
              <span className="me-3">
                <i className="bi bi-person-circle me-1"></i>
                {user.name}
              </span>
              <button
                onClick={handleLogout}
                className="btn btn-outline-danger btn-sm"
              >
                <i className="bi bi-box-arrow-right me-1"></i>
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container py-4">
        {currentPage === 'upload' && <UploadPage userId={user.id} />}
        {currentPage === 'result' && (
          <Result 
            summaryId={selectedSummary} 
            onBack={() => setCurrentPage('history')} 
          />
        )}
        {currentPage === 'history' && (
          <History 
            userId={user.id} 
            onViewSummary={navigateToResult} 
          />
        )}
      </div>
    </div>
  );
}

export default App;