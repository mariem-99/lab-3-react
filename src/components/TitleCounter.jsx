import { useState, useEffect } from 'react'

export default function TitleCounter() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    document.title = `Count: ${count}`
  }, [count])

  return (
    <div className="counter-box">
      <span className="count-display">{count}</span>
      <button className="btn" onClick={() => setCount(count + 1)}>+</button>
      <button className="btn" onClick={() => setCount(0)}>Reset</button>
    </div>
  )
}