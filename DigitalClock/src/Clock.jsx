import React, { useEffect, useState } from 'react';
import './clock.css';

function Clock({ color }) {
  const [time, setTime] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="clock-container">
      <h1>Digital Clock</h1>
      <h2 style={{ color }}>{time}</h2>
     
    </div>
  );
}

export default Clock;
