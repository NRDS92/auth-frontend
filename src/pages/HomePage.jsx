import React from 'react'
import {motion} from "framer-motion";
import { useAuthStore } from '../store/authStore';
import { formatDate } from '../utils/date';


export default function HomePage() {
    const {user, logout} = useAuthStore()

    const handleLogout =  () => {
         logout();
    }


  return (
    <motion.div
        initial={{opacity:0, scale:0.95}}
        animate={{opacity:1, scale:1}}
        transition={{duration:0.5}}
        exit={{opacity:0, scale:0.9}}
        className="max-w-md w-full mx-auto mt-10 p-8 bg-gray-900 bg-opacity-80 backdrop-filter backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-800">
    
    <h2 className='text-center text-white font-bold text-3xl'>DASHBOARD</h2>
    <div>
        <motion.div
            className='p-4 bg-gray-800 bg-opacity-50 rounded-lg border-gray-700 '
            initial={{opacity:0, y:20}}
            animate={{opacity:1, y:0}}
            transition={{delay:0.2}}
        >
            <h3 className='text-gray-300 font-semibold'>Profile Information</h3>
            <p className='text-gray-400'><span className='font-semibold text-white'>Name:</span> {user.name}</p>
            <p className='text-gray-400'><span className='font-semibold text-white'>Email:</span> {user.email}</p>
            <p className='text-gray-400'><span className='font-semibold text-white'>Verified:</span> {user.isVerified ? "Yes" : "No"}</p>
        </motion.div>
        <motion.div
            className='mt-6 p-4 bg-gray-800 bg-opacity-50 rounded-lg border-gray-700 '
            initial={{opacity:0, y:20}}
            animate={{opacity:1, y:0}}
            transition={{delay:0.3}}
        >
            <h3 className='text-gray-300 font-semibold mb-2'>Account Activity</h3>
            <p className='text-gray-300'>
                <span className='font-semibold text-white'>Joined:</span> {formatDate(user.createdAt)}
            </p>
            <p className='text-gray-300'>
                <span className='font-semibold text-white'>Last Login:</span> {formatDate(user.lastLogin)}
            </p>
        </motion.div>
    </div>
    <motion.div
        className='mt-4 text-center'
        initial={{opacity:0, y:20}}
        animate={{opacity:1, y:0}}
        transition={{delay:0.4}}
    >
        <motion.button
        whileHover={{scale:1.05}}
        whileTap={{scale:0.95}}
        onClick={handleLogout}
        className='w-full py-3 px-4 bg-linear-to-r from-green-500 to-emerald-600 text-white font-bold rounded-lg shadow-lg hover:from-green-600 hover:to-emerald-700 focus:outline-none focus:ring-2  focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-gray-900 transition duration-200'
        >
            Logout
        </motion.button>
        </motion.div>
    

    </motion.div>
  )
}
