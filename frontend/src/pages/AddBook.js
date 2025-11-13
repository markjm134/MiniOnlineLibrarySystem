import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../auth';
import { useNavigate } from 'react-router-dom';

export default function AddBook() {
  const [form, setForm] = useState({ title: '', author: '', description: '' });
  const { user } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    navigate('/login');
    return null;
  }
  if (user.role !== 'admin') {
    return <div className="container"><h2>Access Denied</h2><p>Only admins can add books.</p></div>;
  }

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async e => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/books', form);
      alert('Book added successfully!');
      navigate('/books');
    } catch (err) {
      alert(err.response?.data?.message || 'Error adding book');
    }
  };

  return (
    <form onSubmit={submit}>
      <h2>Add Book</h2>
      <input name="title" placeholder="Book Title" value={form.title} onChange={handle} required />
      <input name="author" placeholder="Author" value={form.author} onChange={handle} />
      <textarea name="description" placeholder="Description" value={form.description} onChange={handle} />
      <button type="submit">Add Book</button>
    </form>
  );
}
