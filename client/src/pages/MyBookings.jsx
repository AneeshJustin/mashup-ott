import React, { useState, useEffect } from 'react'
import axios from 'axios'
import Loading from '../components/Loading'
import BlurCirlce from '../components/BlurCirlce'
import timeFormat from '../lib/timeFormat'
import { dateFormat } from '../lib/dateFormat'

const MyBookings = () => {

    const [bookings, setBookings] = useState([])
    const [isLoading, setIsLoading] = useState(true)

    const getMyBookings = async () => {
        try {
            const user = JSON.parse(localStorage.getItem('user'))
            const userId = user?.id || user?._id

            if (!userId) {
                console.error("User ID not found")
                setIsLoading(false)
                return
            }

            const response = await axios.get(`http://localhost:5000/api/watch-history/${userId}`)
            if (response.data.success) {
                setBookings(response.data.history)
            }
        } catch (error) {
            console.error("Error fetching watch history:", error)
        } finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        getMyBookings()
    }, [])

    return !isLoading ? (
        <div className='relative px-6 md:px-16 lg:px-40 pt-32 md:pt-40 min-h-[80vh]'>
            <BlurCirlce top='100px' left='100px' />
            <div>
                <BlurCirlce bottom='0px' left='600px' />
            </div>
            <h1 className='text-lg font-semibold mb-4'>Watch History</h1>
            {bookings.length > 0 ? bookings.map((item, index) => (
                <div
                    key={index}
                    className='flex flex-col md:flex-row justify-between bg-primary/10 border border-primary/30 rounded-lg mt-4 p-2 max-w-3xl'
                >
                    <div className='flex flex-col md:flex-row'>
                        <img src={item.movieId?.poster_path} alt="" className='md:max-w-45 aspect-video h-auto object-cover object-bottom rounded' />
                        <div className='flex flex-col p-4'>
                            <p className='text-lg font-semibold'>{item.movieId?.title}</p>
                            <p className='text-gray-400 text-sm'>{timeFormat(item.movieId?.runtime)}</p>
                            <p className='text-gray-400 text-sm mt-auto'>Watched on {dateFormat(item.watchedAt)}</p>
                        </div>
                    </div>
                    <div className='flex flex-col md:items-end md:text-right justify-center p-4'>
                        <button className='bg-primary px-6 py-2 text-sm rounded-full font-medium cursor-pointer hover:bg-primary-dull transition'>Watch Again</button>
                    </div>
                </div>
            )) : (
                <div className='text-gray-400 mt-10 text-center'>No watch history found</div>
            )}
        </div>
    ) : (
        <Loading />
    )
}

export default MyBookings