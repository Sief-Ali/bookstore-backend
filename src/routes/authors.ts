import { Router } from 'express';
const router = Router();
export const authorSearchRouter = Router();
import { authors_get, authors_search, author_get, author_post, author_put, author_delete } from "../controllers/authorsController";

/**
 * @swagger
 * tags:
 *   name: Authors
 *   description: API endpoints for managing authors
 */

/**
 * @swagger
 * /authors:
 *   get:
 *     summary: Get all authors
 *     security:
 *       - ApiKeyAuth: []
 *         UserTokenHeader: []
 *       - ApiKeyAuth: []
 *         UserTokenCookie: []
 *     description: Fetches authors from the database with pagination. Every term in the optional search query must match the first name, last name, or nationality (case-insensitive); surrounding quotes are ignored.
 *     tags: [Authors]
 *     parameters:
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Optional multi-term, case-insensitive search across first name, last name, and nationality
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
 *         description: Number of authors per page
 *     responses:
 *       200:
 *         description: Successfully retrieved list of authors
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Author'
 *       400:
 *         description: Search query must not be empty
 *       500:
 *         description: Database error or JWT verification failure
 *       401:
 *         description: JWT missing or no user account is associated with it
 *       403:
 *         description: Invalid API key
 */
router.get("/", authors_get);

/**
 * @swagger
 * /authors/search:
 *   get:
 *     summary: Search authors
 *     security:
 *       - ApiKeyAuth: []
 *         UserTokenHeader: []
 *       - ApiKeyAuth: []
 *         UserTokenCookie: []
 *     description: Searches authors by first name, last name, or nationality (case-insensitive). Every query term must match; surrounding quotes are ignored.
 *     tags: [Authors]
 *     parameters:
 *       - in: query
 *         name: search
 *         required: true
 *         schema:
 *           type: string
 *         description: Search terms matched across author first name, last name, and nationality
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
 *         description: Number of authors per page
 *     responses:
 *       200:
 *         description: Matching authors
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Author'
 *       400:
 *         description: Search query is required
 *       401:
 *         description: JWT missing or no user account is associated with it
 *       403:
 *         description: Invalid API key
 *       500:
 *         description: Error searching authors
 */
router.get("/search", authors_search);

/**
 * @swagger
 * /author:
 *   get:
 *     summary: Search authors (singular alias)
 *     security:
 *       - ApiKeyAuth: []
 *         UserTokenHeader: []
 *       - ApiKeyAuth: []
 *         UserTokenCookie: []
 *     description: Searches by first name, last name, or nationality with pagination. Every query term must match; surrounding quotes are ignored.
 *     tags: [Authors]
 *     parameters:
 *       - in: query
 *         name: search
 *         required: true
 *         schema:
 *           type: string
 *         description: Search terms matched across author first name, last name, and nationality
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
 *         description: Number of authors per page
 *     responses:
 *       200:
 *         description: Matching authors
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Author'
 *       400:
 *         description: Search query is required
 *       401:
 *         description: JWT missing or no user account is associated with it
 *       403:
 *         description: Invalid API key
 *       500:
 *         description: Error searching authors
 */
authorSearchRouter.get("/", authors_search);

/**
 * @swagger
 * /authors/{id}:
 *   get:
 *     summary: Get an author by ID
 *     security:
 *       - ApiKeyAuth: []
 *         UserTokenHeader: []
 *       - ApiKeyAuth: []
 *         UserTokenCookie: []
 *     description: Retrieves a specific author by their ID.
 *     tags: [Authors]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           $ref: '#/components/schemas/Author/properties/_id'
 *         description: The author ID
 *     responses:
 *       200:
 *         description: Successfully retrieved author details
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Author'
 *       404:
 *         description: Author not found
 *       500:
 *         description: Database error or JWT verification failure
 *       401:
 *         description: JWT missing or no user account is associated with it
 *       403:
 *         description: Invalid API key
 */
router.get("/:id", author_get);

/**
 * @swagger
 * /authors:
 *   post:
 *     summary: Add a new author
 *     security:
 *       - ApiKeyAuth: []
 *         UserTokenHeader: []
 *       - ApiKeyAuth: []
 *         UserTokenCookie: []
 *     description: Creates a new author entry.
 *     tags: [Authors]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/NewAuthor'
 *     responses:
 *       201:
 *         description: Author successfully created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Author'
 *       400:
 *         description: Validation error
 *       500:
 *         description: Database error or JWT verification failure
 *       401:
 *         description: JWT missing or no user account is associated with it
 *       403:
 *         description: Invalid API key
 */
router.post("/", author_post);

/**
 * @swagger
 * /authors/{id}:
 *   put:
 *     summary: Update an author
 *     security:
 *       - ApiKeyAuth: []
 *         UserTokenHeader: []
 *       - ApiKeyAuth: []
 *         UserTokenCookie: []
 *     description: Updates an existing author entry.
 *     tags: [Authors]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           $ref: '#/components/schemas/Author/properties/_id'
 *         description: The author ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/NewAuthor'
 *     responses:
 *       200:
 *         description: Author successfully updated
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Author'
 *       400:
 *         description: Validation error
 *       404:
 *         description: Author not found
 *       500:
 *         description: Database error or JWT verification failure
 *       401:
 *         description: JWT missing or no user account is associated with it
 *       403:
 *         description: Invalid API key
 */
router.put("/:id", author_put);

/**
 * @swagger
 * /authors/{id}:
 *   delete:
 *     summary: Delete an author
 *     security:
 *       - ApiKeyAuth: []
 *         UserTokenHeader: []
 *       - ApiKeyAuth: []
 *         UserTokenCookie: []
 *     description: Deletes an author by ID.
 *     tags: [Authors]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           $ref: '#/components/schemas/Author/properties/_id'
 *         description: The author ID
 *     responses:
 *       200:
 *         description: Author successfully deleted
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/MessageResponse'
 *       404:
 *         description: Author not found
 *       500:
 *         description: Database error or JWT verification failure
 *       401:
 *         description: JWT missing or no user account is associated with it
 *       403:
 *         description: Invalid API key
 */
router.delete("/:id", author_delete);

export default router;
