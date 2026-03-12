import { useState, useEffect } from 'react'

// Simple Toast implementation. State management will be improved in Sprint 4 if needed.
// For now, it accepts a message and type, and auto-dismisses after 3 seconds.

function Toast({ message, type = 'success', onClose }) {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false)
      setTimeout(() => {
        if (onClose) onClose()
      }, 300) // wait for fade out animation
    }, 3000)

    return () => clearTimeout(timer)
  }, [onClose])

  if (!message) return null

  const bgColors = {
    success: 'bg-green-600',
    error: 'bg-[#E50914]', // Netflix red for error
    info: 'bg-gray-800'
  }

  return (
    <div
      className={`fixed bottom-4 left-1/2 transform -translate-x-1/2 z-[200] px-6 py-3 rounded shadow-lg text-white font-medium text-sm transition-all duration-300 ${
        bgColors[type] || bgColors.info
      } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
    >
      {message}
    </div>
  )
}

export default Toast
