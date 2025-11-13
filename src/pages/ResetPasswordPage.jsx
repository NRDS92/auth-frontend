import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useAuthStore } from '../store/authStore.js'
import { useParams, useNavigate } from 'react-router-dom'
import Input from '../component/Input';
import { Lock } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ResetPasswordPage() {
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const {resetPassword,error, isLoading, message} = useAuthStore();
    
    const {token} = useParams();
    const navigate = useNavigate();

    const handlesubmit = async(e) => {
        e.preventDefault();
        if(password !== confirmPassword){
            alert("Passwords do not match");
            return;
        }
        try {
            await resetPassword(token, password);
            navigate('/login');
            toast.success("Password reset successful. Please login with your new password.");
            setTimeout(()=>{
                navigate('/login');
            }, 2000);
        } catch (error) {
            console.log(error)
            toast.error(error.response?.data?.message || error.message);
        }
    }

  return (
    <motion.div
        initial={{opacity:0, y:20}}
        animate={{opacity:1, y:0}}
        transition={{duration:0.5}}
        className=' max-w-md w-full bg-gray-800 bg-opacity-50 overflow-hidden backdrop-filter backdrop-blur-2xl rounded-2xl shadow-xl p-8'
    >
        <div className='p-8'>
            <h2 className='text-3xl font-bold mb-6 text-center text-white'> Reset Password</h2>
            {error && <p className='text-red-500 mb-4'>{error}</p>}
            {message && <p className='text-green-500 mb-4'>{message}</p>}

            <form onSubmit={handlesubmit}>
            <Input
                icon={Lock}
                type="password"
                placeholder="New Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
            />
            <Input
                icon={Lock}
                type="password"
                placeholder="Confirm new Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
            />
            <motion.button
                whileHover={{scale: 1.02}}
                whileTap={{scale: 0.98}}
                type="submit"
                className='w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded mt-4'
                disabled={isLoading}
            >
                {isLoading ? 'Resetting...' : 'Reset Password'}
            </motion.button>
            </form>
                
        </div>
    </motion.div>
  )
}
