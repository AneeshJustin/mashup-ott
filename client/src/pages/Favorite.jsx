import React, { useEffect, useState } from 'react'
import axios from 'axios'
import MovieCard from '../components/MovieCard'
import BlurCircle from '../components/BlurCirlce'
import Loading from '../components/Loading'
import toast from 'react-hot-toast'

const Favorite = () => {
  const [favorites, setFavorites] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        const user = JSON.parse(localStorage.getItem('user'))
        const userId = user?.id || user?._id

        if (!userId) {
          setLoading(false)
          return
        }

        const response = await axios.get(`http://localhost:5000/api/watchlist/${userId}`)
        if (response.data.success) {
          setFavorites(response.data.watchlist)
        }
      } catch (error) {
        console.error("Error fetching watchlist:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchFavorites()
  }, [])

  const handleRemove = async (watchlistId) => {
    try {
      const response = await axios.delete(`http://localhost:5000/api/watchlist/${watchlistId}`)
      if (response.data.success) {
        setFavorites(prev => prev.filter(item => item._id !== watchlistId))
        toast.success(response.data.message || 'Removed from watchlist')
      } else {
        toast.error(response.data.message || 'Could not remove from watchlist')
      }
    } catch (error) {
      const message = error?.response?.data?.message || 'Error removing from watchlist'
      toast.error(message)
    }
  }

  if (loading) return <Loading />

  return favorites.length > 0 ? (
    <div className='relative my-40 mb-60 px-6 md:px-16 lg:px-40 xl:px-44 overflow-hidden min-h-[80vh]'>
      <BlurCircle top="150px" left="0px" />
      <BlurCircle bottom="50px" right="50px" />
      <h1 className='text-lg font-medium my-4'>Your Watch List</h1>
      <div className='max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8'>
        {favorites.map((item) => (
          <MovieCard
            key={item._id}
            movie={item.movieId}
            onRemove={() => handleRemove(item._id)}
          />
        ))}
      </div>
    </div>
  ) : (
    <div className='flex flex-col items-center justify-center h-[80vh]'>
      <h1 className='text-2xl font-bold text-gray-500'>Your watch list is empty</h1>
      <p className='text-gray-400'>Add movies to your watch list to see them here</p>
    </div>
  )
}

export default Favorite