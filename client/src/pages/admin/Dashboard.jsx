import { PlayCircleIcon, StarIcon, UsersIcon } from 'lucide-react';
import React, { useState, useEffect } from 'react'
import axios from 'axios'
import Loading from '../../components/Loading';
import Title from '../../components/admin/Title';
import BlurCirlce from '../../components/BlurCirlce';

const Dashboard = () => {

    const [dashboardData, setDashboardData] = useState({
        totalViews: 0,
        activeUsers: 0,
        trendingMovies: [],
        totalMovies: 0
    })
    const [loading, setLoading] = useState(true);

    const dashboardCards = [
        { title: 'Total Views', value: dashboardData.totalViews, icon: PlayCircleIcon },
        { title: 'Total Users', value: dashboardData.activeUsers, icon: UsersIcon },
        { title: 'Trending Movies', value: dashboardData.trendingMovies.length, icon: StarIcon },
        { title: 'Total Movies', value: dashboardData.totalMovies, icon: PlayCircleIcon }
    ]

    const fetchDashboardData = async () => {
        try {
            const [historyRes, moviesRes] = await Promise.all([
                axios.get('http://localhost:5000/api/watch-history/all'),
                axios.get('http://localhost:5000/api/movies/all')
            ])

            if (historyRes.data.success && moviesRes.data.success) {
                const history = historyRes.data.history
                const movies = moviesRes.data.movies

                // Simple stats
                const uniqueUsers = new Set(history.map(item => item.userId?._id)).size

                setDashboardData({
                    totalViews: history.length,
                    activeUsers: uniqueUsers,
                    trendingMovies: movies.slice(0, 5), // Placeholder for trending
                    totalMovies: movies.length
                })
            }
        } catch (error) {
            console.error("Error fetching dashboard data:", error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchDashboardData()
    }, [])

    return !loading ? (
        <>
            <Title text1='Admin' text2='Dashboard' />

            <div className='relative flex flex-wrap gap-4 mt-6'>
                <BlurCirlce top='-100px' left='0' />
                <div className='flex flex-wrap gap-4 w-full'>
                    {dashboardCards.map((card, index) => (
                        <div key={index} className='flex items-center justify-between px-4 py-3 bg-primary/10 border border-primary/20 rounded-md max-w-50 w-full'>
                            <div>
                                <h1 className='text-sm'>{card.title}</h1>
                                <p className='text-xl font-medium mt-1'>{card.value}</p>
                            </div>
                            <card.icon className='w-6 h-6' />
                        </div>
                    ))}
                </div>
            </div>

            <p className='mt-10 text-lg font-medium'>System Movies</p>
            <div className='relative flex flex-wrap gap-6 mt-4 max-w-5xl'>
                <BlurCirlce top='100px' left='10%' />
                {dashboardData.trendingMovies.map((movie) => (
                    <div key={movie._id} className='w-55 rounded-lg overflow-hidden h-full pb-3 bg-primary/10 border border-primary/20 hover:-translate-y-1 transition duration-300'>
                        <img src={movie.poster_path} alt="" className='h-60 w-full object-cover' />
                        <p className='font-medium p-2 truncate'>{movie.title}</p>
                        <div className='flex items-center justify-between px-2'>
                            <p className='text-lg font-medium text-primary'>Active</p>
                            <p className='flex items-center gap-1 text-sm text-gray-400 mt-1 pr-1'>
                                <StarIcon className='w-4 h-4 text-primary fill-primary' />
                                {movie.vote_average.toFixed(1)}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </>
    ) : <Loading />
}

export default Dashboard