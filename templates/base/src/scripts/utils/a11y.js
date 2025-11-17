// Announce to screen readers
export function announce(message, priority = 'polite') {
  const announcer = document.getElementById('a11y-announcer')
  if (announcer) {
    announcer.textContent = message
    announcer.setAttribute('aria-live', priority)
  }
}

// Focus trap for modals
export function createFocusTrap(element) {
  const focusableSelectors = [
    'a[href]',
    'button:not([disabled])',
    'textarea:not([disabled])',
    'input:not([disabled])',
    'select:not([disabled])',
    '[tabindex]:not([tabindex="-1"])',
  ].join(', ')

  const focusableElements = element.querySelectorAll(focusableSelectors)
  const firstFocusable = focusableElements[0]
  const lastFocusable = focusableElements[focusableElements.length - 1]

  function handleTabKey(e) {
    if (e.key !== 'Tab') return

    if (e.shiftKey && document.activeElement === firstFocusable) {
      e.preventDefault()
      lastFocusable.focus()
    } else if (!e.shiftKey && document.activeElement === lastFocusable) {
      e.preventDefault()
      firstFocusable.focus()
    }
  }

  element.addEventListener('keydown', handleTabKey)

  return {
    activate: () => firstFocusable?.focus(),
    deactivate: () => element.removeEventListener('keydown', handleTabKey),
  }
}
