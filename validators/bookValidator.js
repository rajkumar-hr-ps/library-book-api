const validate = (bookData) => {
    const errors = [];
    
    if (bookData.title && typeof bookData.title !== 'string') {
        errors.push('title is required and must be a string');
    } else if (bookData.title && (bookData.title.length < 1 || bookData.title.length > 200)) {
        errors.push('title must be between 1 and 200 characters');
    }
    
    if (!bookData.author || typeof bookData.author !== 'string') {
        errors.push('author is required and must be a string');
    } else if (bookData.author.length < 2 || bookData.author.length > 100) {
        errors.push('author must be between 2 and 100 characters');
    }
    
    if (!bookData.isbn || typeof bookData.isbn !== 'string') {
        errors.push('isbn is required and must be a string');
    } else if (!/^(978|979)\d{9}$/.test(bookData.isbn)) {
        errors.push('isbn must be a 13-digit number starting with 978 or 979');
    }
    
    const validGenres = ['fiction', 'non-fiction', 'mystery', 'romance', 'sci-fi', 'biography', 'history', 'children'];
    if (!bookData.genre || typeof bookData.genre !== 'string') {
        errors.push('genre is required and must be a string');
    } else if (!validGenres.includes(bookData.genre)) {
        errors.push('genre must be one of: ' + validGenres.join(', '));
    }
    
    if (bookData.publishedYear !== undefined) {
        if (!Number.isInteger(bookData.publishedYear) || bookData.publishedYear < 1000 || bookData.publishedYear > 2024) {
            errors.push('publishedYear must be an integer between 1000 and 2024');
        }
    }
    
    if (bookData.availableCopies === undefined || bookData.availableCopies === null) {
        errors.push('availableCopies is required');
    } else if (!Number.isInteger(bookData.availableCopies) || bookData.availableCopies < 0 || bookData.availableCopies > 100) {
        errors.push('availableCopies must be an integer between 0 and 100');
    }
    
    return {
        isValid: errors.length === 0,
        errors
    };
};

module.exports = {
    validate
};