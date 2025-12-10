import React, { useState } from 'react';
import './App.css';

function Square({ value, onSquareClick, isWinningSquare }) {
  return (
    <button 
      className={`square ${isWinningSquare ? 'winning' : ''}`}
      onClick={onSquareClick}
    >
      {value}
    </button>
  );
}

function Board({ xIsNext, squares, onPlay }) {
  function handleClick(i) {
    if (squares[i] || calculateWinner(squares).winner) {
      return;
    }
    
    const nextSquares = squares.slice();
    nextSquares[i] = xIsNext ? 'X' : 'O';
    onPlay(nextSquares);
  }

  const winnerInfo = calculateWinner(squares);
  const winner = winnerInfo.winner;
  const winnerLine = winnerInfo.line;
  
  let status;
  if (winner) {
    status = `Vencedor: ${winner}`;
  } else if (squares.every(square => square)) {
    status = 'Empate!';
  } else {
    status = `Próximo jogador: ${xIsNext ? 'X' : 'O'}`;
  }

  const renderSquare = (i) => {
    return (
      <Square
        key={i}
        value={squares[i]}
        onSquareClick={() => handleClick(i)}
        isWinningSquare={winnerLine && winnerLine.includes(i)}
      />
    );
  };

  return (
    <>
      <div className="status">{status}</div>
      <div className="board">
        {[0, 1, 2].map(row => (
          <div key={row} className="board-row">
            {[0, 1, 2].map(col => renderSquare(row * 3 + col))}
          </div>
        ))}
      </div>
    </>
  );
}

export default function Game() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  
  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];

  function handlePlay(nextSquares) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  function resetGame() {
    setHistory([Array(9).fill(null)]);
    setCurrentMove(0);
  }

  const winnerInfo = calculateWinner(currentSquares);
  const winner = winnerInfo.winner;
  const isDraw = currentSquares.every(square => square) && !winner;

  return (
    <div className="app">
      <h1>Jogo da Velha</h1>
      <div className="game">
        <div className="game-board">
          <Board 
            xIsNext={xIsNext} 
            squares={currentSquares} 
            onPlay={handlePlay}
          />
        </div>
        <div className="game-controls">
          <div className="game-stats">
            <p>Jogada atual: {currentMove}</p>
            <p>Próximo: {xIsNext ? 'X' : 'O'}</p>
            {winner && <p className="winner-text">🎉 {winner} venceu!</p>}
            {isDraw && <p className="draw-text">⭕❌ Deu velha!</p>}
          </div>
          <button 
            className="reset-button"
            onClick={resetGame}
          >
            Reiniciar Jogo
          </button>
          <div className="game-instructions">
            <h3>Como jogar:</h3>
            <ul>
              <li>Clique em um quadrado para fazer sua jogada</li>
              <li>Os jogadores alternam entre X e O</li>
              <li>O objetivo é fazer uma linha de 3 símbolos</li>
              <li>A linha pode ser horizontal, vertical ou diagonal</li>
              <li>Clique em "Reiniciar Jogo" para começar novamente</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return {
        winner: squares[a],
        line: lines[i]
      };
    }
  }
  
  return { winner: null, line: null };
}