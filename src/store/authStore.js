import {create} from 'zustand';
import axios from 'axios';



const API_URL =   import.meta.env.VITE_API_URL;
axios.defaults.withCredentials = true;

export const useAuthStore = create((set) => ({
    user:null,
    isAuthenticated: false,
    error:null,
    isLoading: false,
    isCheckingAuth: true,
    message:null,

    login: async(email, password) =>{
        set({isLoading:true, error:null});
        try {
            const  res = await axios.post(`${API_URL}/api/auth/login`, {email, password});
            set({user: res.data.user, isAuthenticated:true, isLoading:false});
        } catch (error) {
            set({error: error.response?.data?.message || error.message, isLoading:false});
            throw error;
        }
    },

    signup: async(email, password, name) =>{
        set({isLoading:true, error:null});
        try {
            const res = await axios.post(`${API_URL}/api/auth/signup`, {email, password, name});
            set({user: res.data.user, isAuthenticated:true, isLoading:false});
        } catch (error) {
            set({error: error.response?.data?.message || error.message, isLoading:false});
        }
    },
    verifyEmail: async(code) =>{
        set({isLoading:true, error:null});
        try {
            const res = await axios.post(`${API_URL}/api/auth/verify-email`, {code});
            set({user: res.data.user, isAuthenticated:true, isLoading:false});
            return res.data;
        } catch (error) {
            set({error: error.response?.data?.message || error.message, isLoading:false});
            throw error;
        }
    },
    checkAuth: async() =>{
    
    set({isCheckingAuth:true, error:null});
    try {
        const res = await axios.get(`${API_URL}/api/auth/check-auth`);
        set({user: res.data.user, isAuthenticated:true, isCheckingAuth:false});

    } catch (error) {
        set({user:null, isAuthenticated:false, isCheckingAuth:false});
    }
    },
    logout: async() =>{
    set({isLoading:true, error:null});
    try {
        const res = await axios.post(`${API_URL}/api/auth/logout`);
        set({user:null, isAuthenticated:false, isLoading:false});
    } catch (error) {
        set({error: error.response?.data?.message || error.message, isLoading:false});
        throw error;
    }
    },
    forgotPassword: async(email) =>{ 
        set({isLoading:true, error:null});
        try {
            const res = await axios.post(`${API_URL}/api/auth/forgot-password`, {email});
            set({message: res.data.message, isLoading:false});
            return res.data;
        }catch (error) {
            set({error: error.response?.data?.message || error.message, isLoading:false});
            throw error;
        }
    },
    resetPassword: async(token, password) =>{
        set({isLoading:true, error:null});
        try {
            const res = await axios.post(`${API_URL}/api/auth/reset-password/${token}`, { password});
            set({message: res.data.message, isLoading:false});
            return res.data;
        } catch (error) {
            set({error: error.response?.data?.message || error.message, isLoading:false});
            throw error;
        }
    }
}));