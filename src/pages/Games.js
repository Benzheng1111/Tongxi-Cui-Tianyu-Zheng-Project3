import React from 'react';
import { Link } from 'react-router-dom';
import './Games.css';

const games = [
  { id: 1, name: 'Easy Sudoku', author: 'John Smith', path: '/games/easy' },
  { id: 2, name: 'Normal Sudoku', author: 'Jane Doe', path: '/games/normal' },
  { id: 3, name: 'Easy Sudoku', author: 'Mike Johnson', path: '/games/easy' },
  { id: 4, name: 'Normal Sudoku', author: 'Sarah Williams', path: '/games/normal' },
  { id: 5, name: 'Easy Sudoku', author: 'David Brown', path: '/games/easy' },
];

const Games = () => {
  return (
    <div className="games-container">
      <div className="games-content">
        <h1 className="games-title">Select a Game</h1>
        <div className="games-list">
          {games.map(game => (
            <Link
              key={game.id}
              to={game.path}
              className="game-card"
            >
              <div className="game-name">{game.name}</div>
              <div className="game-author">By {game.author}</div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Games;

