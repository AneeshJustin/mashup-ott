import React, { useEffect, useState } from 'react'
import Loading from '../../components/Loading'
import Title from '../../components/admin/Title'
import { dateFormat } from '../../lib/dateFormat.jsx';
import axios from 'axios'

const ListBookings = () => {

    const [listHistory, setListHistory] = useState([])
    const [loading, setLoading] = useState(true)

    const getAllHistory = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/watch-history/all')
            if (response.data.success) {
                setListHistory(response.data.history)
            }
        } catch (error) {
            console.error("Error fetching global watch history:", error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        getAllHistory()
    }, [])

    return !loading ? (
        <>
            <Title text1="Watch" text2="Activities" />
            <div className='max-w-4xl mt-6 overflow-x-auto'>
                <table className='w-full border-collapse rounded-md overflow-hidden text-nowrap'>
                    <thead>
                        <tr className='bg-primary/20 text-left text-white'>
                            <th className='p-2 font-medium pl-5' >User Name</th>
                            <th className='p-2 font-medium pl-5' >Email</th>
                            <th className='p-2 font-medium pl-5' >Movie Name</th>
                            <th className='p-2 font-medium pl-5' >Watched Date</th>
                        </tr>
                    </thead>
                    <tbody className='text-sm font-light'>
                        {listHistory.map((item, index) => (
                            <tr key={index} className='border-b border-primary/20 bg-primary/5 even:bg-primary/10'>
                                <td className='p-2 min-w-45 pl-5'>{item.userId?.name || 'Unknown User'}</td>
                                <td className='p-2'>{item.userId?.email || 'N/A'}</td>
                                <td className='p-2'>{item.movieId?.title || 'Unknown Movie'}</td>
                                <td className='p-2'>{dateFormat(item.watchedAt)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </>
    ) : <Loading />
}

export default ListBookings