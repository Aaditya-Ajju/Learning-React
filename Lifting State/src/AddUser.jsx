import React from 'react';

function AddUser({ setUser }) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '250px',
      width: '400px',
      margin: '40px auto',
      background: 'linear-gradient(145deg, #ff4e50, #f9d423)',
      borderRadius: '30px',
      boxShadow: '0 15px 40px rgba(0,0,0,0.3)',
      padding: '40px',
      color: '#fff',
      fontFamily: '"Poppins", sans-serif',
      textAlign: 'center',
      transition: '0.3s all'
    }}>
      <h1 style={{
        fontSize: '32px',
        fontWeight: '800',
        marginBottom: '25px',
        textShadow: '2px 2px 10px rgba(0,0,0,0.2)',
      }}>Add User</h1>
      <input 
        type="text" 
        onChange={(e) => setUser(e.target.value)} 
        placeholder='Enter Name' 
        style={{
          padding: '14px 22px',
          fontSize: '16px',
          borderRadius: '15px',
          border: 'none',
          outline: 'none',
          width: '100%',
          marginBottom: '25px',
          background: 'rgba(255,255,255,0.1)',
          color: '#fff',
          fontWeight: '500',
          boxShadow: '0 0 15px rgba(255,255,255,0.2)',
          transition: '0.3s',
        }}
        onFocus={e => e.target.style.boxShadow = '0 0 20px #fff'}
        onBlur={e => e.target.style.boxShadow = '0 0 15px rgba(255,255,255,0.2)'}
      />
      <hr style={{
        width: '90%',
        border: '1px solid rgba(255,255,255,0.5)',
        borderRadius: '5px'
      }}/>
    </div>
  )
}

export default AddUser;
