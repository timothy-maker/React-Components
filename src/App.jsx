import React from 'react';
import Header from '../Header';
import Content from './Content';

function App() {
  const userSurname = "Lauredeyn Aquino"; // Change as needed
  const subjectCode = "C-PEITEL3"; // Change as needed

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'flex-start',
      minHeight: '100vh',
      backgroundColor: '#fff',
      paddingTop: '60px'
    }}>
      <Header surname={userSurname} />
      <Content subjectCode={subjectCode} />
    </div>
  );
}

export default App;