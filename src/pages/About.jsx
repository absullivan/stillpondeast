import Navigation from '../components/Navigation'
import './About.css'

function About() {
  return (
    <div className="about">
      <Navigation />
      <div className="page-hero">
        <div className="hero-overlay">
          <h1>About</h1>
          <div className="title-divider"></div>
        </div>
      </div>
      <div className="about-content">
        <div className="content-section">
          <div className="artist-image">
            <img
              src="https://images.pexels.com/photos/1707728/pexels-photo-1707728.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Artist workspace"
            />
          </div>
          <div className="artist-bio">
            <h2>The Artist</h2>
            <p>
              Still Pond East is a contemporary artist exploring the intersection of natural
              forms and abstract expression through mixed media. Drawing inspiration from
              coastal landscapes and organic textures, the work investigates the dialogue
              between chaos and control, permanence and impermanence.
            </p>
            <p>
              Working primarily with acrylics, found materials, and natural pigments, each
              piece evolves through layering, mark-making, and intuitive composition. The
              creative process embraces accident and intention in equal measure, allowing
              the materials themselves to guide the narrative.
            </p>
            <p>
              Based in New England, the studio practice is informed by daily observations
              of tidal patterns, weathered surfaces, and the quiet transformation of
              overlooked spaces. Recent exhibitions include solo and group shows throughout
              the Northeast region.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
