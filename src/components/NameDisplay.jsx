import React, { useState } from 'react';

function NameDisplay() {
  const [name, setName] = useState('');

  const handleNameChange = (event) => {
    setName(event.target.value);
  };

  return (
    <div>
      <label htmlFor="name-input" style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
        Type Your Name:
      </label>
      <input
        id="name-input"
        type="text"
        value={name} 
        onChange={handleNameChange} 
        placeholder="Start typing..."
        style={{ padding: '8px', width: '300px', borderRadius: '4px', border: '1px solid #ccc' }}
      />
      
      <p style={{ marginTop: '15px', fontSize: '18px' }}>
        Hello, **{name || 'Guest'}**!
      </p>
    </div>
  );
}

export default NameDisplay;
