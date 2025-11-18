import React, { useState, useEffect } from "react";
import Card from "./Card";

const cardSymbols = ["🍎", "🍌", "🍇", "🍓", "🍒", "🍍", "🥭", "🥝"];

export default function App() {
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);
  const [time, setTime] = useState(0);
  const [timerActive, setTimerActive] = useState(false);
  const [gameOver, setGameOver] = useState(false);

  // Start new game
  const startNewGame = () => {
    const shuffled = [...cardSymbols, ...cardSymbols]
      .sort(() => Math.random() - 0.5)
      .map((symbol, index) => ({ id: index, symbol }));

    setCards(shuffled);
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setTime(0);
    setTimerActive(true);
    setGameOver(false);
  };

  // Timer
  useEffect(() => {
    let interval;
    if (timerActive) {
      interval = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timerActive]);

  // Flip card
  const handleFlip = (card) => {
    if (
      flipped.length === 2 ||
      flipped.some((c) => c.id === card.id) ||
      matched.includes(card.symbol)
    ) {
      return;
    }

    setFlipped([...flipped, card]);

    if (flipped.length === 1) {
      setMoves((m) => m + 1);

      if (flipped[0].symbol === card.symbol) {
        // Match
        setMatched([...matched, card.symbol]);
        setFlipped([]);

        if (matched.length + 1 === cardSymbols.length) {
          setTimerActive(false);
          setGameOver(true);
        }
      } else {
        // No match
        setTimeout(() => setFlipped([]), 1000);
      }
    }
  };

  useEffect(() => {
    startNewGame();
  }, []);

  return (
    <div className="game-container">
      <h1>🃏 React Memory Card Game</h1>

      <div className="stats">
        <span>Moves: {moves}</span>
        <span>Time: {time}s</span>
        <button onClick={startNewGame}>🔄 New Game</button>
      </div>

      <div className="grid">
        {cards.map((card) => (
          <Card
            key={card.id}
            card={card}
            flipped={
              flipped.some((c) => c.id === card.id) ||
              matched.includes(card.symbol)
            }
            onClick={() => handleFlip(card)}
          />
        ))}
      </div>

      {gameOver && (
        <div className="popup">
          <div className="popup-content">
            <h2>🎉 Congratulations! 🎉</h2>
            <p>You completed the game!</p>
            <p><strong>Moves:</strong> {moves}</p>
            <p><strong>Time:</strong> {time} seconds</p>
            <button onClick={startNewGame}>Play Again</button>
          </div>
        </div>
      )}
    </div>
  );
}
