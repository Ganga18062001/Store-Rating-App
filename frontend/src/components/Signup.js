import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const validate = () => {
    const newErrors = {};
    if (name.length < 20 || name.length > 60) newErrors.name = 'Name must be 20-60 characters';
    if (address.length > 400) newErrors.address = 'Address max 400 characters';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) newErrors.email = 'Invalid email';
    const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,16}$/;
    if (!passwordRegex.test(password)) newErrors.password = 'Password 8-16 chars, 1 uppercase, 1 special';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    try {
      await axios.post('http://localhost:5000/api/auth/register', { name, email, address, password });
      navigate('/login');
    } catch (err) {
      setErrors({ general: 'Registration failed' });
    }
  };

  return (
    <div>
      <h2>Signup</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
        {errors.name && <p>{errors.name}</p>}
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        {errors.email && <p>{errors.email}</p>}
        <input type="text" placeholder="Address" value={address} onChange={(e) => setAddress(e.target.value)} required />
        {errors.address && <p>{errors.address}</p>}
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        {errors.password && <p>{errors.password}</p>}
        <button type="submit">Signup</button>
      </form>
      {errors.general && <p>{errors.general}</p>}
      <p><a href="/login">Login</a></p>
    </div>
  );
};

export default Signup;
