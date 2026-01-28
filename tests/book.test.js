const chai = require('chai');
const chaiHttp = require('chai-http');
const app = require('../app');
const { resetDatabase, createValidBook, createBookInStore, generateValidISBN } = require('./testHelpers');

chai.use(chaiHttp);
const { expect } = chai;

describe('Book API', () => {
    beforeEach(() => {
        resetDatabase();
    });

    afterEach(() => {
        resetDatabase();
    });

    describe('POST /books', () => {
        it('should create a new book when valid data is provided', (done) => {
            const bookData = createValidBook();
            
            chai.request(app)
                .post('/books')
                .send(bookData)
                .end((err, res) => {
                    expect(res).to.have.status(201);
                    expect(res.body).to.have.property('data');
                    expect(res.body.data).to.have.property('id');
                    expect(res.body.data.title).to.equal(bookData.title);
                    expect(res.body.data.author).to.equal(bookData.author);
                    expect(res.body.data.isbn).to.equal(bookData.isbn);
                    expect(res.body.data.genre).to.equal(bookData.genre);
                    expect(res.body.data.publishedYear).to.equal(bookData.publishedYear);
                    expect(res.body.data.availableCopies).to.equal(bookData.availableCopies);
                    done();
                });
        });
    });

    describe('GET /books', () => {
        it('should filter books by genre when genre query parameter is provided', (done) => {
            createBookInStore({ title: 'Fiction Book', genre: 'fiction' });
            createBookInStore({ title: 'Mystery Book', genre: 'mystery' });
            createBookInStore({ title: 'Another Fiction', genre: 'fiction' });
            
            chai.request(app)
                .get('/books?genre=fiction')
                .end((err, res) => {
                    expect(res).to.have.status(200);
                    expect(res.body).to.have.property('data');
                    expect(res.body.data).to.be.an('array');
                    expect(res.body.data).to.have.length(2);
                    res.body.data.forEach(book => {
                        expect(book.genre).to.equal('fiction');
                    });
                    done();
                });
        });
    });

    describe('POST /books', () => {
        it('should return validation error when required fields are missing', (done) => {
            const invalidBook = {
                title: 'Test Book'
                // Missing required fields: author, isbn, genre, availableCopies
            };
            
            chai.request(app)
                .post('/books')
                .send(invalidBook)
                .end((err, res) => {
                    expect(res).to.have.status(400);
                    expect(res.body).to.have.property('error', 'Validation failed');
                    expect(res.body).to.have.property('errors');
                    expect(res.body.errors).to.be.an('array');
                    expect(res.body.errors.length).to.be.greaterThan(0);
                    done();
                });
        });
    });

    describe('POST /books', () => {
        it('should return validation error when ISBN format is invalid', (done) => {
            const bookData = createValidBook({
                isbn: '1234567890123' // Invalid format - doesn't start with 978 or 979
            });
            
            chai.request(app)
                .post('/books')
                .send(bookData)
                .end((err, res) => {
                    expect(res).to.have.status(400);
                    expect(res.body).to.have.property('error', 'Validation failed');
                    expect(res.body).to.have.property('errors');
                    expect(res.body.errors).to.be.an('array');
                    expect(res.body.errors).to.include('isbn must be a 13-digit number starting with 978 or 979');
                    done();
                });
        });
    });

    describe('GET /books/:id', () => {
        it('should return not found error when book ID does not exist', (done) => {
            const nonExistentId = 999;
            
            chai.request(app)
                .get(`/books/${nonExistentId}`)
                .end((err, res) => {
                    expect(res).to.have.status(404);
                    expect(res.body).to.have.property('error', 'Resource not found');
                    done();
                });
        });
    });
});