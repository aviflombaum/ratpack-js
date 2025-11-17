// Lazy load images
export function lazyLoadImages() {
  const imageObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target
          const src = img.dataset.src
          const srcset = img.dataset.srcset

          if (src) img.src = src
          if (srcset) img.srcset = srcset

          img.classList.add('loaded')
          observer.unobserve(img)
        }
      })
    },
    { rootMargin: '50px' }
  )

  document.querySelectorAll('img[data-src]').forEach(img => {
    imageObserver.observe(img)
  })
}

// Lazy load components
export function lazyLoadComponents() {
  const componentObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const component = entry.target
          const modulePath = component.dataset.lazyModule

          import(modulePath).then(module => {
            module.default(component)
            observer.unobserve(component)
          })
        }
      })
    },
    { rootMargin: '100px' }
  )

  document.querySelectorAll('[data-lazy-module]').forEach(el => {
    componentObserver.observe(el)
  })
}
