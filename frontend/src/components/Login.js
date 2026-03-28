import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:8080/api/login', formData);
      
      // Save the JWT token to local storage!
      localStorage.setItem('token', response.data.token);
      
      setMessage('Login successful! Redirecting...');
      setTimeout(() => navigate('/dashboard'), 1500); // Send them to the dashboard
    } catch (error) {
      setMessage('Login failed. Invalid credentials.');
    }
  };

  return (
    <div>
      <h2>Login</h2>
      {message && <p style={{ color: 'red' }}>{message}</p>}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', width: '300px', gap: '10px' }}>
        <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
        <button type="submit" style={{ padding: '10px' }}>Login</button>
      </form>
    </div>
  );
}

export default Login;