import React, { useState } from 'react';

interface LoginProps {
  onLogin: (user: { id: string; email: string; name: string }) => void;
  onSwitchToRegister: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin, onSwitchToRegister }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find((u: any) => u.email === email && u.password === password);

    if (user) {
      onLogin({
        id: user.id,
        email: user.email,
        name: user.name
      });
    } else {
      setError('Invalid email or password');
    }

    setIsLoading(false);
  };

  return (
    <div className="container-fluid d-flex align-items-center justify-content-center min-vh-100">
      <div className="row w-100 justify-content-center">
        <div className="col-md-6 col-lg-4">
          <div className="card card-custom fade-in">
            <div className="card-body p-5">
              {/* Logo and Header */}
              <div className="text-center mb-4">
                <div className="icon-circle">
                  <i className="bi bi-file-text fs-2"></i>
                </div>
                <h2 className="fw-bold text-gradient mb-2">Welcome Back</h2>
                <p className="text-muted">Sign in to your SummaryAI account</p>
              </div>

              {/* Login Form */}
              <form onSubmit={handleSubmit}>
                {error && (
                  <div className="alert alert-danger d-flex align-items-center" role="alert">
                    <i className="bi bi-exclamation-triangle me-2"></i>
                    {error}
                  </div>
                )}

                {/* Email Field */}
                <div className="mb-3">
                  <label htmlFor="email" className="form-label fw-medium">Email Address</label>
                  <div className="input-group">
                    <span className="input-group-text">
                      <i className="bi bi-envelope"></i>
                    </span>
                    <input
                      type="email"
                      className="form-control form-control-custom"
                      id="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                </div>

                {/* Password Field */}
                <div className="mb-4">
                  <label htmlFor="password" className="form-label fw-medium">Password</label>
                  <div className="input-group">
                    <span className="input-group-text">
                      <i className="bi bi-lock"></i>
                    </span>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      className="form-control form-control-custom"
                      id="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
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

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="btn btn-gradient w-100 mb-3"
                >
                  {isLoading ? (
                    <>
                      <div className="spinner-custom me-2"></div>
                      Signing in...
                    </>
                  ) : (
                    <>
                      <i className="bi bi-box-arrow-in-right me-2"></i>
                      Sign In
                    </>
                  )}
                </button>
              </form>

              {/* Switch to Register */}
              <div className="text-center">
                <p className="text-muted mb-0">
                  Don't have an account?{' '}
                  <button
                    onClick={onSwitchToRegister}
                    className="btn btn-link p-0 text-decoration-none fw-medium"
                  >
                    Sign up now
                  </button>
                </p>
              </div>
            </div>
          </div>

          {/* Demo Credentials */}
          <div className="card card-custom mt-3">
            <div className="card-body p-3">
              <div className="d-flex align-items-center">
                <i className="bi bi-info-circle text-primary me-2"></i>
                <small className="text-muted">
                  <strong>Demo:</strong> demo@example.com / demo123
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;