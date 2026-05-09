import { useState, createContext, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { LanguageProvider } from './context/LanguageContext'
import { userAPI } from './services/api'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import SurvivorDashboard from './pages/SurvivorDashboard'
import ProfessionalDashboard from './pages/ProfessionalDashboard'
import Community from './pages/Community'
import Professionals from './pages/Professionals'
import Advertising from './pages/Advertising'
import Profile from './pages/Profile'
import ChatLobby from './pages/ChatLobby'
import Messages from './pages/Messages'
import DoctorDashboard from './pages/DoctorDashboard'

export const AuthContext = createContext()

function App() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem('token')
      if (token) {
        try {
          const profile = await userAPI.getProfile()
          setUser(profile)
        } catch (err) {
          console.error('Failed to restore session', err)
          localStorage.removeItem('token')
        }
      }
      setLoading(false)
    }
    initAuth()
  }, [])

  const login = (userData) => {
    setUser(userData)
  }

  const logout = () => {
    localStorage.removeItem('token')
    setUser(null)
  }

  if (loading) {
    return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', color: '#d81b60' }}>Loading...</div>
  }

  return (
    <LanguageProvider>
      <AuthContext.Provider value={{ user, login, logout }}>
        <Router>
          <div className="app">
            <Navbar />
            <main className="main-content">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/community" element={<Community />} />
                <Route path="/professionals" element={<Professionals />} />
                <Route path="/advertising" element={<Advertising />} />
                <Route
                  path="/dashboard"
                  element={
                    !user ? <Navigate to="/" />
                      : user.role === 'doctor' ? <DoctorDashboard />
                      : user.role === 'professional' ? <ProfessionalDashboard />
                      : <SurvivorDashboard />
                  }
                />
                <Route path="/messages" element={<Messages />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/chat" element={<ChatLobby />} />
              </Routes>
            </main>
          </div>
        </Router>
      </AuthContext.Provider>
    </LanguageProvider>
  )
}

export default App
