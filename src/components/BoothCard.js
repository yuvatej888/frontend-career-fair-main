import React, { useState } from 'react';

const BoothCard = ({ name, description }) => {
  const [applied, setApplied] = useState(false);

  return (
    <div className="booth-card">
      <div style={{ fontSize: '40px' }}>🏢</div>
      <h3>{name}</h3>
      <p>{description}</p>
      <button 
        className="visit-btn" 
        onClick={() => setApplied(true)}
        style={applied ? {backgroundColor: '#95a5a6'} : {}}
      >
        {applied ? "Applied ✅" : "Quick Apply"}
      </button>
    </div>
  );
};

export default BoothCard;