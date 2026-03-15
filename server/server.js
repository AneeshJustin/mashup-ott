import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDB from './configs/db.js'
import authRoutes from './routes/authRoutes.js'
import movieRoutes from './routes/movieRoutes.js'
import watchlistRoutes from './routes/watchlistRoutes.js'
import watchHistoryRoutes from './routes/watchHistoryRoutes.js'


const app = express()
const port = 5000 // ← CHANGE TO 5000 (3000 is your frontend port)

await connectDB()

// Middleware
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cors())

// API Routes
app.get('/', (req, res) => res.send('Server is Live!'))
app.use('/api/auth', authRoutes)
app.use('/api/movies', movieRoutes)
app.use('/api/watchlist', watchlistRoutes)
app.use('/api/watch-history', watchHistoryRoutes)

app.listen(port, () => console.log(`Server running on port http://localhost:${port}`))