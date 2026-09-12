# Library Catalog Backend

REST API for managing a library's book catalog, built with Node.js, Express, and MongoDB.

## Tech Stack
- Node.js + Express
- MongoDB + Mongoose

## Project Structure
```
library-backend/
├── src/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── controllers/
│   │   └── bookController.js     # CRUD + search logic
│   ├── middleware/
│   │   └── errorMiddleware.js    # 404 + centralized error handler
│   ├── models/
│   │   └── Book.js               # Book schema
│   ├── routes/
│   │   └── bookRoutes.js
│   ├── app.js                    # Express app + middleware wiring
│   └── seed.js                   # Optional: populate sample data
├── server.js                     # Entry point (connects DB, starts server)
├── package.json
├── .env.example
└── .gitignore
```

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and fill in your values:
   ```bash
   cp .env.example .env
   ```
3. Start MongoDB locally, or use a MongoDB Atlas connection string in `MONGO_URI`.
4. (Optional) Seed the database with sample books:
   ```bash
   npm run seed
   ```
5. Run the server:
   ```bash
   npm run dev    # with nodemon (auto-restart)
   npm start      # plain node
   ```
6. Verify it's running:
   ```bash
   curl http://localhost:5000/api/health
   ```

## Book Model

| Field            | Type    | Notes                                          |
|-------------------|---------|-------------------------------------------------|
| `title`           | String  | Required                                         |
| `author`          | String  | Required                                         |
| `genre`           | String  | Optional, defaults to `"Unspecified"`            |
| `publicationYear` | Number  | Required, must be between 1450 and current year |
| `availability`    | Boolean | Defaults to `true` (available to borrow)         |

## API Reference

Base URL: `http://localhost:5000/api/books`

| Method | Endpoint                     | Description                                  |
|--------|-------------------------------|-----------------------------------------------|
| GET    | `/api/books`                  | List books (filters/search/pagination below)  |
| GET    | `/api/books/:id`               | Get a single book                             |
| POST   | `/api/books`                   | Create a new book                             |
| PUT    | `/api/books/:id`               | Update a book                                 |
| DELETE | `/api/books/:id`               | Delete a book                                 |
| PATCH  | `/api/books/:id/availability`  | Toggle availability (borrow/return)           |

### Query parameters for `GET /api/books`
| Param          | Description                                              |
|-----------------|-----------------------------------------------------------|
| `search`        | Case-insensitive partial match against **title OR author** |
| `title`         | Filter by title only (partial match)                      |
| `author`        | Filter by author only (partial match)                     |
| `genre`         | Exact match (case-insensitive)                             |
| `availability`  | `true` or `false`                                          |
| `page`          | Page number (default 1)                                    |
| `limit`         | Results per page (default 10)                              |
| `sort`          | Mongoose sort string, e.g. `title` or `-publicationYear`   |

### Request body for `POST` / `PUT`
```json
{
  "title": "Dune",
  "author": "Frank Herbert",
  "genre": "Science Fiction",
  "publicationYear": 1965,
  "availability": true
}
```

## Example Requests

```bash
# Create a book
curl -X POST http://localhost:5000/api/books \
  -H "Content-Type: application/json" \
  -d '{"title":"Dune","author":"Frank Herbert","genre":"Science Fiction","publicationYear":1965}'

# Search by title or author
curl "http://localhost:5000/api/books?search=tolkien"

# Filter by genre and availability, sorted by year
curl "http://localhost:5000/api/books?genre=Fantasy&availability=true&sort=publicationYear"

# Get one book
curl http://localhost:5000/api/books/<id>

# Update a book
curl -X PUT http://localhost:5000/api/books/<id> \
  -H "Content-Type: application/json" \
  -d '{"availability": false}'

# Toggle availability (borrow/return)
curl -X PATCH http://localhost:5000/api/books/<id>/availability

# Delete a book
curl -X DELETE http://localhost:5000/api/books/<id>
```

## Notes / Possible Extensions
- Add authentication (e.g. librarian-only write access) if this API becomes multi-user.
- Add an ISBN field with a uniqueness constraint if you need to prevent duplicate catalog entries.
- Add borrower tracking (who currently has a book, due date) if you want to model checkouts beyond a simple boolean.
- Add `express-validator` for stricter input validation on create/update.
