import { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);
  const [darkMode, setDarkMode] = useState(false);

  // increase count
  const increment = () => {
    setCount(count + 1);
  };

  // decrease count
  const decrement = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  // reset count
  const reset = () => {
    setCount(0);
  };

  // toggle theme
  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className={darkMode ? "app dark" : "app"}>

      <button
        className="theme-btn"
        onClick={toggleTheme}
      >
        {darkMode ? "☀️" : "🌙"}
      </button>

      <div
        style={{
          textAlign: "center",
          marginTop: "50px",
          fontSize: "24px",
        }}
      >
        <h1>Counter App</h1>

        <h2>{count}</h2>

        <button onClick={increment}>+</button>

        <button
          onClick={decrement}
          style={{ marginLeft: "20px" }}
        >
          -
        </button>

        <button
          onClick={reset}
          style={{ marginLeft: "20px" }}
        >
          reset
        </button>

        <br />
        <br />
      </div>

    </div>
  );
}

export default App;