import { useEffect, useState } from 'react'
import axios from 'axios'

const DataFetcher = ({ userId = 1 }) => {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let isActive = true
    const controller = new AbortController()

    const fetchData = async () => {
      setLoading(true)
      setError(null)

      try {
        const [userResponse, postsResponse] = await Promise.all([
          axios.get(`https://jsonplaceholder.typicode.com/users/${userId}`, {
            signal: controller.signal,
          }),
          axios.get('https://jsonplaceholder.typicode.com/posts', {
            params: { userId },
            signal: controller.signal,
          }),
        ])

        if (!isActive) return

        setData({
          user: userResponse.data,
          posts: postsResponse.data,
        })
      } catch (err) {
        if (!isActive) return

        if (err.name === 'CanceledError') {
          return
        }

        setError('Не вдалося завантажити дані. Спробуйте ще раз.')
      } finally {
        if (isActive) {
          setLoading(false)
        }
      }
    }

    fetchData()

    return () => {
      isActive = false
      controller.abort()
    }
  }, [userId])

  if (loading) {
    return <p>Завантаження даних...</p>
  }

  if (error) {
    return <p>{error}</p>
  }

  if (!data) {
    return <p>Дані не знайдені.</p>
  }

  const { user, posts } = data

  return (
    <section>
      <h2>Користувач</h2>
      <div>
        <p>
          <strong>Ім'я:</strong> {user?.name}
        </p>
        <p>
          <strong>Email:</strong> {user?.email}
        </p>
        <p>
          <strong>Місто:</strong> {user?.address?.city}
        </p>
      </div>

      <h3>Пости користувача</h3>
      {posts?.length ? (
        <ul>
          {posts.map((post) => (
            <li key={post.id}>
              <strong>{post.title}</strong>
              <p>{post.body}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p>Пости відсутні.</p>
      )}
    </section>
  )
}

export default DataFetcher
