import { useState } from 'react'
import { User, Mail, Phone, MapPin, Lock, Eye, EyeOff, LogOut } from 'lucide-react'
import '../styles/Profile.css'

function Profile({ setCurrentUser, currentUser }) {
  const [isLoginMode, setIsLoginMode] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [formData, setFormData] = useState({
    name: currentUser?.name || '',
    email: currentUser?.email || '',
    phone: currentUser?.phone || '',
    address: currentUser?.address || '',
    password: '',
    confirmPassword: ''
  })

  const [userProfile, setUserProfile] = useState(currentUser || {
    name: 'Guest User',
    email: 'user@example.com',
    phone: '+1-555-0000',
    address: '123 Main St, City, State 12345',
    joinDate: '2024-01-15',
    bookings: 5,
    spent: 425,
    verified: false
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (isLoginMode) {
      // Login logic
      setCurrentUser({
        name: formData.name,
        email: formData.email
      })
      setUserProfile({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        joinDate: '2024-01-15',
        bookings: 5,
        spent: 425,
        verified: true
      })
      alert('Logged in successfully!')
    } else {
      // Sign up logic
      if (formData.password !== formData.confirmPassword) {
        alert('Passwords do not match!')
        return
      }
      setCurrentUser({
        name: formData.name,
        email: formData.email
      })
      setUserProfile({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        joinDate: new Date().toISOString().split('T')[0],
        bookings: 0,
        spent: 0,
        verified: false
      })
      alert('Account created successfully!')
    }
  }

  const handleLogout = () => {
    setCurrentUser(null)
    setFormData({
      name: '',
      email: '',
      phone: '',
      address: '',
      password: '',
      confirmPassword: ''
    })
    alert('Logged out successfully!')
  }

  if (currentUser) {
    return (
      <div className="profile-page">
        <div className="profile-container">
          <div className="profile-header">
            <div className="profile-avatar">
              {userProfile.name.charAt(0).toUpperCase()}
            </div>
            <div className="profile-title">
              <h1>{userProfile.name}</h1>
              <p>Member since {new Date(userProfile.joinDate).toLocaleDateString()}</p>
            </div>
            {userProfile.verified && <span className="verified-badge">✓ Verified</span>}
          </div>

          <div className="profile-content">
            <div className="profile-section">
              <h2>Personal Information</h2>
              <div className="info-grid">
                <div className="info-item">
                  <label>Email</label>
                  <div className="info-value">
                    <Mail size={18} />
                    <span>{userProfile.email}</span>
                  </div>
                </div>
                <div className="info-item">
                  <label>Phone</label>
                  <div className="info-value">
                    <Phone size={18} />
                    <span>{userProfile.phone}</span>
                  </div>
                </div>
                <div className="info-item">
                  <label>Address</label>
                  <div className="info-value">
                    <MapPin size={18} />
                    <span>{userProfile.address}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="profile-section">
              <h2>Usage Statistics</h2>
              <div className="stats-grid">
                <div className="stat">
                  <span className="stat-number">{userProfile.bookings}</span>
                  <span className="stat-label">Total Bookings</span>
                </div>
                <div className="stat">
                  <span className="stat-number">${userProfile.spent}</span>
                  <span className="stat-label">Total Spent</span>
                </div>
                <div className="stat">
                  <span className="stat-number">12</span>
                  <span className="stat-label">Reviews</span>
                </div>
                <div className="stat">
                  <span className="stat-number">4.8</span>
                  <span className="stat-label">Avg Rating</span>
                </div>
              </div>
            </div>

            <div className="profile-section">
              <h2>Recent Bookings</h2>
              <div className="bookings-list">
                <div className="booking-item">
                  <h4>John Smith - Plumber</h4>
                  <p>Completed on May 15, 2024</p>
                  <span className="status completed">Completed</span>
                </div>
                <div className="booking-item">
                  <h4>Sarah Lee - Electrician</h4>
                  <p>Scheduled for May 20, 2024</p>
                  <span className="status scheduled">Scheduled</span>
                </div>
              </div>
            </div>

            <div className="profile-section">
              <h2>Privacy Settings</h2>
              <div className="privacy-options">
                <label className="checkbox-item">
                  <input type="checkbox" defaultChecked />
                  <span>Show profile to service providers</span>
                </label>
                <label className="checkbox-item">
                  <input type="checkbox" defaultChecked />
                  <span>Receive booking notifications</span>
                </label>
                <label className="checkbox-item">
                  <input type="checkbox" defaultChecked />
                  <span>Receive promotional emails</span>
                </label>
                <label className="checkbox-item">
                  <input type="checkbox" />
                  <span>Make phone number private</span>
                </label>
              </div>
            </div>

            <button onClick={handleLogout} className="logout-btn">
              <LogOut size={18} />
              Sign Out
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="profile-page">
      <div className="auth-container">
        <div className="auth-box">
          <div className="auth-tabs">
            <button
              className={`tab ${isLoginMode ? 'active' : ''}`}
              onClick={() => setIsLoginMode(true)}
            >
              Sign In
            </button>
            <button
              className={`tab ${!isLoginMode ? 'active' : ''}`}
              onClick={() => setIsLoginMode(false)}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            <h2>{isLoginMode ? 'Welcome Back' : 'Create Account'}</h2>

            {!isLoginMode && (
              <div className="form-group">
                <label htmlFor="name">
                  <User size={18} />
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
            )}

            <div className="form-group">
              <label htmlFor="email">
                <Mail size={18} />
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="your@email.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            {!isLoginMode && (
              <div className="form-group">
                <label htmlFor="phone">
                  <Phone size={18} />
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder="Your phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>
            )}

            {!isLoginMode && (
              <div className="form-group">
                <label htmlFor="address">
                  <MapPin size={18} />
                  Address
                </label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  placeholder="Your address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                />
              </div>
            )}

            <div className="form-group">
              <label htmlFor="password">
                <Lock size={18} />
                Password
              </label>
              <div className="password-input">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="password-toggle"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {!isLoginMode && (
              <div className="form-group">
                <label htmlFor="confirmPassword">Confirm Password</label>
                <div className="password-input">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    id="confirmPassword"
                    name="confirmPassword"
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="password-toggle"
                  >
                    {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
            )}

            <button type="submit" className="submit-btn">
              {isLoginMode ? 'Sign In' : 'Create Account'}
            </button>

            {isLoginMode && (
              <a href="#" className="forgot-password">Forgot your password?</a>
            )}
          </form>

          <div className="social-auth">
            <p>Or continue with</p>
            <div className="social-buttons">
              <button className="social-btn">Google</button>
              <button className="social-btn">Facebook</button>
            </div>
          </div>

          <p className="terms-text">
            By continuing, you agree to Connect's Terms of Service and Privacy Policy
          </p>
        </div>
      </div>
    </div>
  )
}

export default Profile
