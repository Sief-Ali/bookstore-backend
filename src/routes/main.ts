import { Router } from "express";
const router = Router();
import { main_index_get } from "../controllers/mainController";

/**
 * @swagger
 * /:
 *   get:
 *     summary: Get main route
 *     security:
 *       - ApiKeyAuth: []
 *     description: Retrieves the main route of the API.
 *     tags: [Main]
 *     responses:
 *       200:
 *         description: Success response.
 *         content:
 *           application/json:
 *             schema:
 *               type: string
 *               example: "Welcome to the API!"
 *       403:
 *         description: Invalid API key
 */
router.get("/", main_index_get);

export default router;
