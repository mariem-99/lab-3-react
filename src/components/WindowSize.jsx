import { useState, useEffect } from 'react'

export default function WindowSize() {
  const [width, setWidth] = useState(window.innerWidth)
  const [height, setHeight] = useState(window.innerHeight)

  useEffect(() => {
    const handleResize = () => {
      setWidth(window.innerWidth)
      setHeight(window.innerHeight)
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <div className="size-display">
      <div className="size-box">
        <span>{width}px</span>
        <small>Width</small>
      </div>
      <div className="size-box">
        <span>{height}px</span>
        <small>Height</small>
      </div>
    </div>
  )
}