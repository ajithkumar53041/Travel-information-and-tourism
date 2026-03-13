import { Link } from 'react-router-dom'
import './Home.css'
import Card from './Card.jsx'

const popularDestinations = [
  {
    title: 'Munnar - Kerala',
    location: 'Kerala, India',
    category: 'Hill station',
    image:
      'https://www.keralatourism.org/_next/image/?url=http%3A%2F%2F127.0.0.1%2Fktadmin%2Fimg%2Fpages%2Fmobile%2Fmunnar-1723101236_d37cb4a4260539e5debd.webp&w=3840&q=75',
  },
  {
    title: 'Golden Temple',
    location: 'Amritsar, India',
    category: 'Spiritual',
    image:
      'https://images.pexels.com/photos/169647/pexels-photo-169647.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    title: 'Bandarban Hills',
    location: 'Chittagong, Bangladesh',
    category: 'Adventure',
    image:
      'https://images.pexels.com/photos/672630/pexels-photo-672630.jpeg?auto=compress&cs=tinysrgb&w=800',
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
          <div className="service-card">
            <span className="service-icon">🗺️</span>
            <h3>Destination guides</h3>
            <p>District-wise travel tips, seasons, and must‑see places.</p>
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

