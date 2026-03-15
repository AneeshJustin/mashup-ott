import express from 'express';
import Movie from '../models/Movie.js';

// Get all movies
const getMovies = async (req, res) => {
    try {
        const movies = await Movie.find();
        res.status(200).json({ success: true, movies });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Error fetching movies', error: error.message });
    }
};

// Get a single movie by ID
const getMovieById = async (req, res) => {
    try {
        const movie = await Movie.findById(req.params.id);
        if (!movie) {
            return res.status(404).json({ success: false, message: 'Movie not found' });
        }
        res.status(200).json({ success: true, movie });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Error fetching movie', error: error.message });
    }
};

export { getMovies, getMovieById };
