let books = [];
let nextId = 1;

const getAll = () => {
    return [...books];
};

const getById = (id) => {
    return books.find(book => book.id === id);
};

const create = (bookData) => {
    const newBook = {
        id: nextId++,
        title: bookData.title,
        author: bookData.author,
        isbn: bookData.isbn,
        genre: bookData.genre,
        publishedYear: bookData.publishedYear,
        availableCopies: bookData.availableCopies
    };
    
    books.push(newBook);
    return newBook;
};

const update = (id, bookData) => {
    const index = books.findIndex(book => book.id === id);
    if (index === -1) {
        return null;
    }
    
    const updatedBook = {
        id,
        title: bookData.title,
        author: bookData.author,
        isbn: bookData.isbn,
        genre: bookData.genre,
        publishedYear: bookData.publishedYear,
        availableCopies: bookData.availableCopies
    };
    
    books[index] = updatedBook;
    return updatedBook;
};

const deleteBook = (id) => {
    const index = books.findIndex(book => book.id === id);
    if (index === -1) {
        return false;
    }
    
    books.splice(index, 1);
    return true;
};

const reset = () => {
    books = [];
    nextId = 1;
};

module.exports = {
    getAll,
    getById,
    create,
    update,
    delete: deleteBook,
    reset
};