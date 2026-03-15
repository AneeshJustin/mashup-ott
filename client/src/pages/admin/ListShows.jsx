import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Loading from '../../components/Loading';
import Title from '../../components/admin/Title';

const ListShows = () => {
    const [movies, setMovies] = useState([])
    const [loading, setLoading] = useState(true)

    const getAllMovies = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/movies/all')
            if (response.data.success) {
                setMovies(response.data.movies)
            }
        } catch (error) {
            console.error("Error fetching movies for admin list:", error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        getAllMovies()
    }, [])

    return !loading ? (
        <>
            <Title text1='List' text2='Movies' />
            <div className='max-w-4xl mt-6 overflow-x-auto'>
                <table className='w-full border-collapse rounded-md overflow-hidden text-nowrap'>
                    <thead>
                        <tr className='bg-primary/20 text-left text-white'>
                            <th className='p-2 font-medium pl-5'>Movie Name</th>
                            <th className='p-2 font-medium'>Release Date</th>
                            <th className='p-2 font-medium'>Rating</th>
                        </tr>
                    </thead>
                    <tbody className='text-sm font-light'>
                        {movies.map((movie, index) => (
                            <tr key={index} className='border-b border-primary/10 bg-primary/5 even:bg-primary/10'>
                                <td className='p-2 min-w-45 pl-5'>{movie.title}</td>
                                <td className='p-2'>{movie.release_date}</td>
                                <td className='p-2'>
                                    {movie.vote_average.toFixed(1)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </>
    ) : <Loading />
}

export default ListShows