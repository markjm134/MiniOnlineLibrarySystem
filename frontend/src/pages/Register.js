import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const navigate = useNavigate();

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async e => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/auth/register', form);
      alert('Registration successful! Please log in.');
      navigate('/login');
    } catch (err) {
      alert(err.response?.data?.message || 'Error registering');
    }
  };

  return (
    <form onSubmit={submit}>
      <h2>Register</h2>
      <input name="name" placeholder="Name" value={form.name} onChange={handle} required />
      <input name="email" placeholder="Email" value={form.email} onChange={handle} required />
      <input name="password" type="password" placeholder="Password" value={form.password} onChange={handle} required />
      <button type="submit">Register</button>
    </form>
  );
}
