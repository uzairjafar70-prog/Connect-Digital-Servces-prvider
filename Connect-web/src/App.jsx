import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Providers from './pages/Providers'
import ProviderDetail from './pages/ProviderDetail'
import Messaging from './pages/Messaging'
import Profile from './pages/Profile'
import Booking from './pages/Booking'
import './App.css'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [currentUser, setCurrentUser] = useState(null)

  return (
    <Router>
      <div className="app-container">
        <Header isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} currentUser={currentUser} />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/providers" element={<Providers />} />
            <Route path="/provider/:id" element={<ProviderDetail />} />
            <Route path="/messaging" element={<Messaging isLoggedIn={isLoggedIn} />} />
            <Route path="/profile" element={<Profile setCurrentUser={setCurrentUser} currentUser={currentUser} />} />
            <Route path="/booking/:providerId" element={<Booking />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
