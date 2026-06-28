import React, { useState } from 'react'
import './App.css'

function App() {
  const [order, setOrder] = useState({
    name: '',
    email: '',
    style: 'line',
    photo: null
  })

  const [submitted, setSubmitted] = useState(false)
  const [loadedImages, setLoadedImages] = useState({})

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setOrder(prev => ({ ...prev, [name]: value }))
  }

  const handleFileChange = (e) => {
    setOrder(prev => ({ ...prev, photo: e.target.files[0] }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const samples = [
    { name: 'Golden Retriever', style: 'Single Line Art', path: '/portraits/golden_retriever_line.png' },
    { name: 'Husky', style: 'Single Line Art', path: '/portraits/husky_line.png' },
    { name: 'Frenchie', style: 'Vector Portrait', path: '/portraits/frenchie_vector.png' },
    { name: 'Retriever', style: 'Vector Portrait', path: '/portraits/retriever_vector.png' }
  ]

  const handleImageLoad = (path) => {
    setLoadedImages(prev => ({ ...prev, [path]: true }))
  }

  return (
    <div className="app-container">
      <header className="header">
        <div className="logo">
          <img src="/portraits/logo_color.png" alt="Paw Print Studios" className="logo-img" /><span>Paw Print Studios</span>
        </div>
        <nav>
          <a href="#gallery">Gallery</a>
          <a href="#order" className="btn">Order Now</a>
        </nav>
      </header>

      <main>
        <section className={`hero ${!loadedImages['hero'] ? 'skeleton' : ''}`}>
          <img 
            src="/assets/hero.png" 
            alt="" 
            className="hero-bg" 
            onLoad={() => handleImageLoad('hero')}
            style={{ opacity: loadedImages['hero'] ? 1 : 0, transition: 'opacity 0.5s ease' }}
          />
          <div className="hero-overlay"></div>
          <div className="hero-content">
            <h1>Preserving Your Pet's Personality</h1>
            <p>Professional, emotionally expressive dog portraits delivered as premium, gift-ready art.</p>
            <a href="#order" className="btn">Get Your Portrait</a>
          </div>
        </section>

        <section id="gallery" className="gallery-section">
          <h2>Our Work</h2>
          <div className="gallery">
            {samples.map((sample, i) => (
              <div key={i} className="gallery-item">
                <div className={`img-container ${!loadedImages[sample.path] ? 'skeleton' : ''}`}>
                  <img 
                    src={sample.path} 
                    alt={sample.name} 
                    onLoad={() => handleImageLoad(sample.path)}
                    style={{ opacity: loadedImages[sample.path] ? 1 : 0, transition: 'opacity 0.3s ease' }}
                  />
                </div>
                <p><strong>{sample.name}</strong><br/>{sample.style}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="order" className="order-section">
          <div className="card">
            <h2>Start Your Order</h2>
            {!submitted ? (
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Your Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    value={order.name} 
                    onChange={handleInputChange} 
                    required 
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    value={order.email} 
                    onChange={handleInputChange} 
                    required 
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="style">Choose Your Style</label>
                  <select 
                    id="style" 
                    name="style" 
                    value={order.style} 
                    onChange={handleInputChange}
                  >
                    <option value="line">Single Line Art Portrait ($50)</option>
                    <option value="cartoon">Vector Portrait ($100)</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="photo">Upload Dog Photo</label>
                  <input 
                    type="file" 
                    id="photo" 
                    accept="image/*" 
                    onChange={handleFileChange} 
                    required 
                  />
                </div>
                
                <div className="price-tag">
                  Total: {order.style === 'line' ? '$50' : '$100'}
                </div>

                <div className="payment-mock">
                  <p><small>Secure Checkout (Mock Payment Mode)</small></p>
                  <button type="submit" className="btn">Complete Purchase</button>
                </div>
              </form>
            ) : (
              <div className="success-message">
                <h3>Thank you, {order.name}!</h3>
                <p>We've received your order and dog photo. We'll send your portrait to <strong>{order.email}</strong> soon.</p>
                <button onClick={() => setSubmitted(false)} className="btn">Order Another</button>
              </div>
            )}
          </div>
        </section>
      </main>

      <footer className="footer">
        <img src="/portraits/logo_mono.png" alt="Paw Print Studios" className="footer-logo" />
        <p>&copy; 2026 Paw Print Studios. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
