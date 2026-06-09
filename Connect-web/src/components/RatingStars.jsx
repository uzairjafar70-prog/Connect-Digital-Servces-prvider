import { Star } from 'lucide-react'
import { useState } from 'react'
import '../styles/RatingStars.css'

function RatingStars({ onRate, interactive = false }) {
  const [hoveredRating, setHoveredRating] = useState(0)
  const [selectedRating, setSelectedRating] = useState(0)

  const handleRate = (rating) => {
    setSelectedRating(rating)
    if (onRate) onRate(rating)
  }

  return (
    <div className="rating-stars">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          className={`star-btn ${interactive ? 'interactive' : ''}`}
          onMouseEnter={() => interactive && setHoveredRating(star)}
          onMouseLeave={() => interactive && setHoveredRating(0)}
          onClick={() => interactive && handleRate(star)}
          disabled={!interactive}
        >
          <Star
            size={24}
            className={
              (interactive && hoveredRating >= star) ||
              (!interactive && selectedRating >= star)
                ? 'filled'
                : ''
            }
          />
        </button>
      ))}
    </div>
  )
}

export default RatingStars
