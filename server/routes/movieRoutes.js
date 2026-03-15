import express from 'express'
import { getMovies, getMovieById } from '../controllers/getMovieController.js'

const router = express.Router()

router.get('/all', getMovies)
router.get('/:id', getMovieById)


export default router