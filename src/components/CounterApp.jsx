import React, { useState } from 'react';

function CounterApp() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  const reset = () => {
    setCount(0);
  };

  const buttonStyle = {
    padding: '10px 15px',
    margin: '0 5px',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: 'bold'
  };

  return (
    <div style={{ textAlign: 'center', border: '1px solid #ccc', padding: '15px', borderRadius: '8px', maxWidth: '400px', margin: '0 auto' }}>
      <h3>Current Count: <span style={{ color: '#007bff' }}>{count}</span></h3>
      <div>
        <button onClick={increment} style={{ ...buttonStyle, backgroundColor: '#28a745', color: 'white' }}>
          Increment (+)
        </button>
        <button onClick={decrement} style={{ ...buttonStyle, backgroundColor: '#dc3545', color: 'white' }}>
          Decrement (-)
        </button>
        <button onClick={reset} style={{ ...buttonStyle, backgroundColor: '#ffc107', color: 'black' }}>
          Reset
        </button>
      </div>
    </div>
  );
}

export default CounterApp;