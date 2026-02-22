import React, { useState } from 'react';
import roomService from '../services/roomService';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const JoinRoom = () => {
  const [roomName, setRoomName] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const response = await roomService.joinRoom({ roomName: roomName.trim() });
      setSuccess(response.data?.message || `Joined "${roomName}" successfully.`);
      setRoomName('');
      setTimeout(() => navigate('/editor'), 1400);
    } catch (apiError) {
      setError(apiError.response?.data?.error || apiError.response?.data?.message || 'Error joining room.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="theme-page">
      <header className="theme-nav-wrap">
        <nav className="theme-nav theme-shell">
          <Link to="/" className="theme-brand">&lt;CodeAssignment /&gt;</Link>
          <div className="theme-nav-links">
            <span className="theme-pill">{user?.name}</span>
            <button type="button" className="theme-btn theme-btn-danger" onClick={() => { logout(); navigate('/'); }}>
              Logout
            </button>
          </div>
        </nav>
      </header>

      <main className="theme-shell room-layout">
        <div className="theme-card room-card">
          <div className="theme-page-header">
            <h1>Join Room</h1>
            <p>Enter the exact room name shared by your teacher.</p>
          </div>

          {error && <div className="theme-alert theme-alert-danger">{error}</div>}
          {success && <div className="theme-alert theme-alert-success">{success}</div>}

          <form onSubmit={handleSubmit} className="form-stack" style={{ marginTop: '0.95rem' }}>
            <div>
              <label className="theme-label">Room Name</label>
              <input
                type="text"
                value={roomName}
                onChange={(e) => setRoomName(e.target.value)}
                className="theme-input"
                placeholder="Enter room name"
                required
                disabled={loading}
              />
              <p className="muted-note">Copy the room name exactly to avoid mismatch errors.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.65rem' }}>
              <Link to="/" className="theme-btn theme-btn-secondary">Cancel</Link>
              <button type="submit" disabled={loading || !roomName.trim()} className="theme-btn theme-btn-primary">
                {loading ? 'Joining...' : 'Join Room'}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

export default JoinRoom;
