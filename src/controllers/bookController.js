const asyncHandler = require('express-async-handler');
const Book = require('../models/Book');

// @desc    Get all books (supports filtering, search, sorting, pagination)
// @route   GET /api/books?search=tolkien&genre=fantasy&availability=true&page=1&limit=10
// @access  Public
const getBooks = asyncHandler(async (req, res) => {
  const {
    search,      // matches title OR author (case-insensitive, partial match)
    title,       // exact-ish filter on title only
    author,      // exact-ish filter on author only
    genre,
    availability,
    page = 1,
    limit = 10,
    sort = '-createdAt',
  } = req.query;

  const query = {};

  if (search) {
    const regex = { $regex: search, $options: 'i' };
    query.$or = [{ title: regex }, { author: regex }];
  }
  if (title) query.title = { $regex: title, $options: 'i' };
  if (author) query.author = { $regex: author, $options: 'i' };
  if (genre) query.genre = { $regex: `^${genre}$`, $options: 'i' };
  if (availability !== undefined) query.availability = availability === 'true';

  const skip = (Number(page) - 1) * Number(limit);

  const [books, total] = await Promise.all([
    Book.find(query).sort(sort).skip(skip).limit(Number(limit)),
    Book.countDocuments(query),
  ]);

  res.json({
    success: true,
    count: books.length,
    total,
    page: Number(page),
    totalPages: Math.ceil(total / Number(limit)) || 1,
    data: books,
  });
});

// @desc    Get a single book by ID
// @route   GET /api/books/:id
// @access  Public
const getBookById = asyncHandler(async (req, res) => {
  const book = await Book.findById(req.params.id);

  if (!book) {
    res.status(404);
    throw new Error('Book not found');
  }

  res.json({ success: true, data: book });
});

// @desc    Create a new book
// @route   POST /api/books
// @access  Public
const createBook = asyncHandler(async (req, res) => {
  const { title, author, genre, publicationYear, availability } = req.body;

  if (!title || !author || !publicationYear) {
    res.status(400);
    throw new Error('Title, author and publicationYear are required');
  }

  const book = await Book.create({
    title,
    author,
    genre,
    publicationYear,
    availability,
  });

  res.status(201).json({ success: true, data: book });
});

// @desc    Update a book (partial update)
// @route   PUT /api/books/:id
// @access  Public
const updateBook = asyncHandler(async (req, res) => {
  const book = await Book.findById(req.params.id);

  if (!book) {
    res.status(404);
    throw new Error('Book not found');
  }

  const allowedFields = ['title', 'author', 'genre', 'publicationYear', 'availability'];
  allowedFields.forEach((field) => {
    if (req.body[field] !== undefined) {
      book[field] = req.body[field];
    }
  });

  await book.save(); // runs schema validation on update too

  res.json({ success: true, data: book });
});

// @desc    Delete a book
// @route   DELETE /api/books/:id
// @access  Public
const deleteBook = asyncHandler(async (req, res) => {
  const book = await Book.findByIdAndDelete(req.params.id);

  if (!book) {
    res.status(404);
    throw new Error('Book not found');
  }

  res.json({ success: true, data: {} });
});

// @desc    Toggle a book's availability (borrow / return)
// @route   PATCH /api/books/:id/availability
// @access  Public
const toggleAvailability = asyncHandler(async (req, res) => {
  const book = await Book.findById(req.params.id);

  if (!book) {
    res.status(404);
    throw new Error('Book not found');
  }

  book.availability = !book.availability;
  await book.save();

  res.json({ success: true, data: book });
});

module.exports = {
  getBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
  toggleAvailability,
};
