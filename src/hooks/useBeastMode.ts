import { useState, useEffect } from 'react'

export const useBeastMode = () => {
  const [beastMode, setBeastMode] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300 && !beastMode) {
        setBeastMode(true)
      } else if (window.scrollY < 200 && beastMode) {
        setBeastMode(false)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [beastMode])

  return { beastMode }
}

