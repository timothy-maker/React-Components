import React from 'react';

function Content({ subjectCode }) {
  return (
    <div style={{
      backgroundColor: '#FFC0CB',
      textAlign: 'center',
      padding: '35px',
      border: '4px solid #000',
      width: '160px',
      height: '160px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <p style={{
        margin: 0,
        fontSize: '16px',
        fontWeight: 'bold',
        letterSpacing: '2px'
      }}>{subjectCode}</p>
    </div>
  );
}

export default Content;