import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Loading from '../../components/Loading'
import Title from '../../components/admin/Title'
import { CheckIcon, StarIcon } from 'lucide-react'
import { kConverter } from '../../lib/kConverter'

const AddShows = () => {
    const [movies, setMovies] = useState([])
    const [selectedMovie, setSelectedMovie] = useState(null)
    const [loading, setLoading] = useState(true)

    const fetchMovies = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/movies/all')
            if (response.data.success) {
                setMovies(response.data.movies)
            }
        } catch (error) {
            console.error("Error fetching movies for selection:", error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchMovies()
    }, [])

    return !loading ? (
        <>
            <Title text1='Manage' text2='Movies' />
            <p className='mt-10 text-lg font-medium'>Select a Movie from Database</p>
            <div className='overflow-x-auto pb-4'>
                <div className='group flex flex-wrap gap-4 mt-4 w-max'>
                    {movies.map((movie) => (
                        <div key={movie._id} className={`relative max-w-40 cursor-pointer group-hover:not-hover:opacity-40 hover:-translate-y-1 transition duration-300`} onClick={() => setSelectedMovie(movie._id)}>
                            <div className='relative rounded-lg overflow-hidden'>
                                <img src={movie.poster_path} alt="" className='w-full object-cover brightness-90' />
                                <div className='text-sm flex items-center justify-between p-2 bg-black/70 w-full absolute bottom-0 left-0'>
                                    <p className='flex items-center gap-1 text-gray-400'>
                                        <StarIcon className='w-4 h-4 text-primary fill-primary' />
                                        {movie.vote_average.toFixed(1)}
                                    </p>
                                    <p className='text-gray-300'> {kConverter(movie.vote_count)} </p>
                                </div>
                            </div>
                            {selectedMovie === movie._id && (
                                <div className='absolute top-2 right-2 flex items-center justify-center bg-primary h-6 w-6 rounded'>
                                    <CheckIcon className='w-4 h-4 text-white' strokeWidth={2.5} />
                                </div>
                            )}
                            <p className='font-medium truncate'>{movie.title}</p>
                            <p className='text-gray-400 text-sm'>{movie.release_date}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className='mt-8 p-6 border border-dashed border-gray-600 rounded-lg text-center text-gray-400'>
                <p>OTT Feature: Movies are now managed directly from the database.</p>
                <p className='text-sm mt-2'>(Cinema-style show timing and pricing features are disabled for OTT conversion)</p>
            </div>

            <button className='bg-primary text-white px-8 py-2 mt-6 rounded hover:bg-primary/90 transition-all cursor-pointer opacity-50 cursor-not-allowed'>Manage Selected</button>
        </>
    ) : <Loading />
}

export default AddShows