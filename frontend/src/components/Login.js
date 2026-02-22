import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: 'student',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) navigate('/');
  }, [isAuthenticated, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const result = await login(formData);
      if (result.success) {
        navigate('/');
      } else {
        setError(result.error || 'Login failed. Please try again.');
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark-950 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Tech Background Grid - inherited from body but reinforced here if needed */}
      
      <Link to="/" className="absolute top-8 left-8 text-gray-500 hover:text-white transition-colors flex items-center gap-2 z-20 text-sm font-bold uppercase tracking-wide">
        <svg className="w-5 h-5 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Return to Base
      </Link>

      <div className="w-full max-w-md relative z-10 animate-fadeInUp">
        <div className="bg-dark-900 border border-dark-700 p-8 rounded-xl shadow-2xl relative overflow-hidden">
          {/* Top Orange Accent Line */}
          <div className="absolute top-0 left-0 w-full h-1 bg-orange-600"></div>

          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-white mb-2 uppercase tracking-wide">System Access</h1>
            <p className="text-gray-500 text-sm">Enter credentials to proceed.</p>
          </div>

          {error && (
            <div className="mb-6 p-4 rounded-lg bg-red-900/10 border border-red-900/30 text-red-500 text-sm flex items-center gap-3">
              <span className="font-bold">ERROR:</span> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">Email Identity</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-dark-950 border border-dark-700 rounded-lg px-4 py-3 text-white placeholder-dark-700 focus:ring-1 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all font-mono text-sm"
                placeholder="user@domain.com"
                required
                disabled={loading}
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">Passcode</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full bg-dark-950 border border-dark-700 rounded-lg px-4 py-3 text-white placeholder-dark-700 focus:ring-1 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all font-mono text-sm"
                placeholder="••••••••"
                required
                disabled={loading}
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">Access Level</label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, role: 'student' })}
                  className={`flex items-center justify-center px-4 py-3 border rounded-lg font-bold text-sm transition-all uppercase tracking-wide ${
                    formData.role === 'student'
                      ? 'bg-orange-600 border-orange-500 text-black'
                      : 'bg-dark-950 border-dark-700 text-gray-500 hover:bg-dark-800'
                  }`}
                >
                  Student
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, role: 'teacher' })}
                  className={`flex items-center justify-center px-4 py-3 border rounded-lg font-bold text-sm transition-all uppercase tracking-wide ${
                    formData.role === 'teacher'
                      ? 'bg-orange-600 border-orange-500 text-black'
                      : 'bg-dark-950 border-dark-700 text-gray-500 hover:bg-dark-800'
                  }`}
                >
                  Teacher
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 px-6 bg-white hover:bg-gray-200 text-black font-bold rounded-lg transition-all duration-200 uppercase tracking-wide disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? 'Authenticating...' : 'Authenticate'}
            </button>
          </form>

          <p className="mt-8 text-center text-xs text-gray-600">
            NO ACCESS?{' '}
            <Link to="/signup" className="text-orange-500 hover:text-orange-400 font-bold transition-colors">
              REGISTER NEW ID
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
