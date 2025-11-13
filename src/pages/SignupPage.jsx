import { useState } from "react";
import {motion} from "framer-motion"
import {User, Mail, Lock} from "lucide-react"
import { Link } from "react-router-dom";
import PasswordStrengthMeter from "../component/PasswordStrengthMeter";
import { useAuthStore } from "../store/authStore";
import { useNavigate } from "react-router-dom";
import {Loader} from "lucide-react";

import Input from "../component/Input";


export default function SignupPage() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const {signup, error, isLoading} = useAuthStore();
    const navigate = useNavigate();

    const handleSignUp = async(e) => {
        e.preventDefault();
        try {
            // Handle sign up logic here
            await signup(email, password, name);
            navigate("/verify-email");
        } catch (error) {
            console.log(error)
        }
    }

  return (
    <motion.div 
        initial={{opacity:0, y:50}} 
        animate={{opacity:1, y:0}} 
        transition={{duration:0.5}}
        className="max-w-md w-full bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-xl rounded-2xl shadow-xl overflow-hidden"
        >
        <div className="p-8">
            <h2 className="text-3xl font-bold mb-6 text-center bg-linerar-to-r from-green-400 to-emerald-500 text-white
            bg-clip-text ">Create Account</h2>
            <form onSubmit={handleSignUp} className="space-y-6" >
                <div>
                    <div>
                        <label className="block text-sm font-medium mb-2 text-white">Name</label>
                        <Input icon={User} type="text" value={name} onChange={(e)=> setName(e.target.value)} placeholder="Pepito Perez"/>
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2 text-white">Email</label>
                        <Input icon={Mail} type="email" value={email} onChange={(e)=> setEmail(e.target.value)} laceholder="Pepito-Perez@latierrita.com"/>
                        
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2 text-white">Password</label>
                        <Input icon={Lock} type="password" value={password} onChange={(e)=> setPassword(e.target.value)} laceholder="Password"/>
                    </div>
                </div>
                {error && <p className="text-red-500 font-semibold text-sm">{error}</p>}
                <PasswordStrengthMeter password={password} />
                <motion.button type="submit" className="mt-5 w-full py-3 px-4 bg-linear-to-r from-green-500 to-emerald-600 font-bold rounded-lg shadow-lg hover:from-green-600 hover:to-emerald-700 focus:outline-none focus:ring-2 text-white focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-gray-900 transition duration-200"
                whileHover={{scale: 1.02}}
                whileTap={{scale: 0.98}}
                disabled={isLoading}
                >{isLoading ? <Loader className="animate-spin mx-auto" size={24} /> : "Sign Up"}</motion.button>
            </form>
            
            <div className="mt-4 px-8 py-4 bg-gray-900 bg-opacity-50 flex justify-center rounded-2xl">
                <p className="text-sm text-gray-400">
                    Already have an account? <Link to={"/login"} className="text-green-400 hover:underline">Log In</Link>
                </p>

            </div>
        </div>


    </motion.div>
  )
}
