import {motion} from 'framer-motion'
import {useState} from 'react'
import {useAuthStore} from '../store/authStore.js'
import Input from '../component/Input.jsx';
import {ArrowLeft, Mail} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState('');
    const [isSbmitted, setIsSubmitted] = useState(false);
    const {isLoading, forgotPassword} = useAuthStore();

    const handleSubmit = async(e) => {
        e.preventDefault();
        await forgotPassword(email);
        setIsSubmitted(true);
    }
    
  return (
    <motion.div
    initial={{opacity:0, y:20}}
    animate={{opacity:1, y:0}}
    transition={{duration:0.5}}
    className='max-w-md w-full bg-gray-800 bg-opacity-50 backdrop-blur-2xl shadow-xl overflow-hidden p-8 rounded-lg'
    >
    <div>
        <h2 className='text-3xl font-bold mb-6 text-center  text-white '>
            Forgot Password Page
        </h2>
        {!isSbmitted ?  
            <form onSubmit={handleSubmit}>
                <p className='text-white font-semibold'>Enter Email Address</p>
                <Input 
                    icon={Mail} 
                    type="email" 
                    placeholder="Email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <motion.button
                    whileHover={{scale: 1.02}}
                    whileTap={{scale: 0.98}}
                    type="submit"
                    className='w-full bg-green-500  hover:bg-green-600 text-white font-semibold py-2 px-4 rounded mt-4'
                    disabled={isLoading}
                >
                    {isLoading ? 'Sending...' : 'Send Reset Link'}
                

                </motion.button>
            </form> 
            : (
                <div className='text-center'>
                    <motion.div
                    initial={{opacity:0, y:20}}
                    animate={{opacity:1, y:0}}
                    transition={{duration:0.5}}
                    className='w-16 h-16  bg-green-500 text-white rounded-full flex items-center justify-center mx-auto mb-4'>
                        <h3 className='text-2xl font-bold mb-4 text-green-400'>Email Sent!</h3>
                        <p className='text-white'>If an account with {email} exists, a password reset link has been sent.</p>
                    </motion.div>  
                </div>
            )
        }

    </div>
    <div
    className='px-8 py-4 bg-gray-900 flex justify-center items-center mt-6 rounded-lg'>
        <Link to="/login" className='text-green-400 hover:underline flex items-center'>
            <ArrowLeft className='mr-2' />
            Back to Login
        </Link>
    </div>
    </motion.div>
  )
}
