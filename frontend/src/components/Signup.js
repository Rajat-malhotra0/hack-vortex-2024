import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'student',
    course: '',
    batch: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);

  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    if (e.preventDefault) e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const result = await signup(formData);
      if (result.success) {
        navigate('/login');
      } else {
        setError(result.error || 'Signup failed. Please try again.');
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const canContinue = formData.name && formData.email && formData.password;

  return (
    <div className="min-h-screen bg-dark-950 flex items-center justify-center p-4 relative overflow-hidden">
      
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

          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-white mb-2 uppercase tracking-wide">New Registration</h1>
            <p className="text-gray-500 text-sm">Create your digital identity.</p>
          </div>

          <div className="flex justify-center mb-8">
            <div className="flex items-center gap-2 bg-dark-950 p-1 rounded-lg border border-dark-700">
              <div className={`px-4 py-1.5 rounded-md text-[10px] font-bold uppercase tracking-wider transition-all ${step === 1 ? 'bg-orange-600 text-black' : 'text-gray-600'}`}>Step 01</div>
              <div className={`px-4 py-1.5 rounded-md text-[10px] font-bold uppercase tracking-wider transition-all ${step === 2 ? 'bg-orange-600 text-black' : 'text-gray-600'}`}>Step 02</div>
            </div>
          </div>

          {error && (
            <div className="mb-6 p-4 rounded-lg bg-red-900/10 border border-red-900/30 text-red-500 text-sm flex items-center gap-3">
              <span className="font-bold">ERROR:</span> {error}
            </div>
          )}

          <form className="space-y-5">
            {step === 1 ? (
              <div className="space-y-5 animate-fadeIn">
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-dark-950 border border-dark-700 rounded-lg px-4 py-3 text-white placeholder-dark-700 focus:ring-1 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all font-mono text-sm"
                    placeholder="JOHN DOE"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">Email Identity</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-dark-950 border border-dark-700 rounded-lg px-4 py-3 text-white placeholder-dark-700 focus:ring-1 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all font-mono text-sm"
                    placeholder="USER@DOMAIN.COM"
                    required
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
                  type="button"
                  disabled={!canContinue || loading}
                  onClick={() => {
                    if (!canContinue) return;
                    if (formData.role === 'teacher') {
                      handleSubmit({ preventDefault: () => {} });
                    } else {
                      setStep(2);
                    }
                  }}
                  className="w-full py-4 px-6 bg-white hover:bg-gray-200 text-black font-bold rounded-lg transition-all duration-200 uppercase tracking-wide disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {formData.role === 'teacher' ? (loading ? 'Creating...' : 'Create ID') : 'Next Step'}
                </button>
              </div>
            ) : (
              <div className="space-y-5 animate-fadeIn">
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">Course Module</label>
                  <input
                    type="text"
                    name="course"
                    value={formData.course}
                    onChange={handleChange}
                    className="w-full bg-dark-950 border border-dark-700 rounded-lg px-4 py-3 text-white placeholder-dark-700 focus:ring-1 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all font-mono text-sm"
                    placeholder="CS-101"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">Batch Identifier</label>
                  <input
                    type="text"
                    name="batch"
                    value={formData.batch}
                    onChange={handleChange}
                    className="w-full bg-dark-950 border border-dark-700 rounded-lg px-4 py-3 text-white placeholder-dark-700 focus:ring-1 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all font-mono text-sm"
                    placeholder="2024-A"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="px-6 py-3 bg-dark-950 border border-dark-700 text-gray-400 rounded-lg hover:bg-dark-800 hover:text-white transition-colors font-bold text-sm uppercase tracking-wide"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={loading || !formData.course || !formData.batch}
                    className="px-6 py-3 bg-white hover:bg-gray-200 text-black font-bold rounded-lg transition-all duration-200 uppercase tracking-wide disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {loading ? 'Processing...' : 'Finalize'}
                  </button>
                </div>
              </div>
            )}
          </form>

          <p className="mt-8 text-center text-xs text-gray-600">
            EXISTING ID?{' '}
            <Link to="/login" className="text-orange-500 hover:text-orange-400 font-bold transition-colors">
              LOGIN
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
