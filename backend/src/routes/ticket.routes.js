const express = require('express');
const router = express.Router();
const { getTickets, createTicket, getTicketById, updateTicket, deleteTicket } = require('../controller/ticket.controller');

/**
 * @swagger
 * tags:
 *   name: Tickets
 *   description: Ticket management APIs
 */

/**
 * @swagger
 * /tickets:
 *   get:
 *     tags: [Tickets]
 *     summary: List tickets
 *     parameters:
 *       - { in: query, name: q, schema: { type: string } }
 *       - { in: query, name: status, schema: { type: string } }
 *       - { in: query, name: priority, schema: { type: string } }
 *       - { in: query, name: page, schema: { type: integer, default: 1 } }
 *       - { in: query, name: limit, schema: { type: integer, default: 10 } }
 *     responses:
 *       200: { description: Tickets list }
 */
router.get('/', getTickets);

/**
 * @swagger
 * /tickets:
 *   post:
 *     tags: [Tickets]
 *     summary: Create ticket
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             required: [title, description, priority]
 *             properties:
 *               title: { type: string }
 *               description: { type: string }
 *               priority: { type: string }
 *     responses:
 *       201: { description: Ticket created }
 */
router.post('/', createTicket);

/**
 * @swagger
 * /tickets/{id}:
 *   get:
 *     tags: [Tickets]
 *     summary: Get ticket by ID
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string } }
 *     responses:
 *       200: { description: Ticket details }
 *       404: { description: Ticket not found }
 */
router.get('/:id', getTicketById);

/**
 * @swagger
 * /tickets/{id}:
 *   patch:
 *     tags: [Tickets]
 *     summary: Update ticket
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string } }
 *     requestBody:
 *       content:
 *         application/json:
 *           schema: { type: object }
 *     responses:
 *       200: { description: Ticket updated }
 */
router.patch('/:id', updateTicket);

/**
 * @swagger
 * /tickets/{id}:
 *   delete:
 *     tags: [Tickets]
 *     summary: Delete ticket
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string } }
 *     requestBody:
 *       content:
 *         application/json:
 *           schema: { type: object }
 *     responses:
 *       200: { description: Ticket updated }
 */
router.delete('/:id', deleteTicket);


module.exports = router;
