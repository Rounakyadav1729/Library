// Populates the catalog with sample books. Run with: npm run seed
require('dotenv').config();
const connectDB = require('./config/db');
const Book = require('./models/Book');

const sampleBooks = [
  { title: 'The Hobbit', author: 'J.R.R. Tolkien', genre: 'Fantasy', publicationYear: 1937, availability: true },
  { title: 'The Fellowship of the Ring', author: 'J.R.R. Tolkien', genre: 'Fantasy', publicationYear: 1954, availability: false },
  { title: '1984', author: 'George Orwell', genre: 'Dystopian', publicationYear: 1949, availability: true },
  { title: 'Animal Farm', author: 'George Orwell', genre: 'Satire', publicationYear: 1945, availability: true },
  { title: 'Dune', author: 'Frank Herbert', genre: 'Science Fiction', publicationYear: 1965, availability: true },
  { title: 'Foundation', author: 'Isaac Asimov', genre: 'Science Fiction', publicationYear: 1951, availability: false },
  { title: 'Pride and Prejudice', author: 'Jane Austen', genre: 'Romance', publicationYear: 1813, availability: true },
];
// sample books
const seed = async () => {
  await connectDB();
  await Book.deleteMany({});
  await Book.insertMany(sampleBooks);
  console.log(`Seeded ${sampleBooks.length} books.`);
  process.exit(0);
};

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
