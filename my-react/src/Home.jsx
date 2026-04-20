import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Home.css'
import Card from './Card.jsx'

const destinationGuides = [
  { place: 'Coorg', state: 'Karnataka', season: 'Oct – Mar', highlights: 'Coffee estates, Abbey Falls, Dubare Elephant Camp', tips: 'Carry light woolens, best for couples and families' },
  { place: 'Hampi', state: 'Karnataka', season: 'Nov – Feb', highlights: 'Virupaksha Temple, Vittala Temple, Matanga Hill', tips: 'Hire a local guide, wear comfortable shoes' },
  { place: 'Gokarna', state: 'Karnataka', season: 'Oct – Mar', highlights: 'Om Beach, Kudle Beach, Mahabaleshwar Temple', tips: 'Trek between beaches, carry water and sunscreen' },
  { place: 'Chikmagalur', state: 'Karnataka', season: 'Sep – Feb', highlights: 'Mullayanagiri Peak, Hebbe Falls, Coffee Estates', tips: 'Start treks early morning, book homestays in advance' },
  { place: 'Mysore', state: 'Karnataka', season: 'Oct – Feb', highlights: 'Mysore Palace, Chamundi Hills, Brindavan Gardens', tips: 'Visit during Dasara festival for grand celebrations' },
  { place: 'Udupi', state: 'Karnataka', season: 'Oct – Mar', highlights: 'Krishna Temple, Malpe Beach, St. Mary\'s Island', tips: 'Try authentic Udupi cuisine, take boat to St. Mary\'s Island' },
]

const popularDestinations = [
  {
    title: 'Munnar - Kerala',
    location: 'Kerala, India',
    category: 'Hill station',
    image:
      'https://www.keralatourism.org/_next/image/?url=http%3A%2F%2F127.0.0.1%2Fktadmin%2Fimg%2Fpages%2Fmobile%2Fmunnar-1723101236_d37cb4a4260539e5debd.webp&w=3840&q=75',
  },
  {
    title: 'Sagara Temple',
    location: 'shimoga, karnataka',
    category: ' Temple',
    image:
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0d/af/2e/f2/ikkeri-aghoreshvara-temple.jpg?w=500&h=-1&s=1',
  },
  {
    title: 'Mullayanagiri Hills',
    location: 'Chikmagalur, karnataka',
    category: 'Adventure',
    image:
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/26/25/6e/67/caption.jpg?w=1400&h=-1&s=1',
  },

  
  {
    title: 'Radhanagar Beach',
    location: 'Andaman and Nicobar Islands, India',
    category: 'Sea beach',
    image:
      'https://www.fabhotels.com/blog/wp-content/uploads/2022/01/7-Om-Beach_1936292293-.jpg',
  },
]

const experiences = [
  'https://images.pexels.com/photos/346885/pexels-photo-346885.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/2961107/pexels-photo-2961107.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/21014/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/2088202/pexels-photo-2088202.jpeg?auto=compress&cs=tinysrgb&w=800',
]

function Home() {
  const [showGuides, setShowGuides] = useState(false)

  return (
    <div className="page-container" id="home">
      <section className="hero">
        <div className="hero-media">
          <div className="hero-image-overlay" />
          <div className="hero-floating-pill">
            <span className="pill-dot" />
            50+ wonderful locations in India
          </div>
        </div>

        <div className="hero-content">
          <div className="pill">
            <span className="pill-dot" />
            Traveling Information &amp; Tourism
          </div>
          <h1>
            Explore India
            <br />
            with trusted guides.
          </h1>
          <p>
            Find the complete travel information, city highlights, and local tours
            in one beautifully organized place. Plan your next journey with
            confidence.
          </p>

          <div className="hero-actions">
            <Link to="/plan-trip" className="btn-primary">
              Start planning
              <span>➜</span>
            </Link>
            <a href="#destinations" className="btn-secondary">View popular places</a>
          </div>

          <div className="hero-stats">
            <div>
              <span className="hero-stat-number">120+</span>
              <span className="hero-stat-label">Verified destinations</span>
            </div>
            <div>
              <span className="hero-stat-number">4.8</span>
              <span className="hero-stat-label">Average traveler rating</span>
            </div>
            <div>
              <span className="hero-stat-number">24/7</span>
              <span className="hero-stat-label">Travel support</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="services">
        <header className="section-header">
          <h2 className="section-title">Travel services</h2>
          <p className="section-subtitle">
            Everything you need to explore new cities and hidden places.
          </p>
        </header>

        <div className="services-grid">
          <div className="service-card service-card-clickable" onClick={() => setShowGuides(v => !v)}>
            <span className="service-icon">🗺️</span>
            <h3>Destination guides</h3>
            <p>District-wise travel tips, seasons, and must‑see places.</p>
            <span className="service-card-toggle">{showGuides ? '▲ Hide guides' : '▼ View guides'}</span>
          </div>
          <div className="service-card">
            <span className="service-icon">🏨</span>
            <h3>Stay &amp; hotels</h3>
            <p>Suggested hotels and homestays matched to your budget.</p>
          </div>
          <div className="service-card">
            <span className="service-icon">🚌</span>
            <h3>Transport info</h3>
            <p>Bus, train, and air routes to reach every major spot.</p>
          </div>
          <div className="service-card">
            <span className="service-icon">🧭</span>
            <h3>Local tours</h3>
            <p>Day trips and multi‑day tours with trusted local guides.</p>
          </div>
        </div>

        {showGuides && (
          <div className="guides-grid">
            {destinationGuides.map((guide) => (
              <div key={guide.place} className="guide-card">
                <div className="guide-header">
                  <h3 className="guide-place">{guide.place}</h3>
                  <span className="guide-state">{guide.state}</span>
                </div>
                <p className="guide-row"><span>📅 Best Season:</span> {guide.season}</p>
                <p className="guide-row"><span>⭐ Highlights:</span> {guide.highlights}</p>
                <p className="guide-row"><span>💡 Tips:</span> {guide.tips}</p>
                <Link to="/plan-trip" className="guide-plan-btn">Plan this trip ➜</Link>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="section" id="destinations">
        <header className="section-header">
          <h2 className="section-title">Most visited places</h2>
          <p className="section-subtitle">
            Browse some of the most loved destinations by travelers.
          </p>
        </header>

        <div className="grid grid-4">
          {popularDestinations.map((item) => (
            <Card key={item.title} {...item} />
          ))}
        </div>
      </section>

      <section className="section" id="about">
        <header className="section-header">
          <h2 className="section-title">Memorable experiences</h2>
          <p className="section-subtitle">
            From rivers and forests to historic landmarks, collect stories from
            every corner of india.
          </p>
        </header>

        <div className="experiences-grid">
          {experiences.map((src, index) => (
            <div className="experience-image" key={index}>
              <img src={src} alt="Travel experience" loading="lazy" />
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home

