import WatchHistory from '../models/WatchHistory.js';

// Get watch history for a specific user
const getWatchHistory = async (req, res) => {
    try {
        const { userId } = req.params;

        // Find movies in user's watch history and populate movie/user details
        const history = await WatchHistory.find({ userId })
            .populate('userId', 'name email') // Get user reference details
            .populate('movieId') // Get full movie details
            .sort({ watchedAt: -1 }); // Show most recent first

        res.status(200).json({ success: true, history });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Error fetching watch history', error: error.message });
    }
};

// Add or update a movie in a user's watch history
const addWatchHistory = async (req, res) => {
    try {
        const { userId, movieId, progress } = req.body;

        if (!userId || !movieId) {
            return res.status(400).json({ success: false, message: 'userId and movieId are required' });
        }

        const existing = await WatchHistory.findOne({ userId, movieId });

        if (existing) {
            existing.watchedAt = new Date();
            if (typeof progress === 'number') {
                existing.progress = progress;
            }
            await existing.save();

            return res.status(200).json({
                success: true,
                message: 'Watch history updated',
                history: existing
            });
        }

        const history = await WatchHistory.create({
            userId,
            movieId,
            progress: typeof progress === 'number' ? progress : 100
        });

        return res.status(201).json({
            success: true,
            message: 'Watch history added',
            history
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ success: false, message: 'Error adding watch history', error: error.message });
    }
};

export { getWatchHistory, addWatchHistory };
