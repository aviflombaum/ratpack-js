import { registerComponent } from '../registry.js'

class Hero {
  constructor(element) {
    this.element = element
    this.init()
  }

  init() {
    this.setupAnimations()
  }

  setupAnimations() {
    // Intersection Observer for scroll animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
          }
        })
      },
      { threshold: 0.1 }
    )

    observer.observe(this.element)
  }
}

// Register component for auto-initialization
registerComponent('hero', Hero, '[data-component="hero"]')

export default Hero
