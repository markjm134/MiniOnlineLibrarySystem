import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Books from './pages/Books';
import AddBook from './pages/AddBook';
import { AuthProvider, useAuth } from './auth';
import './index.css';

function Nav() {
  const { user, logout } = useAuth();

  return (
    <nav>
      <h1>📚 Mini Library</h1>
      <div>
        <Link to="/books">Books</Link>
        {!user && <Link to="/login">Login</Link>}
        {!user && <Link to="/register">Register</Link>}
        {user && user.role === 'admin' && <Link to="/add-book">Add Book</Link>}
        {user && <button onClick={logout}>Logout</button>}
      </div>
    </nav>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Nav />
        <Routes>
          <Route path="/login" element={<div className="container"><Login /></div>} />
          <Route path="/register" element={<div className="container"><Register /></div>} />
          <Route path="/books" element={<div className="container"><Books /></div>} />
          <Route path="/add-book" element={<div className="container"><AddBook /></div>} />
          <Route path="*" element={<div className="container"><Books /></div>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
