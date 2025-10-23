import React, { useState } from 'react';

function App() {
  const [data, setData] = useState({
    name: 'Ajju',
    age: 22,
    city: 'Delhi'
  });

  // safer, controlled updates
  const handleName = (name) => setData(prev => ({ ...prev, name }));
  const handleAge = (age) => setData(prev => ({ ...prev, age: age === '' ? '' : Number(age) }));
  const handleCity = (city) => setData(prev => ({ ...prev, city }));

  const styles = {
    page: {
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '36px',
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
      fontFamily: 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial'
    },
    card: {
      width: '100%',
      maxWidth: '720px',
      background: 'linear-gradient(180deg, rgba(255,255,255,0.85), rgba(255,255,255,0.78))',
      borderRadius: '16px',
      padding: '26px',
      boxShadow: '0 10px 30px rgba(18,38,63,0.12)',
      backdropFilter: 'saturate(140%) blur(6px)',
      border: '1px solid rgba(34,50,80,0.06)'
    },
    heading: {
      margin: 0,
      marginBottom: '10px',
      fontSize: '20px',
      letterSpacing: '0.2px',
      color: '#102A43'
    },
    subHeading: {
      margin: '6px 0 18px 0',
      color: '#334E68',
      fontSize: '14px'
    },
    row: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '12px',
      alignItems: 'start',
      marginBottom: '12px'
    },
    fullRow: {
      display: 'block',
      marginBottom: '12px'
    },
    input: {
      width: '100%',
      padding: '12px 14px',
      borderRadius: '10px',
      border: '1px solid rgba(16,42,67,0.08)',
      boxSizing: 'border-box',
      fontSize: '14px',
      outline: 'none',
      transition: 'box-shadow 0.15s ease'
    },
    label: {
      display: 'block',
      fontSize: '12px',
      color: '#243B53',
      marginBottom: '6px'
    },
    info: {
      marginTop: '14px',
      fontSize: '15px',
      color: '#0B2545',
      background: 'linear-gradient(90deg, rgba(106,17,203,0.08), rgba(0,210,255,0.06))',
      padding: '12px 14px',
      borderRadius: '10px',
      border: '1px solid rgba(106,17,203,0.06)'
    },
    bigLine: {
      marginTop: '16px',
      fontSize: '16px',
      fontWeight: 600,
      color: '#5B21B6' // deep violet
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.heading}>Updating Object State in React</h1>
        <p style={styles.subHeading}>Simple controlled inputs + nice inline styling</p>

        <div style={styles.row}>
          <div>
            <label style={styles.label}>Enter Name</label>
            <input
              style={styles.input}
              type="text"
              placeholder="e.g. Ajju"
              value={data.name}
              onChange={(e) => handleName(e.target.value)}
            />
          </div>

          <div>
            <label style={styles.label}>Enter Age</label>
            <input
              style={styles.input}
              type="number"
              placeholder="e.g. 22"
              value={data.age}
              onChange={(e) => handleAge(e.target.value)}
            />
          </div>
        </div>

        <div style={styles.fullRow}>
          <label style={styles.label}>Enter City</label>
          <input
            style={styles.input}
            type="text"
            placeholder="e.g. Delhi"
            value={data.city}
            onChange={(e) => handleCity(e.target.value)}
          />
        </div>

        <div style={styles.info}>
          <div><strong>Name:</strong> {data.name}</div>
          <div><strong>Age:</strong> {data.age}</div>
          <div><strong>City:</strong> {data.city}</div>
        </div>

        <div style={styles.bigLine}>
          My name is {data.name} — age {data.age} — living in {data.city}
        </div>
      </div>
    </div>
  );
}

export default App;
