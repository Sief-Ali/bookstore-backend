import { Router } from "express";
const router = Router();
import {
  users_get,
  user_admin_post,
  user_get,
  user_put,
  user_admin_status_put,
  user_delete
} from "../controllers/usersController";
import { AuthorizeAdmin, AuthorizeUser } from "../middleware/auth";

export const adminUserRouter = Router();

/**
 * @swagger
 * /user:
 *   post:
 *     summary: Create a user (Admin only)
 *     description: Creates a user account. Only an authenticated admin may set isAdmin.
 *     security:
 *       - ApiKeyAuth: []
 *         UserTokenHeader: []
 *       - ApiKeyAuth: []
 *         UserTokenCookie: []
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AdminCreateUser'
 *     responses:
 *       201:
 *         description: User created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UserResponse'
 *       400:
 *         description: Invalid user data
 *       401:
 *         description: JWT missing or no user account is associated with it
 *       403:
 *         description: Invalid API key or admin access required
 *       409:
 *         description: Email or username is already registered
 *       500:
 *         description: Error creating user
 */
adminUserRouter.post("/", AuthorizeAdmin, user_admin_post);

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: API endpoints for managing users
 */

/**
 * @swagger
 * /users:
 *   get:
 *     summary: Get all users
 *     security:
 *       - ApiKeyAuth: []
 *         UserTokenHeader: []
 *       - ApiKeyAuth: []
 *         UserTokenCookie: []
 *     description: Fetches all users from the database. Admin access is required.
 *     tags: [Users]
 *     responses:
 *       200:
 *         description: Successfully retrieved list of users
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UsersResponse'
 *       403:
 *         description: Invalid API key or admin access required
 *       401:
 *         description: JWT missing or no user account is associated with it
 *       500:
 *         description: Database or JWT verification error
 */
router.get("/", AuthorizeAdmin, users_get);

/**
 * @swagger
 * /users/{id}:
 *   get:
 *     summary: Get a user by ID
 *     security:
 *       - ApiKeyAuth: []
 *         UserTokenHeader: []
 *       - ApiKeyAuth: []
 *         UserTokenCookie: []
 *     description: Retrieves a specific user by ID. Any authenticated user may call this endpoint.
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           $ref: '#/components/schemas/User/properties/_id'
 *         description: The user ID
 *     responses:
 *       200:
 *         description: Successfully retrieved user details
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UserResponse'
 *       401:
 *         description: JWT missing or no user account is associated with it
 *       403:
 *         description: Invalid API key
 *       404:
 *         description: User not found
 *       500:
 *         description: Database or JWT verification error
 */
router.get("/:id", user_get);

/**
 * @swagger
 * /users/{id}/admin:
 *   patch:
 *     summary: Update a user's admin status (Admin only)
 *     description: Promotes a user to admin or demotes an admin to a regular user.
 *     security:
 *       - ApiKeyAuth: []
 *         UserTokenHeader: []
 *       - ApiKeyAuth: []
 *         UserTokenCookie: []
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           $ref: '#/components/schemas/User/properties/_id'
 *         description: The user ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateAdminStatus'
 *     responses:
 *       200:
 *         description: Admin status updated
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UserResponse'
 *       400:
 *         description: Body must contain only a boolean isAdmin
 *       401:
 *         description: JWT missing or no user account is associated with it
 *       403:
 *         description: Invalid API key or admin access required
 *       404:
 *         description: User not found
 *       500:
 *         description: Error updating user admin status
 */
router.patch("/:id/admin", AuthorizeAdmin, user_admin_status_put);

/**
 * @swagger
 * /users/{id}:
 *   put:
 *     summary: Update a user
 *     security:
 *       - ApiKeyAuth: []
 *         UserTokenHeader: []
 *       - ApiKeyAuth: []
 *         UserTokenCookie: []
 *     description: Updates the authenticated user's own profile; password changes are not supported.
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           $ref: '#/components/schemas/User/properties/_id'
 *         description: The user ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UserUpdate'
 *     responses:
 *       200:
 *         description: User successfully updated
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UserUpdateResponse'
 *       400:
 *         description: Validation error
 *       404:
 *         description: User not found
 *       500:
 *         description: Database or JWT verification error
 *       401:
 *         description: JWT missing or no user account is associated with it
 *       403:
 *         description: Invalid API key or user does not own this profile
 */
router.put("/:id", AuthorizeUser, user_put);

/**
 * @swagger
 * /users/{id}:
 *   delete:
 *     summary: Delete a user
 *     security:
 *       - ApiKeyAuth: []
 *         UserTokenHeader: []
 *       - ApiKeyAuth: []
 *         UserTokenCookie: []
 *     description: Deletes a user by ID. Admin access is required.
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           $ref: '#/components/schemas/User/properties/_id'
 *         description: The user ID
 *     responses:
 *       200:
 *         description: User successfully deleted
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UserDeleteResponse'
 *       404:
 *         description: User not found
 *       403:
 *         description: Admin access required
 *       500:
 *         description: Database or JWT verification error
 *       401:
 *         description: JWT missing or no user account is associated with it
 */
router.delete("/:id", AuthorizeAdmin, user_delete);

export default router;
