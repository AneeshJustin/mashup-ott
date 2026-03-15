import express from 'express';
import { getWatchlist, addToWatchlist, removeFromWatchlist } from '../controllers/watchlistController.js';

const router = express.Router();

// Route to get watchlist by User ID
router.get('/:userId', getWatchlist);

// Route to add a movie to watchlist
router.post('/', addToWatchlist);

// Route to remove a movie from watchlist by watchlist item ID
router.delete('/:id', removeFromWatchlist);

export default router;
