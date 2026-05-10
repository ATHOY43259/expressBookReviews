const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();
const axios = require('axios');

// Register a new user
public_users.post("/register", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: "Username and password are required" });
  }

  if (!isValid(username)) {
    return res.status(409).json({ message: "Username already exists. Please choose a different username." });
  }

  users.push({ username, password });
  return res.status(200).json({ message: "User successfully registered. Now you can login." });
});

// Get the book list available in the shop using async/await with Axios
public_users.get('/', async function (req, res) {
  try {
    const response = await axios.get('http://localhost:5000/all-books');
    return res.status(200).json(response.data);
  } catch (error) {
    return res.status(200).json(books);
  }
});

// Internal helper endpoint (direct data, no async needed)
public_users.get('/all-books', function (req, res) {
  return res.status(200).json(books);
});

// Get book details based on ISBN using async/await with Axios
public_users.get('/isbn/:isbn', async function (req, res) {
  const isbn = req.params.isbn;
  try {
    const response = await axios.get('http://localhost:5000/all-books');
    const allBooks = response.data;
    const book = allBooks[isbn];
    if (book) {
      return res.status(200).json(book);
    } else {
      return res.status(404).json({ message: "Book not found for the given ISBN" });
    }
  } catch (error) {
    const book = books[isbn];
    if (book) return res.status(200).json(book);
    return res.status(404).json({ message: "Book not found for the given ISBN" });
  }
});

// Get book details based on author using Promise callbacks
public_users.get('/author/:author', function (req, res) {
  const author = req.params.author;

  new Promise((resolve, reject) => {
    const matchingBooks = Object.entries(books)
      .filter(([isbn, book]) => book.author.toLowerCase() === author.toLowerCase())
      .map(([isbn, book]) => ({ isbn, ...book }));

    if (matchingBooks.length > 0) {
      resolve(matchingBooks);
    } else {
      reject(new Error("No books found for the given author"));
    }
  })
    .then((matchingBooks) => {
      return res.status(200).json({ books: matchingBooks });
    })
    .catch((err) => {
      return res.status(404).json({ message: err.message });
    });
});

// Get all books based on title using async/await with Axios
public_users.get('/title/:title', async function (req, res) {
  const title = req.params.title;
  try {
    const response = await axios.get('http://localhost:5000/all-books');
    const allBooks = response.data;

    const matchingBooks = Object.entries(allBooks)
      .filter(([isbn, book]) => book.title.toLowerCase() === title.toLowerCase())
      .map(([isbn, book]) => ({ isbn, ...book }));

    if (matchingBooks.length > 0) {
      return res.status(200).json({ books: matchingBooks });
    } else {
      return res.status(404).json({ message: "No books found for the given title" });
    }
  } catch (error) {
    const matchingBooks = Object.entries(books)
      .filter(([isbn, book]) => book.title.toLowerCase() === title.toLowerCase())
      .map(([isbn, book]) => ({ isbn, ...book }));

    if (matchingBooks.length > 0) return res.status(200).json({ books: matchingBooks });
    return res.status(404).json({ message: "No books found for the given title" });
  }
});

// Get book review
public_users.get('/review/:isbn', function (req, res) {
  const isbn = req.params.isbn;
  const book = books[isbn];

  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }

  return res.status(200).json(book.reviews);
});

module.exports.general = public_users;