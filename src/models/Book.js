const mongoose = require('mongoose');

const currentYear = new Date().getFullYear();

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: 300,
      index: true,
    },
    author: {
      type: String,
      required: [true, 'Author is required'],
      trim: true,
      maxlength: 200,
      index: true,
    },
    genre: {
      type: String,
      trim: true,
      default: 'Unspecified',
      index: true,
    },
    publicationYear: {
      type: Number,
      required: [true, 'Publication year is required'],
      min: [1450, 'Publication year seems too early to be valid'],
      max: [currentYear, `Publication year cannot be later than ${currentYear}`],
    },
    availability: {
      type: Boolean,
      default: true, // true = available to borrow, false = checked out
    },
  },
  { timestamps: true }
);

// Compound text index enables efficient title/author search
bookSchema.index({ title: 'text', author: 'text' });

module.exports = mongoose.model('Book', bookSchema);
