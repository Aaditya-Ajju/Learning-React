import React from 'react';

function DisplayUser({ user }) {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '120px',
      margin: '25px auto',
      width: '350px',
      background: 'linear-gradient(135deg, #00f260, #0575e6)',
      borderRadius: '25px',
      boxShadow: '0 12px 35px rgba(0,0,0,0.3), 0 0 20px #00f260, 0 0 25px #0575e6',
      padding: '25px 30px',
      color: '#fff',
      fontFamily: '"Poppins", sans-serif',
      fontWeight: '700',
      fontSize: '20px',
      textAlign: 'center',
      textShadow: '2px 2px 8px rgba(0,0,0,0.3)'
    }}>
      {user || 'No User Added Yet'}
    </div>
  )
}

export default DisplayUser;
