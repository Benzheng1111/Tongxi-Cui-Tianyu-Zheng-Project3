import React from 'react';
import './Scores.css';

const scores = [
  { rank: 1, username: 'SudokuMaster', completed: 156 },
  { rank: 2, username: 'PuzzlePro', completed: 142 },
  { rank: 3, username: 'NumberNinja', completed: 128 },
  { rank: 4, username: 'GridGuru', completed: 115 },
  { rank: 5, username: 'LogicLegend', completed: 103 },
  { rank: 6, username: 'BrainBox', completed: 97 },
  { rank: 7, username: 'MindMaze', completed: 89 },
  { rank: 8, username: 'CellSolver', completed: 76 },
  { rank: 9, username: 'PuzzlePilot', completed: 64 },
  { rank: 10, username: 'SudokuStar', completed: 52 },
];

const Scores = () => {
  return (
    <div className="scores-container">
      <div className="scores-content">
        <h1 className="scores-title">High Scores</h1>
        <div className="scores-table">
          <div className="scores-header">
            <div className="score-rank">Rank</div>
            <div className="score-username">Username</div>
            <div className="score-completed">Completed</div>
          </div>
          {scores.map(score => (
            <div key={score.rank} className="score-row">
              <div className="score-rank">{score.rank}</div>
              <div className="score-username">{score.username}</div>
              <div className="score-completed">{score.completed}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Scores;

