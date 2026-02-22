import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './components/Home';
import Signup from './components/Signup';
import Login from './components/Login';
import CreateRoom from './components/CreateRoom';
import JoinRoom from './components/JoinRoom';
import MonacoEditor from './components/Editor';
// App.css and Theme.css removed - styles are now in index.css via Tailwind
// import './App.css'
// import './components/Theme.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/create-room" element={<CreateRoom />} />
        <Route path="/join-room" element={<JoinRoom />} />
        <Route path="/editor" element={<MonacoEditor />} />
      </Routes>
    </Router>
  );
}

export default App;
