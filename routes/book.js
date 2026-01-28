const express = require('express');
const bookHandler = require('../handlers/bookHandler');

const router = express.Router();

router.get('/', bookHandler.getAllBooks);
router.get('/:id', bookHandler.getBookById);
router.post('/', bookHandler.createBook);
router.put('/:id', bookHandler.updateBook);
router.delete('/:id', bookHandler.deleteBook);

module.exports = router;