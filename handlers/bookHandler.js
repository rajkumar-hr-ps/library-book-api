const bookStore = require('../models/bookStore');
const bookValidator = require('../validators/bookValidator');

const getAllBooks = async (req, res) => {
    try {
        const { genre } = req.query;
        let books = bookStore.getAll();
        
        if (genre) {
            books = books.filter(book => book.genre === genre);
        }
        
        res.status(200).json({ data: books });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

const getBookById = async (req, res) => {
    try {
        const { id } = req.params;
        const book = bookStore.getById(parseInt(id));
        
        if (!book) {
            return res.status(404).json({ error: 'Resource not found' });
        }
        
        res.status(200).json({ data: book });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

const createBook = async (req, res) => {
    try {
        const validationResult = bookValidator.validate(req.body);
        
        if (!validationResult.isValid) {
            return res.status(400).json({
                error: 'Validation failed',
                errors: validationResult.errors
            });
        }
        
        const existingBook = bookStore.getAll().find(book => book.isbn === req.body.isbn);
        if (existingBook) {
            return res.status(400).json({
                error: 'Validation failed',
                errors: ['ISBN already exists']
            });
        }
        
        const newBook = bookStore.create(req.body);
        res.status(201).json({ data: newBook });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

const updateBook = async (req, res) => {
    try {
        const { id } = req.params;
        const bookId = parseInt(id);
        
        const existingBook = bookStore.getById(bookId);
        if (!existingBook) {
            return res.status(404).json({ error: 'Resource not found' });
        }
        
        const validationResult = bookValidator.validate(req.body);
        
        if (!validationResult.isValid) {
            return res.status(400).json({
                error: 'Validation failed',
                errors: validationResult.errors
            });
        }
        
        const duplicateIsbn = bookStore.getAll().find(book => 
            book.isbn === req.body.isbn && book.id !== bookId
        );
        if (duplicateIsbn) {
            return res.status(400).json({
                error: 'Validation failed',
                errors: ['ISBN already exists']
            });
        }
        
        const updatedBook = bookStore.update(bookId, req.body);
        res.status(200).json({ data: updatedBook });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

const deleteBook = async (req, res) => {
    try {
        const { id } = req.params;
        const bookId = parseInt(id);
        
        const existingBook = bookStore.getById(bookId);
        if (!existingBook) {
            return res.status(404).json({ error: 'Resource not found' });
        }
        
        bookStore.delete(bookId);
        res.status(200).json({ message: 'Deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

module.exports = {
    getAllBooks,
    getBookById,
    createBook,
    updateBook,
    deleteBook
};