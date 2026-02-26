import { useState } from 'react'
import Navigation from '../components/Navigation'
import './NewWork.css'

function NewWork() {
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [selectedImage, setSelectedImage] = useState(null)

  const artworks = [
    {
      id: 1,
      image: 'https://images.pexels.com/photos/1839919/pexels-photo-1839919.jpeg?auto=compress&cs=tinysrgb&w=1600',
      title: 'Abstract Composition I',
    },
    {
      id: 2,
      image: 'https://images.pexels.com/photos/1269968/pexels-photo-1269968.jpeg?auto=compress&cs=tinysrgb&w=1600',
      title: 'Color Study',
    },
    {
      id: 3,
      image: 'https://images.pexels.com/photos/1646953/pexels-photo-1646953.jpeg?auto=compress&cs=tinysrgb&w=1600',
      title: 'Mixed Media Exploration',
    },
    {
      id: 4,
      image: 'https://images.pexels.com/photos/1568607/pexels-photo-1568607.jpeg?auto=compress&cs=tinysrgb&w=1600',
      title: 'Textured Landscape',
    },
    {
      id: 5,
      image: 'https://images.pexels.com/photos/1649675/pexels-photo-1649675.jpeg?auto=compress&cs=tinysrgb&w=1600',
      title: 'Abstract Forms',
    },
    {
      id: 6,
      image: 'https://images.pexels.com/photos/1907785/pexels-photo-1907785.jpeg?auto=compress&cs=tinysrgb&w=1600',
      title: 'Contemporary Expression',
    },
  ]

  const openLightbox = (artwork) => {
    setSelectedImage(artwork)
    setLightboxOpen(true)
  }

  const closeLightbox = () => {
    setLightboxOpen(false)
    setSelectedImage(null)
  }

  return (
    <div className="new-work">
      <Navigation />
      <div className="page-header">
        <h1>New Work</h1>
      </div>
      <div className="gallery-container">
        <div className="gallery-stack">
          {artworks.map((artwork) => (
            <div
              key={artwork.id}
              className="artwork-item"
              onClick={() => openLightbox(artwork)}
            >
              <img src={artwork.image} alt={artwork.title} />
            </div>
          ))}
        </div>
      </div>

      {lightboxOpen && selectedImage && (
        <div className="lightbox-overlay" onClick={closeLightbox}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" onClick={closeLightbox}>
              &times;
            </button>
            <img src={selectedImage.image} alt={selectedImage.title} />
            <div className="lightbox-title">{selectedImage.title}</div>
          </div>
        </div>
      )}
    </div>
  )
}

export default NewWork
