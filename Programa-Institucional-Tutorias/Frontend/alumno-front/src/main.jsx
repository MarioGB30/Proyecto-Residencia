import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import AuthService from './services/AuthService'
import { AuthProvider } from './context/AuthContext'
//import 'bootstrap/dist/css/bootstrap.min.css'

// Set Authorization header synchronously before mounting the app
const token = localStorage.getItem('authToken')
if (token) {
  AuthService.setAuthToken(token)
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </StrictMode>,
)
