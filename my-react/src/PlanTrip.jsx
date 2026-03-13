import { useState } from 'react'
import { Link } from 'react-router-dom'
import './PlanTrip.css'
import { searchPlaces } from './services/api'

const travelCategories = [
  { id: 'temple', label: 'Temple', icon: '🛕', color: '#f59e0b' },
  { id: 'beach', label: 'Beach', icon: '🏖️', color: '#0ea5e9' },
  { id: 'park', label: 'Park', icon: '🌳', color: '#22c55e' },
  { id: 'hotel', label: 'Hotel', icon: '🏨', color: '#a855f7' },
  { id: 'mall', label: 'Mall', icon: '🛍️', color: '#ec4899' },
  { id: 'nature', label: 'Nature', icon: '🏞️', color: '#14b8a6' },
  { id: 'more', label: 'More', icon: '✨', color: '#64748b' },
]

const customerExpectations = {
  temple: {
    title: 'Temple visits – customer expectations',
    items: [
      'Opening hours, dress code, and entry rules',
      'Best time to visit and crowd levels',
      'Nearby accommodation and transport',
      'Local customs and etiquette',
      'Photography and donation guidelines',
    ],
  },
  beach: {
    title: 'Beach trips – customer expectations',
    items: [
      'Safety (lifeguards, currents, weather)',
      'Facilities: restrooms, showers, food',
      'Water sports and activities available',
      'Family-friendly vs quiet stretches',
      'Parking and accessibility',
    ],
  },
  park: {
    title: 'Parks & gardens – customer expectations',
    items: [
      'Walking trails and map',
      'Picnic areas and seating',
      'Entry fee and timings',
      'Wheelchair and stroller access',
      'Seasonal highlights (flowers, events)',
    ],
  },
  hotel: {
    title: 'Hotels & accommodation – customer expectations',
    items: [
      'Room types, amenities, and pricing',
      'Check-in/check-out times and policies',
      'Restaurant, room service, and dining options',
      'Location, parking, and accessibility',
      'Reviews, ratings, and booking options',
    ],
  },
  lounge: {
    title: 'Lounges & cafes – customer expectations',
    items: [
      'Ambience and seating options',
      'Wi‑Fi and power outlets',
      'Menu variety and dietary options',
      'Quiet vs social atmosphere',
      'Reservations and group bookings',
    ],
  },
  mall: {
    title: 'Malls & shopping – customer expectations',
    items: [
      'Store directory and brands',
      'Parking and valet',
      'Food court and restaurants',
      'Entertainment (cinema, play area)',
      'Accessibility and facilities',
    ],
  },
  nature: {
    title: 'Nature & outdoors – customer expectations',
    items: [
      'Trail difficulty and duration',
      'Weather and what to carry',
      'Guided tours and permits',
      'Wildlife and safety tips',
      'Camping or stay options nearby',
    ],
  },
  more: {
    title: 'More options – customer expectations',
    items: [
      'Museums and heritage sites',
      'Adventure sports and activities',
      'Nightlife and events',
      'Local festivals and culture',
      'Custom itineraries on request',
    ],
  },
}

