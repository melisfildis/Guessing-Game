import { useState, useEffect } from 'react';
import './App.css';
import logo from './logo.png';

function App() {
  // State management
  const [targetNumber, setTargetNumber] = useState(0);
  const [userGuess, setUserGuess] = useState('');
  const [message, setMessage] = useState("I've picked a number between 1 and 100!");
  const [attempts, setAttempts] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);

  // Initialize the game on first load
  useEffect(() => {
    generateNewNumber();
  }, []);

  const generateNewNumber = () => {
    setTargetNumber(Math.floor(Math.random() * 100) + 1);
    setAttempts(0);
    setMessage('Can you guess the number between 1 to 100?');
    setUserGuess('');
    setIsGameOver(false);
  };

  const handleGuess = (e) => {
    e.preventDefault();
    const guess = parseInt(userGuess);

    if (isNaN(guess) || guess < 1 || guess > 100) {
      setMessage('Please enter a valid number between 1 and 100.');
      return;
    }

    const newAttempts = attempts + 1;
    setAttempts(newAttempts);

    if (guess < targetNumber) {
      setMessage('Higher! ⬆️');
    } else if (guess > targetNumber) {
      setMessage('Lower! ⬇️');
    } else {
      setMessage(`Congratulations! 🎉 You found it in ${newAttempts} tries!`);
      setIsGameOver(true);
    }
    setUserGuess(''); // Clear input after guess
  };

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" style={{ width: '200px', marginBottom: '20px' }} />
        <h1>Guessing Game</h1>
        
        <p className="message">{message}</p>
        
        {!isGameOver ? (
          <form onSubmit={handleGuess}>
            <input
              type="number"
              value={userGuess}
              onChange={(e) => setUserGuess(e.target.value)}
              placeholder="Enter your guess..."
              min="1"
              max="100"
              required
            />
            <button type="submit">Guess</button>
          </form>
        ) : (
          <button onClick={generateNewNumber} className="play-again-btn">
            Play Again
          </button>
        )}

        <div className="stats">
          <p>Attempts: <strong>{attempts}</strong></p>
          {isGameOver && <button onClick={generateNewNumber} className="reset-link">Reset Game</button>}
        </div>
      </header>
    </div>
  );
}

export default App;