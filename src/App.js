import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { GameProvider } from './context/GameContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Games from './pages/Games';
import GameEasy from './pages/GameEasy';
import GameNormal from './pages/GameNormal';
import Rules from './pages/Rules';
import Scores from './pages/Scores';
import Login from './pages/Login';
import Register from './pages/Register';
import './App.css';

function App() {
  return (
    <GameProvider>
      <Router>
        <div className="App">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/games" element={<Games />} />
            <Route path="/games/easy" element={<GameEasy />} />
            <Route path="/games/normal" element={<GameNormal />} />
            <Route path="/rules" element={<Rules />} />
            <Route path="/scores" element={<Scores />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </div>
      </Router>
    </GameProvider>
  );
}

export default App;

