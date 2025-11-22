import React, { useState } from 'react';
import { useGame } from '../context/GameContext';
import './SudokuCell.css';

const SudokuCell = ({ row, col, value, isFixed, isSelected, isValid, boxRow, boxCol, isHint, onClick }) => {
  const { updateCell, gameState } = useGame();
  const [isHovered, setIsHovered] = useState(false);
  
  let boxHeight, boxWidth;
  if (gameState.size === 6) {
    boxHeight = 2;
    boxWidth = 3;
  } else {
    boxHeight = Math.sqrt(gameState.size);
    boxWidth = Math.sqrt(gameState.size);
  }
  
  const isBoxTop = row % boxHeight === 0;
  const isBoxLeft = col % boxWidth === 0;

  const handleChange = (e) => {
    const input = e.target.value;
    const maxDigit = String(gameState.size);
    const regex = new RegExp(`^[1-${maxDigit}]$`);
    if (input === '' || regex.test(input)) {
      const numValue = input === '' ? '' : parseInt(input);
      if (numValue === '' || (numValue >= 1 && numValue <= gameState.size)) {
        updateCell(row, col, numValue);
      }
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Backspace' || e.key === 'Delete') {
      updateCell(row, col, '');
    } else if (e.key >= '1' && e.key <= String(gameState.size)) {
      const numValue = parseInt(e.key);
      if (numValue >= 1 && numValue <= gameState.size) {
        updateCell(row, col, numValue);
      }
    }
  };

  const getCellClassName = () => {
    let className = 'sudoku-cell';
    
    if (isFixed) {
      className += ' fixed';
    }
    
    if (isSelected) {
      className += ' selected';
    }
    
    if (!isValid && value !== 0) {
      className += ' incorrect';
    }
    
    if (isHovered && !isFixed) {
      className += ' hovered';
    }
    
    if (isBoxTop) {
      className += ' box-top';
    }
    
    if (isBoxLeft) {
      className += ' box-left';
    }
    
    if (isHint) {
      className += ' hint';
    }
    
    return className;
  };

  return (
    <div
      className={getCellClassName()}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {isFixed ? (
        <div className="cell-value">{value || ''}</div>
      ) : (
        <input
          type="text"
          className="cell-input"
          value={value || ''}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          maxLength={1}
          readOnly={isFixed}
        />
      )}
    </div>
  );
};

export default SudokuCell;

