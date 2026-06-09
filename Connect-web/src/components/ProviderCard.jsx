import { Star, MapPin, Phone, DollarSign } from 'lucide-react'
import { Link } from 'react-router-dom'
import '../styles/ProviderCard.css'

function ProviderCard({ provider }) {
  const reviewsCount = provider.reviewCount || (Array.isArray(provider.reviews) ? provider.reviews.length : (typeof provider.reviews === 'number' ? provider.reviews : 0))

  return (
    <Link to={`/provider/${provider.id}`} className="provider-card">
      <div className="provider-image">
        <img src={provider.image} alt={provider.name} />
        <span className={`badge ${provider.verified ? 'verified' : ''}`}>
          {provider.verified ? '✓ Verified' : 'Pending'}
        </span>
      </div>

      <div className="provider-info">
        <h3>{provider.name}</h3>
        <p className="profession">{provider.profession}</p>

        <div className="rating">
          <div className="stars">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={16}
                className={i < Math.floor(provider.rating) ? 'filled' : ''}
              />
            ))}
          </div>
          <span className="rating-value">{provider.rating} ({reviewsCount} reviews)</span>
        </div>

        <div className="provider-details">
          <div className="detail-item">
            <MapPin size={16} />
            <span>{provider.distance} km away</span>
          </div>
          <div className="detail-item">
            <DollarSign size={16} />
            <span>${provider.hourlyRate}/hour</span>
          </div>
          <div className="detail-item">
            <Phone size={16} />
            <span>{provider.responseTime} avg response</span>
          </div>
        </div>

        <div className="tags">
          {provider.specialties.map((specialty, index) => (
            <span key={index} className="tag">{specialty}</span>
          ))}
        </div>

      </div>
    </Link>
  )
}

export default ProviderCard
