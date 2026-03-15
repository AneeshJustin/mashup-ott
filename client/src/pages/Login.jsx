import React, { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { assets } from '../assets/assets'
import axios from 'axios'

const Login = () => {
    const [isLogin, setIsLogin] = useState(true)
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const navigate = useNavigate()
    const location = useLocation()
    const from = location.state?.from?.pathname || "/"

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setLoading(true)

        try {
            const url = isLogin
                ? 'http://localhost:5000/api/auth/login'
                : 'http://localhost:5000/api/auth/register'

            const payload = isLogin
                ? { email, password }
                : { name, email, password }

            const response = await axios.post(url, payload)

            if (response.data.success) {
                // Save token and user to localStorage
                localStorage.setItem('token', response.data.token)
                localStorage.setItem('user', JSON.stringify(response.data.user))
                navigate(from, { replace: true })
            }

        } catch (error) {
            setError(error.response?.data?.message || "Something went wrong")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className='min-h-screen flex items-center justify-center bg-gray-900 px-4'>
            <div className='bg-gray-800 p-8 rounded-lg shadow-lg w-full max-w-md border border-gray-700'>
                <div className='flex justify-center mb-6'>
                    <img src={assets.logo} alt="Logo" className='h-12' />
                </div>
                <h2 className='text-3xl font-bold text-white mb-6 text-center'>
                    {isLogin ? 'Welcome Back' : 'Create Account'}
                </h2>

                {/* Error Message */}
                {error && (
                    <div className='bg-red-500 text-white text-sm p-3 rounded mb-4 text-center'>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className='space-y-4'>
                    {!isLogin && (
                        <div>
                            <label className='block text-gray-400 mb-1 text-sm'>Full Name</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className='w-full bg-gray-700 text-white rounded p-3 focus:outline-none focus:ring-2 focus:ring-primary'
                                placeholder="John Doe"
                                required
                            />
                        </div>
                    )}
                    <div>
                        <label className='block text-gray-400 mb-1 text-sm'>Email Address</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className='w-full bg-gray-700 text-white rounded p-3 focus:outline-none focus:ring-2 focus:ring-primary'
                            placeholder="you@example.com"
                            required
                        />
                    </div>
                    <div>
                        <label className='block text-gray-400 mb-1 text-sm'>Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className='w-full bg-gray-700 text-white rounded p-3 focus:outline-none focus:ring-2 focus:ring-primary'
                            placeholder="••••••••"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className='w-full bg-primary hover:bg-red-600 text-white font-bold py-3 rounded transition duration-200 mt-6 disabled:opacity-50'
                    >
                        {loading ? 'Please wait...' : isLogin ? 'Sign In' : 'Sign Up'}
                    </button>
                </form>

                <p className='text-gray-400 text-center mt-6 text-sm'>
                    {isLogin ? "Don't have an account? " : "Already have an account? "}
                    <button
                        onClick={() => { setIsLogin(!isLogin); setError('') }}
                        className='text-white hover:underline font-medium'
                    >
                        {isLogin ? 'Sign Up' : 'Sign In'}
                    </button>
                </p>
            </div>
        </div>
    )
}

export default Login