import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const [isDarkMode, setIsDarkMode] = React.useState(true);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const features = [
    {
      title: 'Assignment Workflow',
      desc: 'Create, organize, and distribute coding assignments with fewer steps.',
      icon: (
        <svg className="w-6 h-6 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
        </svg>
      )
    },
    {
      title: 'Real Coding Environment',
      desc: 'Write and run code in multiple languages in one focused interface.',
      icon: (
        <svg className="w-6 h-6 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      )
    },
    {
      title: 'Fast Execution',
      desc: 'Use Judge0-powered compilation for quick and predictable feedback.',
      icon: (
        <svg className="w-6 h-6 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    },
    {
      title: 'Room Collaboration',
      desc: 'Teachers and students coordinate tasks through role-based room access.',
      icon: (
        <svg className="w-6 h-6 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      )
    },
    {
      title: 'File and PDF Support',
      desc: 'Upload files, edit code, and export assignments when needed.',
      icon: (
        <svg className="w-6 h-6 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      )
    },
    {
      title: 'Secure by Default',
      desc: 'JWT authentication and protected routes keep classroom data private.',
      icon: (
        <svg className="w-6 h-6 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      )
    },
  ];

  const stats = [
    { value: '10+', label: 'Languages' },
    { value: '1K+', label: 'Learners' },
    { value: '50+', label: 'Rooms' },
    { value: '99%', label: 'Uptime' },
  ];

  return (
    <div className={isDarkMode ? 'dark' : ''}>
      <div className="min-h-screen landing-bg text-gray-900 dark:text-white selection:bg-orange-500 selection:text-black relative overflow-hidden transition-colors duration-500">
        {/* Dynamic Background Elements */}
        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-orange-600/5 rounded-full blur-[120px] animate-pulse-slow" />
          <div className="absolute bottom-[20%] right-[-10%] w-[35%] h-[35%] bg-orange-500/5 rounded-full blur-[100px] animate-pulse-slow" style={{ animationDelay: '1.5s' }} />
          <div className="absolute top-[40%] left-[30%] w-[20%] h-[20%] bg-blue-900/5 rounded-full blur-[80px] animate-pulse-slow" style={{ animationDelay: '3s' }} />
        </div>

        {/* Navbar */}
        <header className="sticky top-0 z-50 w-full border-b border-gray-200 dark:border-dark-700 bg-white/90 dark:bg-dark-950/90 backdrop-blur-md transition-colors duration-500">
          <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <Link to="/" className="text-xl font-bold text-gray-900 dark:text-white hover:text-orange-500 dark:hover:text-orange-500 transition-colors tracking-tighter">
              &lt;CodeAssignment /&gt;
            </Link>
            
            <div className="flex items-center gap-6">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full bg-gray-100 dark:bg-dark-800 text-gray-600 dark:text-gray-400 hover:text-orange-500 dark:hover:text-orange-500 transition-all duration-300 focus:outline-none"
                aria-label="Toggle Theme"
              >
                <div className="relative w-5 h-5 overflow-hidden">
                  <svg
                    className={`absolute inset-0 w-5 h-5 transition-transform duration-500 ${isDarkMode ? 'translate-y-10 opacity-0' : 'translate-y-0 opacity-100'}`}
                    fill="none" viewBox="0 0 24 24" stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                  </svg>
                  <svg
                    className={`absolute inset-0 w-5 h-5 transition-transform duration-500 ${isDarkMode ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'}`}
                    fill="none" viewBox="0 0 24 24" stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
              </button>

              {isAuthenticated ? (
                <>
                  <Link to="/editor" className="text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-orange-500 dark:hover:text-orange-500 transition-colors uppercase tracking-wide">Editor</Link>
                  {user?.role === 'teacher' && <Link to="/create-room" className="text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-orange-500 dark:hover:text-orange-500 transition-colors uppercase tracking-wide">Create Room</Link>}
                  {user?.role === 'student' && <Link to="/join-room" className="text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-orange-500 dark:hover:text-orange-500 transition-colors uppercase tracking-wide">Join Room</Link>}
                  
                  <div className="hidden sm:flex items-center px-3 py-1 rounded-full text-xs font-bold bg-gray-100 dark:bg-dark-800 text-orange-500 border border-gray-200 dark:border-dark-700 transition-colors duration-500">
                    <span className="w-2 h-2 rounded-full bg-orange-500 mr-2 animate-pulse"></span>
                    {user?.name}
                  </div>
                  
                  <button 
                  onClick={logout}
                  className="text-sm font-medium text-red-500 hover:text-red-400 transition-colors uppercase tracking-wide"
                >
                  Logout
                </button>
              </>
            ) : (
              <div className="flex items-center gap-4">
                <Link to="/login" className="text-sm font-bold text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors uppercase tracking-wide">Login</Link>
                <Link to="/signup" className="inline-flex items-center justify-center px-6 py-2 text-sm font-bold text-white dark:text-black transition-all duration-200 bg-orange-600 rounded-lg hover:bg-orange-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-dark-950 focus:ring-orange-500 uppercase tracking-wide">
                  Get Started
                </Link>
              </div>
            )}
          </div>
        </nav>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <section className="py-24 text-center">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-bold bg-gray-100 dark:bg-dark-800 text-orange-500 border border-gray-200 dark:border-dark-700 mb-8 animate-fadeIn transition-colors duration-500">
            <span className="flex h-2 w-2 relative mr-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
            </span>
            SYSTEM ONLINE V2.0
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 animate-fadeInUp text-gray-900 dark:text-white transition-colors duration-500">
            Code. Compile. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600">
              Conquer.
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-500 max-w-2xl mx-auto mb-10 animate-fadeInUp font-light transition-colors duration-500" style={{ animationDelay: '0.1s' }}>
            A high-performance environment for modern coding education. 
            Streamlined for efficiency. Built for speed.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
            {!isAuthenticated ? (
              <>
                <Link to="/signup" className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 text-base font-bold text-white dark:text-black bg-orange-600 hover:bg-orange-500 rounded-lg transition-all duration-200 hover:-translate-y-1 uppercase tracking-wide shadow-[0_0_20px_rgba(234,88,12,0.3)]">
                  Initialize Account
                </Link>
                <Link to="/login" className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 text-base font-bold text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-dark-800 hover:bg-gray-200 dark:hover:bg-dark-700 border border-gray-200 dark:border-dark-700 rounded-lg transition-all duration-200 hover:border-gray-400 dark:hover:border-gray-500 uppercase tracking-wide">
                  System Login
                </Link>
              </>
            ) : (
              <Link
                to={user?.role === 'teacher' ? '/create-room' : '/join-room'}
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 text-base font-bold text-white dark:text-black bg-orange-600 hover:bg-orange-500 rounded-lg transition-all duration-200 hover:-translate-y-1 uppercase tracking-wide"
              >
                {user?.role === 'teacher' ? 'Deploy Room' : 'Enter Room'}
              </Link>
            )}
          </div>
        </section>

        {/* Stats Section */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-32 animate-fadeInUp" style={{ animationDelay: '0.3s' }}>
          {stats.map((stat, index) => (
            <article key={stat.label} className="text-center p-6 rounded-xl bg-white dark:bg-dark-900 border border-gray-200 dark:border-dark-700 hover:border-orange-500/50 dark:hover:border-orange-500/50 transition-colors duration-500 group">
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-1 group-hover:text-orange-500 transition-colors">{stat.value}</h3>
              <p className="text-xs font-bold text-gray-500 dark:text-gray-600 uppercase tracking-wider transition-colors duration-500">{stat.label}</p>
            </article>
          ))}
        </section>

        {/* Features Section */}
        <section className="mb-32">
          <div className="flex items-end justify-between mb-12 border-b border-gray-200 dark:border-dark-800 pb-4 transition-colors duration-500">
            <div>
              <h2 className="text-3xl font-bold mb-2 text-gray-900 dark:text-white transition-colors duration-500">System Modules</h2>
              <p className="text-gray-600 dark:text-gray-500 transition-colors duration-500">Core functionalities loaded.</p>
            </div>
            <div className="hidden md:block text-orange-500 font-mono text-xs">
              STATUS: OPTIMAL
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <article key={feature.title} className="group p-8 rounded-xl bg-white dark:bg-dark-900 border border-gray-200 dark:border-dark-700 hover:border-orange-500 dark:hover:border-orange-500 hover:shadow-[0_0_30px_rgba(234,88,12,0.1)] transition-all duration-500">
                <div className="w-12 h-12 rounded-lg bg-gray-50 dark:bg-dark-950 flex items-center justify-center mb-6 border border-gray-200 dark:border-dark-800 group-hover:border-orange-500/30 transition-colors duration-500">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3 group-hover:text-orange-500 transition-colors duration-500">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-500 text-sm leading-relaxed transition-colors duration-500">{feature.desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="mb-20 relative overflow-hidden rounded-2xl bg-white dark:bg-dark-900 border border-gray-200 dark:border-dark-700 p-12 text-center md:text-left transition-colors duration-500">
          {/* Decorative glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-orange-600/10 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h2 className="text-3xl font-bold mb-2 text-gray-900 dark:text-white transition-colors duration-500">Ready to Execute?</h2>
              <p className="text-gray-600 dark:text-gray-500 text-lg transition-colors duration-500">Join the network of efficient coders.</p>
            </div>
            <Link 
              className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white dark:text-black bg-orange-600 hover:bg-orange-500 rounded-lg transition-all duration-200 hover:-translate-y-1 uppercase tracking-wide"
              to={isAuthenticated ? '/editor' : '/signup'}
            >
              {isAuthenticated ? 'Launch Editor' : 'Start Now'}
              <svg className="w-5 h-5 ml-2 -mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-gray-200 dark:border-dark-700 bg-gray-50 dark:bg-dark-950 py-12 transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-gray-900 dark:text-white transition-colors duration-500">&lt;CodeAssignment /&gt;</span>
            <span className="text-gray-400 dark:text-gray-700 transition-colors duration-500">|</span>
            <span className="text-sm text-gray-500 dark:text-gray-600 transition-colors duration-500">© {new Date().getFullYear()} System</span>
          </div>
          <div className="flex gap-6 text-sm text-gray-500 dark:text-gray-600 font-medium transition-colors duration-500">
            <a href="#" className="hover:text-orange-500 dark:hover:text-orange-500 transition-colors uppercase">Privacy</a>
            <a href="#" className="hover:text-orange-500 dark:hover:text-orange-500 transition-colors uppercase">Terms</a>
            <a href="#" className="hover:text-orange-500 dark:hover:text-orange-500 transition-colors uppercase">Contact</a>
          </div>
        </div>
      </footer>
      </div>
    </div>
  );
};

export default Home;
