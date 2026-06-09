import { useParams } from 'react-router-dom'
import { useState } from 'react'
import { Calendar, Clock, MapPin, User, DollarSign } from 'lucide-react'
import '../styles/Booking.css'

function Booking() {
  const { providerId } = useParams()
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    duration: 1,
    address: '',
    serviceType: '',
    description: '',
    name: '',
    phone: '',
    email: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const serviceTypes = [
    'General Maintenance',
    'Repair',
    'Installation',
    'Inspection',
    'Emergency Service'
  ]

  const timeSlots = [
    '8:00 AM', '8:30 AM', '9:00 AM', '9:30 AM', '10:00 AM',
    '10:30 AM', '11:00 AM', '2:00 PM', '2:30 PM', '3:00 PM',
    '3:30 PM', '4:00 PM', '4:30 PM', '5:00 PM'
  ]

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Booking submitted:', formData)
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({
        date: '',
        time: '',
        duration: 1,
        address: '',
        serviceType: '',
        description: '',
        name: '',
        phone: '',
        email: ''
      })
    }, 3000)
  }

  const estimatedCost = formData.duration * 85

  return (
    <div className="booking-page">
      <div className="booking-header">
        <h1>Book a Service</h1>
        <p>Schedule your service with a trusted professional</p>
      </div>

      {submitted ? (
        <div className="success-message">
          <h2>✓ Booking Confirmed!</h2>
          <p>Your booking has been submitted successfully. The professional will confirm within the next hour.</p>
          <p>Check your email for details and confirmation.</p>
        </div>
      ) : (
        <div className="booking-container">
          <form onSubmit={handleSubmit} className="booking-form">
            <fieldset>
              <legend>Service Details</legend>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="date">
                    <Calendar size={18} />
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    min={new Date().toISOString().split('T')[0]}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="time">
                    <Clock size={18} />
                    Preferred Time
                  </label>
                  <select
                    id="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a time</option>
                    {timeSlots.map(slot => (
                      <option key={slot} value={slot}>{slot}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="duration">
                    <Clock size={18} />
                    Duration (hours)
                  </label>
                  <select
                    id="duration"
                    name="duration"
                    value={formData.duration}
                    onChange={handleChange}
                    required
                  >
                    <option value="0.5">30 minutes</option>
                    <option value="1">1 hour</option>
                    <option value="1.5">1.5 hours</option>
                    <option value="2">2 hours</option>
                    <option value="3">3 hours</option>
                    <option value="4">4 hours</option>
                    <option value="full">Full day (8 hours)</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="serviceType">Service Type</label>
                  <select
                    id="serviceType"
                    name="serviceType"
                    value={formData.serviceType}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select service type</option>
                    {serviceTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="address">
                  <MapPin size={18} />
                  Service Location
                </label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  placeholder="Enter your address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="description">Service Description</label>
                <textarea
                  id="description"
                  name="description"
                  placeholder="Describe the service you need (optional)"
                  value={formData.description}
                  onChange={handleChange}
                  rows="4"
                />
              </div>
            </fieldset>

            <fieldset>
              <legend>Your Information</legend>

              <div className="form-row">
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

                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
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
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Your email address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </fieldset>

            <div className="price-summary">
              <div className="summary-row">
                <span>Hourly Rate:</span>
                <span>$85 x {formData.duration} hour{formData.duration !== 1 ? 's' : ''}</span>
              </div>
              <div className="summary-row total">
                <span>Estimated Total:</span>
                <span>${estimatedCost.toFixed(2)}</span>
              </div>
              <p className="price-note">Final price may vary based on actual time and complexity.</p>
            </div>

            <button type="submit" className="submit-booking-btn">
              <DollarSign size={18} />
              Proceed to Payment - ${estimatedCost.toFixed(2)}
            </button>

            <div className="booking-info">
              <p>✓ Secure payment with encryption</p>
              <p>✓ Cancel free up to 24 hours before</p>
              <p>✓ Professional will confirm within 1 hour</p>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}

export default Booking
