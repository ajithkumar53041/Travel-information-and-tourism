import './Card.css'

function Card({ title, location, image, category }) {
  return (
    <article className="travel-card">
      <div className="travel-card-image">
        <img src={image} alt={title} loading="lazy" />
        {category && (
          <span className="travel-card-chip">
            <span className="tag-dot" />
            {category}
          </span>
        )}
      </div>

      <div className="travel-card-body">
        <h3>{title}</h3>
        {location && <p className="travel-card-location">{location}</p>}
      </div>
    </article>
  )
}

export default Card

