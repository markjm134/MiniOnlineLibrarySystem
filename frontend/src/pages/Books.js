import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../auth';
import { useNavigate } from 'react-router-dom';

export default function Books() {
  const [books, setBooks] = useState([]);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/books');
        setBooks(res.data);
      } catch (err) {
        if (err.response?.status === 401) navigate('/login');
      }
    };
    fetchBooks();
  }, [navigate]);

  return (
    <div>
      <h2>All Books</h2>
      {books.length === 0 && <p>No books available yet.</p>}
      {books.map(book => (
        <div className="book-card" key={book._id}>
          <h3>{book.title}</h3>
          <p><strong>Author:</strong> {book.author || 'Unknown'}</p>
          <p>{book.description}</p>
          <small>Added by: {book.createdBy?.name || 'Anonymous'}</small>
        </div>
      ))}
    </div>
  );
}
