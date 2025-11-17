// Import registry for component auto-initialization
import './scripts/registry.js'

// Import all component scripts
import './scripts/components/hero.js'

// Import utilities
import { lazyLoadImages } from './scripts/utils/lazy-load.js'

// Global initialization
document.addEventListener('DOMContentLoaded', () => {
  // Initialize lazy loading
  lazyLoadImages()

  console.log('Site initialized')
})

// Global error handling
window.addEventListener('error', (event) => {
  console.error('Global error:', event.error)
})
