const express = require('express');
const router = express.Router();
const Book = require('../models/Book');
const auth = require('../middleware/authMiddleware');
const role = require('../middleware/roleMiddleware');

// Add book (admin only)
router.post('/', auth, role(['admin']), async (req, res) => {
  try {
    const { title, author, description } = req.body;
    if (!title) return res.status(400).json({ message: 'Title required' });
    const book = new Book({ title, author, description, createdBy: req.user._id });
    await book.save();
    res.status(201).json(book);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all books (any authenticated user)
router.get('/', auth, async (req, res) => {
  try {
    const books = await Book.find().populate('createdBy', 'name email');
    res.json(books);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