function PlanTrip() {
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [selectedPlace, setSelectedPlace] = useState(null)
  const [showMap, setShowMap] = useState(false)

  const handleCategoryClick = (categoryId) => {
    setSelectedCategory(categoryId)
    setSearchQuery('')
    setSearchResults([])
    setError(null)
    setShowMap(false)
    setSelectedPlace(null)
  }

  const handleSearch = async (e) => {
    e.preventDefault()
    const query = searchQuery.trim()
    
    if (!query || !selectedCategory) {
      setError('Please enter a place name to search')
      return
    }

    setLoading(true)
    setError(null)
    setSearchResults([])

    try {
      // Call API to search places
      const response = await searchPlaces(query, selectedCategory)
      
      // Handle API response
      if (response.success && response.data && response.data.length > 0) {
        setSearchResults(response.data)
      } else {
        setError(`No ${travelCategories.find(c => c.id === selectedCategory)?.label.toLowerCase()}s found for "${query}". Try searching for another location.`)
      }
    } catch (err) {
      console.error('Search error:', err)
      setError('Failed to fetch results. Please check your connection and try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleViewOnMap = (place) => {
    setSelectedPlace(place)
    setShowMap(true)
    // Scroll to map section
    setTimeout(() => {
      document.getElementById('map-section')?.scrollIntoView({ behavior: 'smooth' })
    }, 100)
  }

  const getGoogleMapsUrl = (place) => {
    const query = encodeURIComponent(`${place.name}, ${place.address || place.location || ''}`)
    return `https://www.google.com/maps/search/?api=1&query=${query}`
  }

  const getEmbedMapUrl = (place) => {
    const query = encodeURIComponent(`${place.name}, ${place.address || place.location || ''}`)
    return `https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q=${query}`
  }

  const renderPlaceInfo = (place) => {
    return (
      <div className="place-card">
        <h4 className="place-name">{place.name}</h4>
        <p className="place-description">{place.description}</p>
        
        {place.address && (
          <p className="place-info"><strong>Address:</strong> {place.address}</p>
        )}
        
        {place.location && (
          <p className="place-info"><strong>Location:</strong> {place.location}</p>
        )}
        
        {place.city && (
          <p className="place-info"><strong>City:</strong> {place.city}</p>
        )}
        
        {place.state && (
          <p className="place-info"><strong>State:</strong> {place.state}</p>
        )}
        
        {place.timings && (
          <p className="place-info"><strong>Timings:</strong> {place.timings}</p>
        )}
        
        {place.openingHours && (
          <p className="place-info"><strong>Opening Hours:</strong> {place.openingHours}</p>
        )}
        
        {place.entryFee && (
          <p className="place-info"><strong>Entry Fee:</strong> {place.entryFee}</p>
        )}
        
        {place.rating && (
          <p className="place-info"><strong>Rating:</strong> {place.rating}★</p>
        )}
        
        {place.facilities && (
          <p className="place-info"><strong>Facilities:</strong> {place.facilities}</p>
        )}
        
        {place.features && (
          <p className="place-info"><strong>Features:</strong> {place.features}</p>
        )}
        
        {place.activities && (
          <p className="place-info"><strong>Activities:</strong> {place.activities}</p>
        )}
        
        {place.bestTime && (
          <p className="place-info"><strong>Best Time to Visit:</strong> {place.bestTime}</p>
        )}
        
        {place.contact && (
          <p className="place-info"><strong>Contact:</strong> {place.contact}</p>
        )}
        
        {place.website && (
          <p className="place-info">
            <strong>Website:</strong>{' '}
            <a href={place.website} target="_blank" rel="noopener noreferrer" className="place-link">
              Visit Website
            </a>
          </p>
        )}
        
        {place.distance && (
          <p className="place-info"><strong>Distance:</strong> {place.distance}</p>
        )}
        
        {place.howToReach && (
          <p className="place-info"><strong>How to Reach:</strong> {place.howToReach}</p>
        )}
        
        {place.nearbyAttractions && (
          <p className="place-info"><strong>Nearby Attractions:</strong> {place.nearbyAttractions}</p>
        )}
        
        {place.tips && (
          <p className="place-info"><strong>Tips:</strong> {place.tips}</p>
        )}

        <div className="place-actions">
          <button 
            className="btn-map" 
            onClick={() => handleViewOnMap(place)}
          >
            📍 View on Map
          </button>
          <a 
            href={getGoogleMapsUrl(place)} 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn-directions"
          >
            🧭 Get Directions
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="plan-trip-page page-container">
      <div className="plan-trip-back">
        <Link to="/" className="plan-trip-back-link">
          ← Back to home
        </Link>
      </div>

      <header className="plan-trip-header">
        <div className="pill">
          <span className="pill-dot" />
          Plan your trip
        </div>
        <h1 className="plan-trip-title">Where do you want to go?</h1>
        <p className="plan-trip-subtitle">
          Choose a travel type to see what you can expect and how we can help.
        </p>
      </header>

      <div className="plan-trip-options">
        {travelCategories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            className={`plan-trip-option ${selectedCategory === cat.id ? 'selected' : ''}`}
            onClick={() => handleCategoryClick(cat.id)}
            style={{ '--option-color': cat.color }}
          >
            <span className="plan-trip-option-icon">{cat.icon}</span>
            <span className="plan-trip-option-label">{cat.label}</span>
          </button>
        ))}
      </div>

      {selectedCategory && customerExpectations[selectedCategory] && (
        <section className="plan-trip-expectations" aria-live="polite">
          <h2 className="plan-trip-expectations-title">
            {customerExpectations[selectedCategory].title}
          </h2>
          <ul className="plan-trip-expectations-list">
            {customerExpectations[selectedCategory].items.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
          <p className="plan-trip-expectations-note">
            We tailor information and suggestions to match these expectations for
            your trip.
          </p>
        </section>
      )}

      {selectedCategory && (
        <section className="search-section">
          <h2 className="search-title">
            Search {travelCategories.find(c => c.id === selectedCategory)?.label} Places
          </h2>
          <form onSubmit={handleSearch} className="search-form">
            <input
              type="text"
              placeholder="Enter any place name (e.g., Mangalore, Goa, Delhi, Mumbai, Jaipur...)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
              disabled={loading}
            />
            <button type="submit" className="search-button" disabled={loading}>
              {loading ? 'Searching...' : 'Search'}
            </button>
          </form>
        </section>
      )}

      {loading && (
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Searching for places...</p>
        </div>
      )}

      {error && (
        <div className="error-message">
          <p>{error}</p>
        </div>
      )}

      {!loading && searchResults.length > 0 && (
        <section className="results-section">
          <div className="results-header">
            <h3 className="results-title">
              Found {searchResults.length} {travelCategories.find(c => c.id === selectedCategory)?.label}
              {searchResults.length !== 1 ? 's' : ''} in "{searchQuery}"
            </h3>
          </div>
          <div className="places-grid">
            {searchResults.map((place, idx) => (
              <div key={place.id || idx}>
                {renderPlaceInfo(place)}
              </div>
            ))}
          </div>
        </section>
      )}

      {showMap && selectedPlace && (
        <section className="map-section" id="map-section">
          <div className="map-header">
            <h3 className="map-title">📍 {selectedPlace.name}</h3>
            <button className="map-close" onClick={() => setShowMap(false)}>✕</button>
          </div>
          <div className="map-container">
            <div className="map-placeholder">
              <div className="map-info">
                <h4>Location: {selectedPlace.name}</h4>
                <p>{selectedPlace.address || selectedPlace.location}</p>
                <div className="map-actions-large">
                  <a 
                    href={getGoogleMapsUrl(selectedPlace)} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    Open in Google Maps
                  </a>
                  <a 
                    href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(selectedPlace.name + ', ' + (selectedPlace.address || selectedPlace.location || ''))}`}
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn-secondary"
                  >
                    Get Directions
                  </a>
                </div>
              </div>
              <div className="map-embed-note">
                <p>💡 Click "Open in Google Maps" to view the interactive map and get directions</p>
              </div>
            </div>
          </div>
        </section>
      )}

      <div className="plan-trip-cta">
        <Link to="/" className="btn-primary">
          Explore destinations
          <span>➜</span>
        </Link>
      </div>
    </div>
  )
}

export default PlanTrip
