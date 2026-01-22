const express = require('express');
const router = express.Router();
const { getComments, addComment } = require('../controller/comment.controller');


/**
 * @swagger
 * tags:
 *   name: Comments
 *   description: Ticket comments APIs
 */

/**
 * @swagger
 * /tickets/{id}/comments:
 *   get:
 *     tags: [Comments]
 *     summary: Get comments for a ticket
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string } }
 *       - { in: query, name: page, schema: { type: integer, default: 1 } }
 *       - { in: query, name: limit, schema: { type: integer, default: 5 } }
 *     responses:
 *       200: { description: List of comments }
 *       404: { description: Ticket not found }
 */
router.get('/:id/comments', getComments);

/**
 * @swagger
 * /tickets/{id}/comments:
 *   post:
 *     tags: [Comments]
 *     summary: Add a comment to a ticket
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string } }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             required: [authorName, message]
 *             properties:
 *               authorName: { type: string }
 *               message: { type: string }
 *     responses:
 *       201: { description: Comment created }
 *       404: { description: Ticket not found }
 */
router.post('/:id/comments', addComment);

module.exports = router;
