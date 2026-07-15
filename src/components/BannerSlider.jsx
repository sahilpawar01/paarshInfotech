import { useState, useEffect } from 'react'
import { bannerSlides } from '../data/mockData'
import './BannerSlider.css'

export default function BannerSlider() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % bannerSlides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="banner-slider">
      {bannerSlides.map((slide, i) => (
        <div
          key={slide.id}
          className={`slide ${i === current ? 'active' : ''}`}
          style={{ backgroundImage: `url(${slide.image})` }}
        >
          <div className="slide-overlay">
            <h2>{slide.title}</h2>
            <p>{slide.subtitle}</p>
          </div>
        </div>
      ))}

      <div className="slide-dots">
        {bannerSlides.map((slide, i) => (
          <button
            key={slide.id}
            type="button"
            className={`dot ${i === current ? 'active' : ''}`}
            onClick={() => setCurrent(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      <button
        type="button"
        className="slide-arrow prev"
        onClick={() => setCurrent((prev) => (prev - 1 + bannerSlides.length) % bannerSlides.length)}
        aria-label="Previous slide"
      >
        &#8249;
      </button>
      <button
        type="button"
        className="slide-arrow next"
        onClick={() => setCurrent((prev) => (prev + 1) % bannerSlides.length)}
        aria-label="Next slide"
      >
        &#8250;
      </button>
    </div>
  )
}
