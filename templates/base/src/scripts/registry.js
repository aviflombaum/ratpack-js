// Component registry for auto-initialization
const components = new Map()

export function registerComponent(name, ComponentClass, selector) {
  components.set(name, { ComponentClass, selector })
}

export function initializeComponents() {
  components.forEach(({ ComponentClass, selector }, name) => {
    const elements = document.querySelectorAll(selector)
    elements.forEach(el => {
      if (!el.dataset.initialized) {
        try {
          new ComponentClass(el)
          el.dataset.initialized = name
        } catch (error) {
          console.error(`Error initializing component ${name}:`, error)
        }
      }
    })
  })
}

// Auto-init on DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeComponents)
} else {
  initializeComponents()
}
