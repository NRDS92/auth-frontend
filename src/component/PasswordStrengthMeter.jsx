import { Check, X } from 'lucide-react';
import React from 'react'


const PasswordCriteria = ({password})=>{
  const criteria = [
    {label: "At least 8 characters", test: password.length >= 8},
    {label: "Contains uppercase letter", test:/[A-Z]/.test(password)},
    {label: "Contains lowercase letter", test:/[a-z]/.test(password)},
    {label: "Contains number", test:/[0-9]/.test(password)},
    {label: "Contains special character", test: /[!@#$%^&*(),.?":{}|<>]/.test(password)},
  ];
  return (
    <div className='mt-2 space-y-1'>
      {criteria.map((item, index) => (
        <div key={index} className='flex items-center text-xs'>
          {item.test ? (<Check className='size-4 text-green-500 mr-2' />) :(<X className='size-4 text-gray-500 mr-2' />)}
          <span className={item.test ? "text-green-500":"text-gray-500"}>{item.label}</span>
        </div>
        
      ))}
      
    </div>
  )
}

export default function PasswordStrengthMeter({password}) {

  const getStrength = (pass) => {
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) score++;
    return score;
  }
  const strength = getStrength(password);

  const getColor = (strength) => {
    if (strength === 0) return "bg-gray-700";
    if (strength === 1) return "bg-red-500";
    if (strength === 2) return "bg-yellow-500";
    if (strength === 3) return "bg-yellow-400";
    if (strength === 4) return "bg-green-400";
    if (strength === 5) return "bg-green-500";
    return "bg-green-500";
  }

  const getStrengthLabel = (strength) => {
    if (strength === 0) return "Very Weak";
    if (strength === 1) return "Weak";
    if (strength === 2) return "Fair";
    if (strength === 3) return "Good";
    if (strength === 4) return "Strong";
    if (strength === 5) return "Very Strong";
    return "Strong";
  }
  return (
    <div className='mt-2'>
      <div className='flex justify-between items-center mb-1'>
        <span className='text-xs text-gray-400'>Password strength</span>
        <span className='text-xs text-gray-400'>{getStrengthLabel(strength)}</span>
      </div>
      <div className='flex space-x-1'>
        {[...Array(5)].map((_, index) => (
          <div key={index} className={`w-1/5 h-2 rounded transition-colors duration-300 ${index < strength ? getColor(strength) : 'bg-gray-700'}`}></div>
        ))}
      </div>
      <PasswordCriteria password={password} />
    </div>
  )
}
