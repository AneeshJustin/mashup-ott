import { ArrowRight, CalendarIcon, ClockIcon } from 'lucide-react'
import React from 'react'
import { assets } from "../assets/assets";
import { useNavigate } from 'react-router-dom';

const HeroSection = () => {
    const navigate = useNavigate();

    return (
        <div
            className='flex flex-col items-start justify-center gap-4 px-6 md:px-16 lg:px-36 pt-20 md:pt-24 bg-cover bg-center h-screen relative'
            style={{ backgroundImage: `linear-gradient(to right, rgba(17, 24, 39, 0.9), rgba(17, 24, 39, 0.3)), url(${assets.backgroundImage})` }}
        >
            <img src={assets.marvelLogo} alt="" className='max-h-11 lg:h-11 mt-8' />
            <h1 className='text-5xl md:text-[70px] md:leading-tight font-semibold max-w-3xl'>Guardians of the Galaxy Vol. 2</h1>

            <div className='flex items-center gap-4 text-gray-300'>
                <span>Action | Adventure | Sci-Fi</span>
                <div className='flex items-center gap-1'>
                    <CalendarIcon className='w-5 h-5' />2017
                </div>
                <div className='flex items-center gap-1'>
                    <ClockIcon className='w-5 h-5' />2h 16m
                </div>

            </div>
            <p className='max-w-md text-gray-300 line-clamp-3'>The Guardians must fight to keep their newfound family together as they unravel the mysteries of Peter Quill's true parentage.</p>
            <button onClick={() => navigate(`/movies/284053`)} className='flex items-center gap-1 px-6 py-3 text-sm bg-primary hover:bg-primary-dull transition rounded-full font-medium cursor-pointer'>
                Watch Now
                <ArrowRight className='w-5 h-5' />
            </button>
        </div>
    )
}

export default HeroSection