import Watchlist from '../models/WatchList.js';

// Get watchlist for a specific user
const getWatchlist = async (req, res) => {
    try {
        const { userId } = req.params;

        // Find movies in user's watchlist and populate movie/user details
        const watchlist = await Watchlist.find({ userId })
            .populate('userId', 'name email') // Only get essential user fields
            .populate('movieId'); // Get all movie details

        res.status(200).json({ success: true, watchlist });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Error fetching watchlist', error: error.message });
    }
};

// Add a movie to a user's watchlist
const addToWatchlist = async (req, res) => {
    try {
        const { userId, movieId } = req.body;

        if (!userId || !movieId) {
            return res.status(400).json({ success: false, message: 'userId and movieId are required' });
        }

        // Check if already in watchlist
        const existing = await Watchlist.findOne({ userId, movieId });
        if (existing) {
            return res.status(200).json({
                success: true,
                message: 'Movie is already in watchlist',
                watchlistItem: existing
            });
        }

        const watchlistItem = await Watchlist.create({ userId, movieId });

        return res.status(201).json({
            success: true,
            message: 'Movie added to watchlist',
            watchlistItem
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ success: false, message: 'Error adding to watchlist', error: error.message });
    }
};

// Remove a movie from a user's watchlist by watchlist item id
const removeFromWatchlist = async (req, res) => {
    try {
        const { id } = req.params;

        if (!id) {
            return res.status(400).json({ success: false, message: 'Watchlist item id is required' });
        }

        const removed = await Watchlist.findByIdAndDelete(id);

        if (!removed) {
            return res.status(404).json({ success: false, message: 'Watchlist item not found' });
        }

        return res.status(200).json({ success: true, message: 'Removed from watchlist' });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ success: false, message: 'Error removing from watchlist', error: error.message });
    }
};

export { getWatchlist, addToWatchlist, removeFromWatchlist };
