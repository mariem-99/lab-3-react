import { useState, useEffect } from 'react'

// BUG 1: Missing dependency
function BugOne() {
  const [userId, setUserId] = useState(1)
  const [user, setUser] = useState(null)

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
      .then(res => res.json())
      .then(data => setUser(data))
  }, []) // <-- BUG: userId missing, won't refetch when userId changes

  return (
    <div>
      <p>User: {user?.name}</p>
      <button onClick={() => setUserId(2)}>Load User 2</button>
    </div>
  )
}

// BUG 2: Infinite loop
function BugTwo() {
  const [data, setData] = useState([])

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts?_limit=3')
      .then(res => res.json())
      .then(result => setData(result))
  }, [data]) // <-- BUG: data changes,effect runs,data changes,infinite loop

  return <p>Posts loaded: {data.length}</p>
}

// BUG 3: State update in effect with no deps  runs every render
function BugThree() {
  const [count, setCount] = useState(0)
  const [doubled, setDoubled] = useState(0)

  useEffect(() => {
    setDoubled(count * 2) // this is fine, but no dep array means it runs on EVERY render
  }) // <-- BUG: missing dependency array

  return (
    <div>
      <p>Count: {count} / Doubled: {doubled}</p>
      <button onClick={() => setCount(c => c + 1)}>+</button>
    </div>
  )
}

export default function BrokenEffect() {
  return (
    <div>
      <BugOne />
      <BugTwo />
      <BugThree />
    </div>
  )
}