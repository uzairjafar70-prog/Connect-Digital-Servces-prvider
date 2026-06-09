import { Link } from 'react-router-dom'
import { Shield, MapPin, MessageSquare, Zap } from 'lucide-react'
import AIChatBox from '../components/AIChatBox'
import GoogleMap from '../components/GoogleMap'
import { mockProviders } from '../data/providers'
import '../styles/Home.css'

function Home() {
  const features = [
    {
      icon: <Shield size={40} />,
      title: 'Verified Professionals',
      description: 'All providers are thoroughly verified and vetted for your peace of mind.'
    },
    {
      icon: <MapPin size={40} />,
      title: 'Location-Based Search',
      description: 'Find trusted professionals nearby with our intelligent location service.'
    },
    {
      icon: <MessageSquare size={40} />,
      title: 'Real-Time Messaging',
      description: 'Communicate directly with service providers for quick response and updates.'
    },
    {
      icon: <Zap size={40} />,
      title: 'Transparent Pricing',
      description: 'See upfront pricing with no hidden charges or surprise fees.'
    }
  ]

  const services = [
    { name: 'Plumbers', icon: '🔧' },
    { name: 'Electricians', icon: '⚡' },
    { name: 'Mechanics', icon: '🚗' },
    { name: 'Carpenters', icon: '🪵' },
    { name: 'Painters', icon: '🎨' },
    { name: 'HVAC Specialists', icon: '❄️' }
  ]

  const mapLocations = mockProviders.slice(0, 4).map(provider => ({
    position: provider.location,
    title: provider.name,
    info: `<div style="font-size:14px; line-height:1.4;"><strong>${provider.name}</strong><br/>${provider.profession}<br/>${provider.location.address || ''}</div>`
  }))

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Connect With Trusted Professionals</h1>
          <p>Find verified service providers, book appointments, and manage your home services all in one place.</p>
          <Link to="/providers" className="cta-button">
            Find Professionals Now
          </Link>
        </div>
        <div className="hero-image">
          <div className="hero-placeholder">
            <span>⚙️</span>
          </div>
        </div>
      </section>

      <section className="features">
        <h2>Why Choose Connect?</h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="services">
        <h2>Services We Connect You With</h2>
        <div className="services-grid">
          {services.map((service, index) => (
            <Link
              key={index}
              to="/providers"
              className="service-card"
            >
              <span className="service-icon">{service.icon}</span>
              <span className="service-name">{service.name}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="map-preview-section">
        <div className="map-preview-copy">
          <p className="eyebrow">Google Maps</p>
          <h2>Live provider map</h2>
          <p>See trusted service providers pinned on the map and jump directly to the full provider list.</p>
        </div>
        <GoogleMap
          locations={mapLocations}
          center={mockProviders[0]?.location || { lat: 37.78, lng: -122.41 }}
          zoom={12}
        />
      </section>

      <AIChatBox />

      <section className="stats">
        <div className="stat">
          <h3>5,000+</h3>
          <p>Verified Professionals</p>
        </div>
        <div className="stat">
          <h3>50,000+</h3>
          <p>Satisfied Customers</p>
        </div>
        <div className="stat">
          <h3>98%</h3>
          <p>Customer Satisfaction</p>
        </div>
        <div className="stat">
          <h3>24/7</h3>
          <p>Customer Support</p>
        </div>
      </section>

      <section className="testimonials">
        <h2>What Our Users Say</h2>
        <div className="testimonials-grid">
          <div className="testimonial">
            <p>"Connect made it so easy to find a reliable plumber. The messaging feature was super helpful!"</p>
            <h4>Sarah Johnson</h4>
            <span>⭐⭐⭐⭐⭐</span>
          </div>
          <div className="testimonial">
            <p>"I had my car fixed quickly and fairly. The transparent pricing is refreshing!"</p>
            <h4>Mike Davis</h4>
            <span>⭐⭐⭐⭐⭐</span>
          </div>
          <div className="testimonial">
            <p>"Best experience booking a service. Professional, on-time, and affordable."</p>
            <h4>Emily Chen</h4>
            <span>⭐⭐⭐⭐⭐</span>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <h2>Ready to Find Your Perfect Professional?</h2>
        <p>Join thousands of satisfied customers using Connect today</p>
        <Link to="/providers" className="cta-button-large">
          Start Browsing Professionals
        </Link>
      </section>
    </div>
  )
}

export default Home
