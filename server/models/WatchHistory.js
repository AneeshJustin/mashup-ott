import mongoose from 'mongoose'

const watchHistorySchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    movieId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Movie",
        required: true
    },
    watchedAt: {
        type: Date,
        default: Date.now
    },
    progress: {
        type: Number,
        default: 0  // percentage watched e.g. 75%
    }
}, { timestamps: true })

const WatchHistory = mongoose.model("WatchHistory", watchHistorySchema)
export default WatchHistory