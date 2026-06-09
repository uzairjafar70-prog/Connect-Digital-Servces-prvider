import { useEffect, useRef, useState } from 'react'
import '../styles/GoogleMap.css'

const scriptId = 'google-maps-script'

function loadGoogleMaps(apiKey) {
  if (!apiKey) {
    return Promise.reject(new Error('Missing Google Maps API key.'))
  }

  if (window.google?.maps) {
    return Promise.resolve(window.google.maps)
  }

  if (window.__googleMapsPromise) {
    return window.__googleMapsPromise
  }

  window.__googleMapsPromise = new Promise((resolve, reject) => {
    const existingScript = document.getElementById(scriptId)
    if (existingScript) {
      existingScript.addEventListener('load', () => resolve(window.google.maps))
      existingScript.addEventListener('error', () => reject(new Error('Google Maps could not be loaded.')))
      return
    }

    const script = document.createElement('script')
    script.id = scriptId
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}`
    script.async = true
    script.defer = true
    script.onload = () => {
      if (window.google?.maps) {
        resolve(window.google.maps)
      } else {
        reject(new Error('Google Maps library did not initialize.'))
      }
    }
    script.onerror = () => reject(new Error('Failed to load Google Maps script.'))
    document.head.appendChild(script)
  })

  return window.__googleMapsPromise
}

export default function GoogleMap({ locations = [], center, zoom = 12 }) {
  const containerRef = useRef(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY

  useEffect(() => {
    if (!containerRef.current) {
      return
    }

    if (!apiKey) {
      setError('Add VITE_GOOGLE_MAPS_API_KEY to .env to enable the map.')
      setLoading(false)
      return
    }

    loadGoogleMaps(apiKey)
      .then((maps) => {
        const map = new maps.Map(containerRef.current, {
          center: center || (locations[0] ? locations[0].position : { lat: 37.78, lng: -122.41 }),
          zoom,
          mapTypeControl: false,
          streetViewControl: false,
          fullscreenControl: false
        })

        const bounds = new maps.LatLngBounds()
        locations.forEach((location) => {
          if (!location.position) return
          const marker = new maps.Marker({
            position: location.position,
            map,
            title: location.title
          })
          bounds.extend(location.position)
          if (location.info) {
            const infoWindow = new maps.InfoWindow({ content: location.info })
            marker.addListener('click', () => infoWindow.open(map, marker))
          }
        })

        if (locations.length > 1) {
          map.fitBounds(bounds, 120)
        }

        setLoading(false)
      })
      .catch((loadError) => {
        setError(loadError.message)
        setLoading(false)
      })
  }, [apiKey, center, zoom, locations])

  return (
    <div className="google-map-wrapper">
      {loading && !error && <div className="map-loading">Loading map…</div>}
      {error && <div className="map-error">{error}</div>}
      <div ref={containerRef} className="google-map-container" />
    </div>
  )
}
