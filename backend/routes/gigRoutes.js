import express from 'express';
import { createGig, getGigs, getGigById, getMyGigs } from '../controllers/gigController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/').get(getGigs).post(protect, createGig);
router.get('/my', protect, getMyGigs);
router.route('/:id').get(protect, getGigById);

export default router;
