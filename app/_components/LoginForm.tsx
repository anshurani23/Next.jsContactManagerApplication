"use Client";
import React from 'react'
import { loginAction } from '../actions/auth';

const LoginForm = () => {
  return (
    <form className="space-y-4" action={loginAction}>
        <div>
            <label className='block text-sm font'>Email</label>
            <input 
                type="email"
                name="email"
                placeholder="Enter your email"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded"
            />
        </div>
        <div className="mt-3">
            <label className='block text-sm font'>
            Password
            </label>
            <input 
                type="password"
                name="password"
                required
                placeholder="Enter your password"
                className="w-full px-3 py-2 border border-gray-300 rounded"
            />
        </div>
        <button 
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Login</button>
    </form>
  )
}

export default LoginForm;