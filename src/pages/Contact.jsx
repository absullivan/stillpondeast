import { useState } from 'react'
import Navigation from '../components/Navigation'
import './Contact.css'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Thank you for your message! This is a demo form.')
    setFormData({ name: '', email: '', message: '' })
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="contact">
      <Navigation />
      <div className="page-hero">
        <div className="hero-overlay">
          <h1>Contact</h1>
          <div className="title-divider"></div>
        </div>
      </div>
      <div className="contact-content">
        <div className="contact-info">
          <h2>Get in Touch</h2>
          <p>
            For inquiries about available works, commissions, or exhibition opportunities,
            please reach out using the form or contact information below.
          </p>
          <div className="info-details">
            <div className="info-item">
              <h3>Email</h3>
              <p>hello@stillpondeast.com</p>
            </div>
            <div className="info-item">
              <h3>Studio</h3>
              <p>New England</p>
              <p>By Appointment Only</p>
            </div>
            <div className="info-item">
              <h3>Follow</h3>
              <p>Instagram: @stillpondeast</p>
            </div>
          </div>
        </div>
        <div className="contact-form-wrapper">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="6"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>
            <button type="submit" className="submit-button">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Contact
