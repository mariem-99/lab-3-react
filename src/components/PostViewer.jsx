import { useState, useEffect } from 'react'

export default function PostViewer() {
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchPost = async () => {
      try {
        setLoading(true)
        const res = await fetch('https://jsonplaceholder.typicode.com/posts/1')
        if (!res.ok) throw new Error('Failed to fetch')
        const data = await res.json()
        setPost(data)
      } catch (e) {
        setError(e.message)
      } finally {
        setLoading(false)
      }
    }
    fetchPost()
  }, [])

  if (loading) return <p>Loading...</p>
  if (error) return <p style={{ color: 'red' }}>Error: {error}</p>

  return (
    <div className="post-card">
      <h2>{post.title}</h2>
      <p>{post.body}</p>
    </div>
  )
}