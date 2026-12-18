const mongoose = require('mongoose')
const Book = require('../models/Book')

const createBook = async (req, res) => {
  try {
    const newBook = new Book(req.body)
    const savedBook = await newBook.save()
    return res.status(201).json(savedBook)
  } catch (error) {
    return res.status(400).json({message: error.message})
  }
}

const getAllBooks = async (req, res) => {
  try {
    const books = await Book.find()
    return res.status(200).json({
      count: books.length,
      books,
    })
  } catch (error) {
    return res.status(500).json({message: error.message})
  }
}

const getBookById = async (req, res) => {
  try {
    const {id} = req.params
    const query = mongoose.Types.ObjectId.isValid(id)
      ? {$or: [{_id: id}, {bookId: id}]}
      : {bookId: id}

    const book = await Book.findOne(query)
    if (!book) {
      return res.status(404).json({message: 'Book not found'})
    }
    return res.status(200).json(book)
  } catch (error) {
    return res.status(500).json({message: error.message})
  }
}

const updateBook = async (req, res) => {
  try {
    const {id} = req.params
    const query = mongoose.Types.ObjectId.isValid(id)
      ? {$or: [{_id: id}, {bookId: id}]}
      : {bookId: id}

    const updatedBook = await Book.findOneAndUpdate(query, req.body, {
      new: true,
      runValidators: true,
    })

    if (!updatedBook) {
      return res.status(404).json({message: 'Book not found'})
    }
    return res.status(200).json(updatedBook)
  } catch (error) {
    return res.status(400).json({message: error.message})
  }
}

const deleteBook = async (req, res) => {
  try {
    const {id} = req.params
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).json({message: 'Book not found'})
    }

    const deletedBook = await Book.findByIdAndDelete(id)
    if (!deletedBook) {
      return res.status(404).json({message: 'Book not found'})
    }
    return res.status(200).json({message: 'Book deleted successfully'})
  } catch (error) {
    return res.status(500).json({message: error.message})
  }
}

module.exports = {
  createBook,
  getAllBooks,
  getBookById,
  updateBook,
  deleteBook,
}
