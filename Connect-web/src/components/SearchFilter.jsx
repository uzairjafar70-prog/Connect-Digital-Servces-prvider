import { Search, MapPin, Filter } from 'lucide-react'
import { useState } from 'react'
import '../styles/SearchFilter.css'

function SearchFilter({ onSearch, onFilter }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [maxDistance, setMaxDistance] = useState(50)
  const [minRating, setMinRating] = useState(0)
  const [showAdvanced, setShowAdvanced] = useState(false)

  const categories = [
    'all',
    'Plumber',
    'Electrician',
    'Mechanic',
    'Carpenter',
    'Painter',
    'HVAC',
    'Locksmith'
  ]

  const handleSearch = (e) => {
    e.preventDefault()
    onSearch(searchTerm)
  }

  const handleFilter = () => {
    onFilter({
      category: selectedCategory,
      maxDistance,
      minRating
    })
  }

  return (
    <div className="search-filter">
      <form onSubmit={handleSearch} className="search-form">
        <div className="search-input-group">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search by name or service..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button type="submit">Search</button>
        </div>
      </form>

      <button
        className="advanced-filter-btn"
        onClick={() => setShowAdvanced(!showAdvanced)}
      >
        <Filter size={18} />
        Advanced Filters
      </button>

      {showAdvanced && (
        <div className="advanced-filters">
          <div className="filter-group">
            <label>Service Category</label>
            <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
              {categories.map(cat => (
                <option key={cat} value={cat}>
                  {cat === 'all' ? 'All Services' : cat}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>Distance (km)</label>
            <div className="range-input">
              <input
                type="range"
                min="0"
                max="100"
                value={maxDistance}
                onChange={(e) => setMaxDistance(e.target.value)}
              />
              <span>{maxDistance} km</span>
            </div>
          </div>

          <div className="filter-group">
            <label>Minimum Rating</label>
            <select value={minRating} onChange={(e) => setMinRating(e.target.value)}>
              <option value="0">Any Rating</option>
              <option value="3">3.0+</option>
              <option value="3.5">3.5+</option>
              <option value="4">4.0+</option>
              <option value="4.5">4.5+</option>
            </select>
          </div>

          <button className="apply-filter-btn" onClick={handleFilter}>
            Apply Filters
          </button>
        </div>
      )}
    </div>
  )
}

export default SearchFilter
