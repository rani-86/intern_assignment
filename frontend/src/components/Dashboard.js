import React from 'react';

function Dashboard() {
  const token = localStorage.getItem('token');

  return (
    <div>
      <h2>Dashboard</h2>
      {token ? (
        <p style={{ color: 'green' }}>You are logged in! Your Token: {token.substring(0, 20)}...</p>
      ) : (
        <p style={{ color: 'red' }}>You are not logged in. Please go to the Login page.</p>
      )}
      <p>Data tables will go here next!</p>
    </div>
  );
}

export default Dashboard;