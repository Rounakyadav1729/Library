const express = require('express');
const {
  getBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
  toggleAvailability,
} = require('../controllers/bookController');

const router = express.Router();

router.route('/').get(getBooks).post(createBook);

router.route('/:id').get(getBookById).put(updateBook).delete(deleteBook);

router.patch('/:id/availability', toggleAvailability);

module.exports = router;
