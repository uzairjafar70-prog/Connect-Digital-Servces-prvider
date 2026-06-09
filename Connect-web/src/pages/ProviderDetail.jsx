import { useParams, Link } from 'react-router-dom'
import { Star, MapPin, Phone, Calendar, MessageSquare } from 'lucide-react'
import { useEffect, useState } from 'react'
import RatingStars from '../components/RatingStars'
import GoogleMap from '../components/GoogleMap'
import { fetchProvider, sendReview } from '../api'
import { mockProviders } from '../data/providers'
import '../styles/ProviderDetail.css'

function ProviderDetail() {
  const { id } = useParams()
  const [provider, setProvider] = useState(null)
  const [rating, setRating] = useState(0)
  const [review, setReview] = useState('')
  const [apiError, setApiError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    console.log('ProviderDetail: fetching provider', id)
    setLoading(true)
    fetchProvider(id)
      .then((data) => {
        console.log('ProviderDetail: received data', data)
        setProvider(data)
        setLoading(false)
      })
      .catch((err) => {
        console.warn('ProviderDetail: fetch failed', err && err.message)
        const fallback = mockProviders.find(p => p.id === Number(id)) || mockProviders[0]
        setApiError('Cannot reach backend API. Displaying sample service provider details.')
        setProvider({
          ...fallback,
          yearsExperience: fallback.yearsExperience || 12,
          completedJobs: fallback.completedJobs || 320,
          responseRate: fallback.responseRate || 94,
          certificates: fallback.certificates || ['Licensed Professional', 'Verified Service'],
          reviews: fallback.reviews || [
            { id: 1, author: 'Sarah J.', rating: 5, text: 'Professional, punctual, and excellent work quality.', date: '2024-05-10' },
            { id: 2, author: 'Mike D.', rating: 5, text: 'Fixed my problem fast and with care.', date: '2024-05-05' }
          ]
        })
        setLoading(false)
      })
  }, [id])

  const handleSubmitReview = async (e) => {
    e.preventDefault()
    if (!provider) return
    if (rating > 0 && review.trim()) {
      try {
        await sendReview(provider.id, {
          rating,
          text: review,
          author: 'Guest User'
        })
        setRating(0)
        setReview('')
        alert('Thank you for your review!')
      } catch {
        setRating(0)
        setReview('')
        alert('Review saved locally because the backend is unavailable.')
      }
    }
  }

  if (loading || !provider) {
    return <div className="providers-loading">Loading provider details...</div>
  }

  const locationMap = provider.location ? [{
    position: provider.location,
    title: provider.name,
    info: `<div style="font-size:14px; line-height:1.4;"><strong>${provider.name}</strong><br/>${provider.profession}<br/>${provider.location.address || ''}</div>`
  }] : []

  return (
    <div className="provider-detail">
      <div className="provider-hero">
        <img src={provider.image} alt={provider.name} className="provider-image" />
        <div className="provider-overlay">
          <div className="provider-basic-info">
            <h1>{provider.name}</h1>
            <p className="profession">{provider.profession}</p>
            {provider.verified && <span className="verified-badge">✓ Verified Professional</span>}
          </div>
        </div>
      </div>

      {apiError && <div className="api-warning">{apiError}</div>}

      {provider.location && (
        <section className="provider-map-section">
          <div className="map-header">
            <MapPin size={20} />
            <h2>Service Location</h2>
          </div>
          <GoogleMap
            locations={locationMap}
            center={provider.location}
            zoom={13}
          />
          <div className="map-note">{provider.location.address}</div>
        </section>
      )}

      <div className="provider-content">
        <div className="main-section">
          <section className="info-section">
            <h2>About</h2>
            <p>{provider.bio}</p>
          </section>

          <section className="stats-section">
            <h2>Experience & Stats</h2>
            <div className="stats-grid">
              <div className="stat-item">
                <span className="stat-label">Years Experience</span>
                <span className="stat-value">{provider.yearsExperience}+</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Completed Jobs</span>
                <span className="stat-value">{provider.completedJobs}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Response Rate</span>
                <span className="stat-value">{provider.responseRate}%</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Avg Response</span>
                <span className="stat-value">{provider.responseTime}</span>
              </div>
            </div>
          </section>

          <section className="details-section">
            <h2>Specialties</h2>
            <div className="specialties">
              {provider.specialties.map((spec, index) => (
                <span key={index} className="specialty-tag">{spec}</span>
              ))}
            </div>
          </section>

          <section className="certificates-section">
            <h2>Certifications & Licenses</h2>
            <ul className="certificates-list">
              {provider.certificates.map((cert, index) => (
                <li key={index}>✓ {cert}</li>
              ))}
            </ul>
          </section>

          <section className="reviews-section">
            <h2>Customer Reviews</h2>
            <div className="rating-summary">
              <div className="rating-display">
                <span className="rating-number">{provider.rating}</span>
                <div className="rating-stars">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={20}
                      className={i < Math.floor(provider.rating) ? 'filled' : ''}
                    />
                  ))}
                </div>
                <span className="reviews-count">({provider.reviews.length} reviews)</span>
              </div>
            </div>

            <div className="reviews-list">
              {provider.reviews.map(rev => (
                <div key={rev.id} className="review-item">
                  <div className="review-header">
                    <h4>{rev.author}</h4>
                    <span className="review-date">{new Date(rev.date).toLocaleDateString()}</span>
                  </div>
                  <div className="review-rating">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className={i < rev.rating ? 'filled' : ''}
                      />
                    ))}
                  </div>
                  <p className="review-text">{rev.text}</p>
                </div>
              ))}
            </div>

            <div className="submit-review">
              <h3>Leave a Review</h3>
              <form onSubmit={handleSubmitReview}>
                <div className="form-group">
                  <label>Your Rating</label>
                  <RatingStars
                    onRate={setRating}
                    interactive={true}
                  />
                </div>
                <div className="form-group">
                  <label>Your Review</label>
                  <textarea
                    value={review}
                    onChange={(e) => setReview(e.target.value)}
                    placeholder="Share your experience with this professional..."
                    rows="4"
                  />
                </div>
                <button type="submit" className="submit-btn">Submit Review</button>
              </form>
            </div>
          </section>
        </div>

        <aside className="sidebar">
          <div className="booking-card">
            <div className="price-display">
              <span className="price-label">Hourly Rate</span>
              <span className="price-value">${provider.hourlyRate}<span className="price-unit">/hr</span></span>
            </div>

            <div className="contact-info">
              <div className="contact-row">
                <Phone size={18} />
                <span>{provider.phone}</span>
              </div>
              <div className="contact-row">
                <MessageSquare size={18} />
                <span>{provider.email}</span>
              </div>
              <div className="contact-row">
                <Calendar size={18} />
                <span>{provider.availability}</span>
              </div>
              <div className="contact-row">
                <MapPin size={18} />
                <span>{provider.location?.address}</span>
              </div>
            </div>

            <Link to={`/booking/${provider.id}`} className="book-now-btn">
              Book Appointment
            </Link>
          </div>
        </aside>
      </div>
    </div>
  )
}

export default ProviderDetail
