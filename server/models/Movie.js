import mongoose from 'mongoose'

const movieSchema = new mongoose.Schema({
    title: String,
    description: String,
    genre: String,
    duration: String,
    releaseDate: Date,
    poster: String,
    trailer: String,
    cast: [String],
    director: String,
    producer: String,
    language: String,
    rating: Number,
    video: String,
    reviews: [
        {
            user: String,
            rating: Number,
            comment: String
        }
    ]
})

const Movie = mongoose.model("Movie", movieSchema)

export default Movie