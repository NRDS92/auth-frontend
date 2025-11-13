import {useEffect, useRef, useState} from 'react'
import { useNavigate } from 'react-router-dom';
import {motion} from "framer-motion";
import { useAuthStore } from '../store/authStore';
import toast from 'react-hot-toast';

123

export default function VerifyEmail() {
    const [code, setCode] = useState(["", "", "", "", "", ""]);
    const inputRefs = useRef([]);
    const navigate = useNavigate()

    const {error, isLoading, verifyEmail} = useAuthStore();

    const handleChange = (index, value) => {
      const newCode = [...code];
      
      if (value.length > 1) {
        const pastedCode = value.slice(0,6).split('');
        for (let i = 0; i < 6; i++) {
          newCode[i] = pastedCode[i] || "";
        }
        setCode(newCode);
        // Focus on the last non-empty input or the first empty one
        const lastFilledIndex = newCode.findIndex(digit => digit === "");
        const focusIndex = lastFilledIndex < 5 ? lastFilledIndex + 1: 5;
        inputRefs.current[focusIndex].focus(); 
      } else {
        newCode[index] = value;
        setCode(newCode);
        // Move to next input if a digit is entered
        if (value && index < 5) {
          inputRefs.current[index + 1].focus();
        }
      }
    }
    const handleKeyDown = (index, e) => {
        if(e.key === "Backspace" && !code[index] && index > 0){
          inputRefs.current[index - 1].focus();
        }
    }

    const handleSubmit = async (e) => {
      e.preventDefault();
      const verificationCode = code.join("");
      try {
        await verifyEmail(verificationCode);
        navigate("/");
        toast.success("Email verified successfully!");
      } catch (error) {
        toast.error("Email verification failed.");
        console.log(error)
      };
    }

    // Auto submit  when all inputs are filled
    useEffect(() => {
      if(code.every(digit => digit !== "")){
        handleSubmit(new Event('submit'));
      }
    },[code])

  return (
    <motion.div 
        initial={{opacity:0, y:20}}
        animate={{opacity:1, y:0}}
        transition={{duration:0.5}}
        className='max-w-md w-full bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-xl rounded-2xl p-8 shadow-xl overflow-hidden '>
    <h2 className='text-white text-center text-3xl my-6 font-bold'>Verify Your Email</h2>
    <form className='space-y-6' onSubmit={handleSubmit}>
        <div className='flex justify-between'>
        {code.map((digit, index) => (
            <input 
                key={index} 
                type="text" 
                maxLength="6" 
                value={digit}
                ref={(el)=>(inputRefs.current[index] = el)}
                onChange={(e)=>handleChange(index, e.target.value)}
                onKeyDown={(e)=>handleKeyDown(index, e)}
                className='w-12 h-12 text-center text-2xl font-bold bg-gray-700 text-white border-2 border-gray-600 rounded-lg focus:border-green-500 foucs:outline-none'
                />))}

        </div>
        <motion.button type="submit" className="mt-5 w-full py-3 px-4 bg-linear-to-r from-green-500 to-emerald-600 font-bold rounded-lg shadow-lg hover:from-green-600 hover:to-emerald-700 focus:outline-none focus:ring-2 text-white focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-gray-900 transition duration-200"
                whileHover={{scale: 1.02}}
                whileTap={{scale: 0.98}}
                disabled={isLoading || code.some(digit => digit === "")}
                >
                
                Verify Email
        </motion.button>

    </form>
    </motion.div>
  )
}
