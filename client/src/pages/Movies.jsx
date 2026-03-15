import React, { useEffect, useState } from 'react'
import axios from 'axios'
import MovieCard from '../components/MovieCard'
import BlurCircle from '../components/BlurCirlce'
import { useSearchParams } from 'react-router-dom'
import Loading from '../components/Loading'

const Movies = () => {
    const [movies, setMovies] = useState([])
    const [loading, setLoading] = useState(true)
    const [searchParams] = useSearchParams();
    const searchQuery = searchParams.get('search');

    const fetchMovies = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/movies/all')
            if (response.data.success) {
                setMovies(response.data.movies)
            }
        } catch (error) {
            console.error("Error fetching movies:", error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchMovies()
    }, [])

    const filteredMovies = movies.filter(movie =>
        searchQuery
            ? movie.title?.toLowerCase().includes(searchQuery.toLowerCase())
            : true
    );

    if (loading) return <Loading />

    return (
        <div className='relative my-40 mb-60 px-6 md:px-16 lg:px-40 xl:px-44 overflow-hidden min-h-[80vh]'>
            <BlurCircle top="150px" left="0px" />
            <BlurCircle bottom="50px" right="50px" />

            <h1 className='text-lg font-medium my-4'>
                {searchQuery ? `Search Results for "${searchQuery}"` : "Now Showing"}
            </h1>

            {filteredMovies.length > 0 ? (
                <div className='max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8'>
                    {filteredMovies.map((movie) => (
                        <MovieCard movie={movie} key={movie._id} showWatchlistButton />
                    ))}
                </div>
            ) : (
                <div className='flex flex-col items-center justify-center h-[50vh]'>
                    <h2 className='text-2xl font-bold text-gray-500'>No movies found</h2>
                    <p className='text-gray-400'>Try searching for something else</p>
                </div>
            )}
        </div>
    )
}

export default Movies