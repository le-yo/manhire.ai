"use client"

import { useEffect } from "react"

export function HydrationFix() {
  useEffect(() => {
    // Remove browser extension attributes that cause hydration mismatches
    const extensionAttributes = [
      'cz-shortcut-listen',
      'data-lt-installed',
      'data-new-gr-c-s-check-loaded',
      'data-gr-ext-installed'
    ]
    
    // Remove attributes immediately
    extensionAttributes.forEach(attr => {
      if (document.body.hasAttribute(attr)) {
        document.body.removeAttribute(attr)
      }
    })
    
    // Use MutationObserver to remove attributes if they get re-added
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (
          mutation.type === 'attributes' &&
          mutation.attributeName &&
          extensionAttributes.includes(mutation.attributeName)
        ) {
          document.body.removeAttribute(mutation.attributeName)
        }
      })
    })
    
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: extensionAttributes
    })
    
    // Cleanup
    return () => {
      observer.disconnect()
    }
  }, [])

  return null
}
