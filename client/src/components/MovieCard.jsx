import { StarIcon } from 'lucide-react';
import React from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios';
import toast from 'react-hot-toast';
import timeFormat from '../lib/timeFormat';

const MovieCard = ({ movie, showWatchlistButton = false, onRemove }) => {
    const navigate = useNavigate();

    const handleAddToWatchlist = async () => {
        try {
            const token = localStorage.getItem('token');
            const user = JSON.parse(localStorage.getItem('user'));
            const userId = user?.id || user?._id;

            if (!token || !userId) {
                navigate('/login');
                return;
            }

            const response = await axios.post('http://localhost:5000/api/watchlist', {
                userId,
                movieId: movie._id
            });

            if (response.data.success) {
                toast.success(response.data.message || 'Added to watchlist');
            } else {
                toast.error(response.data.message || 'Could not add to watchlist');
            }
        } catch (error) {
            const message = error?.response?.data?.message || 'Error adding to watchlist';
            toast.error(message);
        }
    };
    return (
        <div className='flex flex-col justify-between p-3 bg-gray-800 rounded-2xl hover:-translate-y-1 transition duration-300 w-64 max-w-xs mx-auto'>
            <img onClick={() => { navigate(`/movies/${movie._id}`); scrollTo(0, 0) }} src={movie.backdrop_path} alt="" className='rounded-lg h-52 w-full object-cover object-right-bottom cursor-pointer' />
            <p className='font-semibold mt-2 truncate'>{movie.title}</p>
            <p className='text-sm text-gray-400 mt-2'>
                {movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A'} | {movie.genres?.slice(0, 2).map((genre) => genre.name).join(' | ')} , {movie.runtime ? timeFormat(movie.runtime) : 'N/A'}
            </p>
            <div className='flex items-center justify-between mt-4 pb-3'>
                <button
                    onClick={() => { navigate(`/movies/${movie._id}`); scrollTo(0, 0) }}
                    className='px-4 py-2 text-xs bg-primary hover:bg-primary-dull transition rounded-full font-medium cursor-pointer'
                >
                    Watch Now
                </button>
                <div className='flex flex-col items-end gap-1'>
                    {showWatchlistButton && (
                        <button
                            onClick={handleAddToWatchlist}
                            className='text-[11px] text-primary hover:text-primary-dull transition'
                        >
                            Add to Watchlist
                        </button>
                    )}
                    {onRemove && (
                        <button
                            onClick={onRemove}
                            className='text-[11px] text-red-400 hover:text-red-300 transition'
                        >
                            Remove
                        </button>
                    )}
                    <p className='flex items-center gap-1 text-sm text-gray-400 mt-1 pr-1'>
                        <StarIcon className='w-4 h-4 text-primary fill-primary' />
                        {movie.vote_average?.toFixed(1) || '0.0'}
                    </p>
                </div>
            </div>
        </div>
    )
}

export default MovieCard