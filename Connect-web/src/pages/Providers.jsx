import { useState, useEffect } from 'react'
import ProviderCard from '../components/ProviderCard'
import SearchFilter from '../components/SearchFilter'
import GoogleMap from '../components/GoogleMap'
import { fetchProviders } from '../api'
import { mockProviders } from '../data/providers'
import '../styles/Providers.css'

function Providers() {
  const [providers, setProviders] = useState([])
  const [filteredProviders, setFilteredProviders] = useState([])
  const [loading, setLoading] = useState(true)
  const [apiError, setApiError] = useState('')

  useEffect(() => {
    fetchProviders()
      .then((data) => {
        setProviders(data)
        setFilteredProviders(data)
        setLoading(false)
      })
      .catch(() => {
        setApiError('Cannot reach backend API. Displaying sample providers locally.')
        setProviders(mockProviders)
        setFilteredProviders(mockProviders)
        setLoading(false)
      })
  }, [])

  const handleSearch = (searchTerm) => {
    const filtered = providers.filter(provider =>
      provider.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      provider.profession.toLowerCase().includes(searchTerm.toLowerCase())
    )
    setFilteredProviders(filtered)
  }

  const handleFilter = (filters) => {
    let filtered = [...providers]

    if (filters.category !== 'all') {
      filtered = filtered.filter(p =>
        p.profession.toLowerCase().includes(filters.category.toLowerCase())
      )
    }

    filtered = filtered.filter(p => p.distance <= filters.maxDistance)
    filtered = filtered.filter(p => p.rating >= parseFloat(filters.minRating))

    setFilteredProviders(filtered)
  }

  const mapLocations = filteredProviders
    .filter(provider => provider.location)
    .map(provider => ({
      position: provider.location,
      title: provider.name,
      info: `<div style="font-size:14px; line-height:1.4;"><strong>${provider.name}</strong><br/>${provider.profession}<br/>${provider.location.address || ''}</div>`
    }))

  if (loading) {
    return <div className="providers-loading">Loading professionals...</div>
  }

  return (
    <div className="providers-page">
      <div className="providers-header">
        <h1>Find Professional Services</h1>
        <p>Browse our verified network of service professionals</p>
      </div>

      {apiError && <div className="api-warning">{apiError}</div>}

      <SearchFilter onSearch={handleSearch} onFilter={handleFilter} />

      <div className="providers-map-panel">
        <h2>Professional Locations Near You</h2>
        <GoogleMap
          locations={mapLocations}
          center={filteredProviders[0]?.location || { lat: 37.78, lng: -122.41 }}
          zoom={12}
        />
      </div>

      <div className="providers-grid">
        {filteredProviders.length > 0 ? (
          filteredProviders.map(provider => (
            <ProviderCard key={provider.id} provider={provider} />
          ))
        ) : (
          <div className="no-results">
            <p>No professionals found matching your criteria.</p>
            <p>Try adjusting your filters or search terms.</p>
          </div>
        )}
      </div>

      <div className="results-count">
        Showing {filteredProviders.length} professional{filteredProviders.length !== 1 ? 's' : ''}
      </div>
    </div>
  )
}

export default Providers
