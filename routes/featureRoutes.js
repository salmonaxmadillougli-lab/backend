const express = require('express');
const router = express.Router();
const { getFeatures, upsertFeature, deleteFeature } = require('../controllers/featureController');
const { protect, admin } = require('../middleware/authMiddleware');

/**
 * @swagger
 * tags:
 *   name: Features
 *   description: Featured promotions management
 */

/**
 * @swagger
 * /api/features:
 *   get:
 *     summary: Get all features
 *     tags: [Features]
 *     responses:
 *       200:
 *         description: List of features
 *   post:
 *     summary: Upsert a feature by position
 *     tags: [Features]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               link:
 *                 type: string
 *               image:
 *                 type: string
 *               position:
 *                 type: string
 *     responses:
 *       201:
 *         description: Feature upserted
 */
router.route('/')
  .get(getFeatures)
  .post(protect, admin, upsertFeature);

/**
 * @swagger
 * /api/features/{id}:
 *   delete:
 *     summary: Delete a feature
 *     tags: [Features]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Feature deleted
 */
router.route('/:id')
  .delete(protect, admin, deleteFeature);

module.exports = router;
