import React, { useState } from 'react';

function LightToggle() {
  const [isLightOn, setIsLightOn] = useState(false);

  const handleToggle = () => {
    setIsLightOn(!isLightOn);
  };

  const lightStyle = {
    backgroundColor: isLightOn ? '#ffffe0' : '#4a4a4a', 
    color: isLightOn ? '#000' : '#fff',
    padding: '20px',
    borderRadius: '10px',
    maxWidth: '300px',
    textAlign: 'center',
    margin: '20px auto'
  };

  return (
    <div style={lightStyle}>
      {/* Conditional rendering for display text */}
      <h3>{isLightOn ? 'Light ON 💡' : 'Light OFF ⚫'}</h3>
      
      <button 
        onClick={handleToggle}
        style={{ padding: '10px 20px', backgroundColor: isLightOn ? '#dc3545' : '#28a745', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', marginTop: '10px' }}
      >
        {/* Conditional rendering for button text */}
        {isLightOn ? 'Switch OFF' : 'Switch ON'}
      </button>
    </div>
  );
}

export default LightToggle;