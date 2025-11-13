import { Route, Routes } from "react-router-dom"
import { Toaster } from "react-hot-toast"
import { Navigate } from "react-router-dom"
import { useAuthStore } from "./store/authStore.js"
import { useEffect } from "react"

import FloatingShape from "./component/FloatingShape"
import SignupPage from "./pages/SignupPage.jsx"
import LoginPage from "./pages/LoginPage.jsx"
import VerifyEmail from "./pages/VerifyEmail.jsx"
import LoadingSpinner from "./component/LoadingSpiner.jsx"
import ForgotPasswordPage from "./pages/ForgotPasswordPage.jsx"
import ResetPasswordPage from "./pages/ResetPasswordPage.jsx"

import HomePage from "./pages/HomePage.jsx"

//Protect routes that require authentication
const ProtectedRoute = ({children}) => {
  const {isAuthenticated, user} = useAuthStore()

  if(!isAuthenticated){
    return <Navigate to="/login" replace />
  }
  if(!user.isVerified){
    return <Navigate to="/verify-email" replace />
  }
  return children
}
// Redirect authenticated users away from login/signup pages can be handled here or in individual pages
  const RedirectIfAuthenticated = ({children}) => {
    const {isAuthenticated, user} = useAuthStore()

        if(isAuthenticated && user.isVerified){
      return <Navigate to="/" replace />
    }
    return children
  }



function App() {

  const {checkAuth, isCheckingAuth} =useAuthStore()

  useEffect(() =>{
    checkAuth()
  }, [checkAuth])

  if(isCheckingAuth){
    return <LoadingSpinner />
  }


  return (
    <div className="min-h-screen bg-linear-to-br from-gray-900 via-green-900  to-emerald-900 flex items-center justify-center relative overflow-hidden">
      <FloatingShape
      color={"bg-green-500"} size={"w-64 h-64"} top="-5%" left="10%" delay={0} />
      <FloatingShape
      color="bg-emerald-500" size="w-48 h-48" top="70%" left="80%" delay={5} />
      <FloatingShape
      color="bg-lime-500" size="w-32 h-32" top="45%" left="-10%" delay={2} />
      <Routes>
        <Route path="/" element={ <ProtectedRoute><HomePage /></ProtectedRoute>} />
        <Route path="/signup" element={<RedirectIfAuthenticated>
          <SignupPage />
          </RedirectIfAuthenticated>} />
        <Route path="/login" element={<RedirectIfAuthenticated><LoginPage /></RedirectIfAuthenticated>} />
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route path="/forgot-password" element={<RedirectIfAuthenticated><ForgotPasswordPage /></RedirectIfAuthenticated>} />
        <Route path="/reset-password/:token" element={<RedirectIfAuthenticated><ResetPasswordPage /></RedirectIfAuthenticated>} />
      </Routes>
      <Toaster />
    </div>
  )
}

export default App
