import React from 'react';

function Header({ surname }) {
  return (
    <h1 style={{
      textAlign: 'center',
      marginBottom: '30px',
      fontSize: '32px',
      fontWeight: 'bold'
    }}>{surname}</h1>
  );
}

export default Header;