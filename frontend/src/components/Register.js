import React, { useState } from 'react';
import axios from 'axios';

function Register() {
  const [formData, setFormData] = useState({
    email: '', first_name: '', last_name: '', password: '',
    university_name: '', gender: '', year_joined: ''
  });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:8080/api/register', formData);
      setMessage(response.data.message || 'Registration Successful!');
    } catch (error) {
      setMessage('Registration failed. Check the console.');
      console.error(error);
    }
  };

  return (
    <div>
      <h2>Register</h2>
      {message && <p style={{ color: 'blue' }}>{message}</p>}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', width: '300px', gap: '10px' }}>
        <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
        <input type="text" name="first_name" placeholder="First Name" onChange={handleChange} required />
        <input type="text" name="last_name" placeholder="Last Name" onChange={handleChange} required />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
        
        <h4>Teacher Details</h4>
        <input type="text" name="university_name" placeholder="University Name" onChange={handleChange} required />
        <select name="gender" onChange={handleChange} required>
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
        </select>
        <input type="text" name="year_joined" placeholder="Year Joined (e.g., 2023)" onChange={handleChange} required />
        
        <button type="submit" style={{ padding: '10px', marginTop: '10px' }}>Register</button>
      </form>
    </div>
  );
}

export default Register;