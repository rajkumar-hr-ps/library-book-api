const bookStore = require('../models/bookStore');

const resetDatabase = () => {
    bookStore.reset();
};

const createValidBook = (overrides = {}) => {
    return {
        title: 'The Great Gatsby',
        author: 'F. Scott Fitzgerald',
        isbn: '9780743273565',
        genre: 'fiction',
        publishedYear: 1925,
        availableCopies: 5,
        ...overrides
    };
};

const createBookInStore = (bookData = {}) => {
    const book = createValidBook(bookData);
    return bookStore.create(book);
};

const generateValidISBN = () => {
    const prefix = Math.random() > 0.5 ? '978' : '979';
    const suffix = Math.floor(Math.random() * 10000000000).toString().padStart(10, '0');
    return prefix + suffix;
};

module.exports = {
    resetDatabase,
    createValidBook,
    createBookInStore,
    generateValidISBN
};