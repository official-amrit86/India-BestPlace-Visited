// -------------------------
import axios from 'axios'


const BASE = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000'


export const registerUser = (payload) => {
return axios.post(`${BASE}/api/auth/register`, payload)
}


export const loginUser = (payload) => {
return axios.post(`${BASE}/api/auth/login`, payload)
}


// If your backend provides endpoints for google/facebook redirect or token exchange you can call them
export const oauthRedirect = (provider) => {
// backend should redirect user to provider, or return provider URL
return `${BASE}/api/auth/${provider}`
}


// Optional: exchange token endpoint if backend supports server-side token exchange
export const exchangeOauthToken = (provider, token) => {
return axios.post(`${BASE}/api/auth/${provider}/callback`, { token })
}