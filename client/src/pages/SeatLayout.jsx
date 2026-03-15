import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import Loading from '../components/Loading'
import { ArrowLeftIcon } from 'lucide-react'
import ReactPlayer from 'react-player'

const SeatLayout = () => {

    const { id } = useParams()
    const [show, setShow] = useState(null)
    const navigate = useNavigate()

    useEffect(() => {
        const getShow = async () => {
            try {
                const response = await axios.get(`http://localhost:5000/api/movies/${id}`)
                if (response.data.success) {
                    setShow(response.data.movie)
                }
            } catch (error) {
                console.error("Error fetching movie or updating history:", error)
            }
        }
        getShow()
    }, [id])

    return show ? (
        <div className='flex flex-col px-6 md:px-16 lg:px-40 py-30 md:pt-40 min-h-screen'>
            <button
                onClick={() => navigate(-1)}
                className='flex items-center gap-2 mb-6 text-gray-400 hover:text-white transition cursor-pointer w-max'
            >
                <ArrowLeftIcon className='w-5 h-5' />
                Back to Details
            </button>

            <div className='w-full aspect-video bg-black rounded-xl overflow-hidden shadow-2xl relative'>
                <ReactPlayer
                    url='https://www.youtube.com/watch?v=WpW36ldAqnM'
                    width='100%'
                    height='100%'
                    controls={true}
                    playing={true}
                    onStart={async () => {
                        try {
                            const user = JSON.parse(localStorage.getItem('user'))
                            const userId = user?.id || user?._id
                            if (userId) {
                                await axios.post('http://localhost:5000/api/watch-history/add', {
                                    userId,
                                    movieId: id,
                                    progress: 0
                                })
                            }
                        } catch (error) {
                            console.error("Error updating watch history:", error)
                        }
                    }}
                />
            </div>

            <div className='mt-8'>
                <h1 className='text-3xl font-semibold'>{show.title}</h1>
                <div className='flex items-center gap-4 text-gray-400 mt-2 text-sm'>
                    <span>{show.release_date.split("-")[0]}</span>
                    <span>•</span>
                    <span>{show.genres.map(g => g.name).join(", ")}</span>
                    <span>•</span>
                    <span>{show.runtime} min</span>
                </div>
                <p className='text-gray-300 mt-4 max-w-4xl leading-relaxed'>{show.overview}</p>
            </div>
        </div>
    ) : (
        <Loading />
    )
}

export default SeatLayout