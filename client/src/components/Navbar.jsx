import React, { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { assets } from '../assets/assets'
import { MenuIcon, SearchIcon, History, XIcon } from 'lucide-react';
import axios from 'axios'

const Navbar = () => {

    const [isOpen, setIsOpen] = useState(false)
    const [searchQuery, setSearchQuery] = useState('')
    const [suggestions, setSuggestions] = useState([])
    const [movies, setMovies] = useState([])
    const navigate = useNavigate()
    const location = useLocation()
    const token = localStorage.getItem('token')

    useEffect(() => {
        const fetchMovies = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/movies/all')
                if (response.data.success) {
                    setMovies(response.data.movies)
                }
            } catch (error) {
                console.error("Error fetching movies for navbar:", error)
            }
        }
        fetchMovies()
    }, [])

    const handleProtectedNavigation = (path) => {
        setIsOpen(false)
        scrollTo(0, 0)
        if (token) {
            navigate(path)
        } else {
            navigate('/login', { state: { from: location } })
        }
    }

    const handleLogout = () => {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        navigate('/login')
    }

    const handleSearch = () => {
        if (searchQuery.trim()) {
            navigate(`/movies?search=${encodeURIComponent(searchQuery)}`);
            setSearchQuery('');
            setSuggestions([]);
        }
    }

    const handleInputChange = (e) => {
        const query = e.target.value;
        setSearchQuery(query);
        if (query.trim().length > 0) {
            const filtered = movies.filter(movie =>
                movie.title?.toLowerCase().includes(query.toLowerCase())
            ).slice(0, 5); // Limit to 5 suggestions
            setSuggestions(filtered);
        } else {
            setSuggestions([]);
        }
    }

    const handleSuggestionClick = (movieId) => {
        navigate(`/movies/${movieId}`); // Navigate to movie details
        setSearchQuery('');
        setSuggestions([]);
    }

    return (
        <div className='fixed top-0 left-0 z-50 w-full flex items-center justify-between px-4 md:px-10 lg:px-28 py-3 bg-transparent'>
            <Link to='/' className='max-md:flex-1'>
                <img src={assets.logo} alt="" className='w-24 h-auto' />
            </Link>
            <div
                className={`max-md:fixed max-md:top-0 max-md:left-0 z-50 flex flex-col md:flex-row items-center
  max-md:justify-center gap-8 md:px-8 py-3 max-md:h-screen md:rounded-full
  backdrop-blur bg-black/70 md:bg-white/10 md:border border-gray-300/20
  transition-[width] duration-300 max-md:overflow-hidden
  ${isOpen ? 'max-md:w-full' : 'max-md:w-0'}`}
            >
                <XIcon className='md:hidden absolute top-6 right-6 w-6 h-6 cursor-pointer' onClick={() => setIsOpen(!isOpen)} />

                <Link onClick={() => { scrollTo(0, 0); setIsOpen(false) }} to='/' className=''>Home</Link>
                <Link onClick={() => { scrollTo(0, 0); setIsOpen(false) }} to='/movies' className=''>Movies</Link>
                <div onClick={() => handleProtectedNavigation('/favorite')} className='cursor-pointer'>Watch List</div>
                <div onClick={() => handleProtectedNavigation('/my-bookings')} className='cursor-pointer'>Watch History</div>
            </div>
            <div className='flex items-center gap-8 ml-4 md:ml-8'>
                <div className='relative flex items-center bg-gray-100 rounded-full px-4 py-2'>
                    <SearchIcon
                        className='w-5 h-5 text-gray-500 cursor-pointer hover:text-gray-700'
                        onClick={handleSearch}
                    />
                    <input
                        type="text"
                        placeholder="Search movies..."
                        className='bg-transparent border-none outline-none ml-2 w-32 md:w-64 text-sm text-gray-700 placeholder-gray-500'
                        value={searchQuery}
                        onChange={handleInputChange}
                        onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                        onBlur={() => setTimeout(() => setSuggestions([]), 200)} // Delay to allow click
                    />

                    {/* Autocomplete Suggestions */}
                    {suggestions.length > 0 && (
                        <div className="absolute top-12 left-0 w-full bg-white rounded-md shadow-lg overflow-hidden z-50">
                            {suggestions.map((movie) => (
                                <div
                                    key={movie._id}
                                    className="flex items-center gap-3 p-2 hover:bg-gray-100 cursor-pointer text-gray-800"
                                    onClick={() => handleSuggestionClick(movie._id)}
                                >
                                    <img
                                        src={movie.poster_path}
                                        alt={movie.title}
                                        className="w-8 h-12 object-cover rounded"
                                    />
                                    <div className="flex flex-col">
                                        <span className="text-sm font-medium">{movie.title}</span>
                                        <span className="text-xs text-gray-500">{movie.release_date?.split('-')[0] || 'N/A'}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
                {
                    token ? (
                        <div className='flex items-center gap-4'>
                            <button onClick={handleLogout} className='px-4 py-1 sm:px-7 sm:py-2 bg-gray-600 hover:bg-gray-700 transition rounded-full font-medium cursor-pointer'>
                                Logout
                            </button>
                            <button onClick={() => handleProtectedNavigation('/my-bookings')} className='hidden md:block p-2 rounded-full hover:bg-gray-200 transition cursor-pointer'>
                                <History className='w-5 h-5 text-gray-700' />
                            </button>
                        </div>
                    ) : (
                        <button onClick={() => navigate('/login')} className='px-4 py-1 sm:px-7 sm:py-2 bg-primary hover:bg-primary-dull transition rounded-full font-medium cursor-pointer'>
                            Login
                        </button>
                    )
                }
            </div>
            <MenuIcon className='max-md:ml-4 md:hidden w-8 h-8 cursor-pointer' onClick={() => setIsOpen(!isOpen)} />
        </div>
    )
}

export default Navbar