import express from 'express';
import { getWatchHistory, addWatchHistory } from '../controllers/watchHistoryController.js';

const router = express.Router();

// Route to get watch history by User ID
router.get('/:userId', getWatchHistory);

// Route to add/update a movie in watch history
router.post('/add', addWatchHistory);

export default router;
