import React, { useState } from 'react';

const WarmObsidianTheme = {
  backgroundColors: ['#0F0E0C', '#161410', '#1E1B16'],
  saffronColor: '#E8820C',
};

const AIPlanner = () => {
  const [purpose, setPurpose] = useState('');
  const [mood, setMood] = useState('');
  const [days, setDays] = useState('');
  const [budget, setBudget] = useState('');
  const [itinerary, setItinerary] = useState('');

  const handleGeneratePlan = () => {
    // Logic to generate plan based on selections
    setItinerary(`Your itinerary for ${purpose} with mood ${mood} for ${days} days on a budget of ${budget}`);
  };

  return (
    <div style={{ backgroundColor: WarmObsidianTheme.backgroundColors[0], color: 'white', padding: '20px' }}>
      <h1 style={{ color: WarmObsidianTheme.saffronColor }}>AI Planner</h1>
      <label>
        Purpose:
        <select value={purpose} onChange={(e) => setPurpose(e.target.value)}>
          <option value=''>Select Purpose</option>
          <option value='Travel'>Travel</option>
          <option value='Date'>Date</option>
          <option value='Movie'>Movie</option>
          <option value='Full Day'>Full Day</option>
          <option value='Friends'>Friends</option>
          <option value='Cafe'>Cafe</option>
        </select>
      </label>
      <br />
      <label>
        Mood:
        <select value={mood} onChange={(e) => setMood(e.target.value)}>
          <option value=''>Select Mood</option>
          <option value='Chill'>Chill</option>
          <option value='Adventure'>Adventure</option>
          <option value='Romantic'>Romantic</option>
          <option value='Explorer'>Explorer</option>
          <option value='Foodie'>Foodie</option>
          <option value='Party'>Party</option>
        </select>
      </label>
      <br />
      <label>
        Days:
        <input type='number' value={days} onChange={(e) => setDays(e.target.value)} />
      </label>
      <br />
      <label>
        Budget:
        <input type='text' value={budget} onChange={(e) => setBudget(e.target.value)} />
      </label>
      <br />
      <button onClick={handleGeneratePlan}>Generate Plan</button>
      <h2>Your Itinerary:</h2>
      <p>{itinerary}</p>
    </div>
  );
};

export default AIPlanner;