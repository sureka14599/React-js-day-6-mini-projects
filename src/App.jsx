import React from 'react';

import CounterApp from './components/CounterApp.jsx';
import NameDisplay from './components/NameDisplay.jsx';
import SimpleTodoList from './components/SimpleTodoList.jsx';
import LightToggle from './components/LightToggle.jsx';

export default function App() {
  return (
    <div style={{ padding: '20px', fontFamily: 'Verdana, Geneva, sans-serif' }}>
      <h1>✨ React Mini Projects: useState Fundamentals</h1>
      <hr />

      {/* --- Mini Project 1: Counter App --- */}
      <h2>1. Counter App</h2>
      <CounterApp />
      <hr />

      {/* --- Mini Project 2: Name Display --- */}
      <h2>2. Name Display (Input Control)</h2>
      <NameDisplay />
      <hr />

      {/* --- Mini Project 3: Task List --- */}
      <h2>3. Simple Task List (Array State)</h2>
      <SimpleTodoList />
      <hr />

      {/* --- Mini Project 4: Light Toggle --- */}
      <h2>4. Light Toggle (Boolean State & Conditional Rendering)</h2>
      <LightToggle />
      <hr />
    </div>
  );
}