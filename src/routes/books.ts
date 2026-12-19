import { Router } from "express";
const router = Router();
import { books_get, books_get_by_author, book_get, book_post, book_put, book_delete } from "../controllers/booksController";

/**
 * @swagger
 * tags:
 *   name: Books
 *   description: API endpoints for managing books
 */

/**
 * @swagger
 * /books:
 *   get:
 *     summary: Get all books
 *     security:
 *       - ApiKeyAuth: []
 *         UserTokenHeader: []
 *       - ApiKeyAuth: []
 *         UserTokenCookie: []
 *     description: Fetches all books from the database.
 *     tags: [Books]
 *     parameters:
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Optional case-insensitive search. Every term must match the title or description; surrounding quotes are ignored.
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number (starting from 1)
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 7
 *         description: Number of books per page
 *     responses:
 *       200:
 *         description: Successfully retrieved list of books
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Book'
 *       400:
 *         description: Search query must not be empty
 *       500:
 *         description: Database error or JWT verification failure
 *       401:
 *         description: JWT missing or no user account is associated with it
 *       403:
 *         description: Invalid API key
 */
router.get("/", books_get);

/**
 * @swagger
 * /books/author/{authorId}:
 *   get:
 *     summary: Get books by author
 *     security:
 *       - ApiKeyAuth: []
 *         UserTokenHeader: []
 *       - ApiKeyAuth: []
 *         UserTokenCookie: []
 *     description: Fetches books written by a specific author.
 *     tags: [Books]
 *     parameters:
 *       - in: path
 *         name: authorId
 *         required: true
 *         schema:
 *           type: string
 *           pattern: ^[0-9a-fA-F]{24}$
 *         description: The author ID
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number (starting from 1)
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 7
 *         description: Number of books per page
 *     responses:
 *       200:
 *         description: Successfully retrieved books by author
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Book'
 *       500:
 *         description: Database error or JWT verification failure
 *       401:
 *         description: JWT missing or no user account is associated with it
 *       403:
 *         description: Invalid API key
 */
router.get("/author/:authorId", books_get_by_author);

/**
 * @swagger
 * /books/{id}:
 *   get:
 *     summary: Get a book by ID
 *     security:
 *       - ApiKeyAuth: []
 *         UserTokenHeader: []
 *       - ApiKeyAuth: []
 *         UserTokenCookie: []
 *     description: Retrieves a specific book by its ID.
 *     tags: [Books]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           $ref: '#/components/schemas/Book/properties/_id'
 *         description: The book ID
 *     responses:
 *       200:
 *         description: Successfully retrieved book details
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Book'
 *       404:
 *         description: Book not found
 *       500:
 *         description: Database error or JWT verification failure
 *       401:
 *         description: JWT missing or no user account is associated with it
 *       403:
 *         description: Invalid API key
 */
router.get("/:id", book_get);

/**
 * @swagger
 * /books:
 *   post:
 *     summary: Add a new book
 *     security:
 *       - ApiKeyAuth: []
 *         UserTokenHeader: []
 *       - ApiKeyAuth: []
 *         UserTokenCookie: []
 *     description: Creates a new book entry.
 *     tags: [Books]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/NewBook'
 *     responses:
 *       201:
 *         description: Book successfully created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Book'
 *       400:
 *         description: Validation error
 *       500:
 *         description: Database error or JWT verification failure
 *       401:
 *         description: JWT missing or no user account is associated with it
 *       403:
 *         description: Invalid API key
 */
router.post("/", book_post);

/**
 * @swagger
 * /books/{id}:
 *   put:
 *     summary: Update a book
 *     security:
 *       - ApiKeyAuth: []
 *         UserTokenHeader: []
 *       - ApiKeyAuth: []
 *         UserTokenCookie: []
 *     description: Updates an existing book entry.
 *     tags: [Books]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           $ref: '#/components/schemas/Book/properties/_id'
 *         description: The book ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/NewBook'
 *     responses:
 *       200:
 *         description: Book successfully updated
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Book'
 *       400:
 *         description: Validation error
 *       404:
 *         description: Book not found
 *       500:
 *         description: Database error or JWT verification failure
 *       401:
 *         description: JWT missing or no user account is associated with it
 *       403:
 *         description: Invalid API key
 */
router.put("/:id", book_put);

/**
 * @swagger
 * /books/{id}:
 *   delete:
 *     summary: Delete a book
 *     security:
 *       - ApiKeyAuth: []
 *         UserTokenHeader: []
 *       - ApiKeyAuth: []
 *         UserTokenCookie: []
 *     description: Deletes a book by ID.
 *     tags: [Books]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           $ref: '#/components/schemas/Book/properties/_id'
 *         description: The book ID
 *     responses:
 *       200:
 *         description: Book successfully deleted
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/MessageResponse'
 *       404:
 *         description: Book not found
 *       500:
 *         description: Database error or JWT verification failure
 *       401:
 *         description: JWT missing or no user account is associated with it
 *       403:
 *         description: Invalid API key
 */
router.delete("/:id", book_delete);

export default router;
