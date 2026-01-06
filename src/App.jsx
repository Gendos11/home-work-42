import { useState } from 'react'
import DataFetcher from './components/DataFetcher'
import './App.css'

function App() {
  const [userId, setUserId] = useState(1)

  const handlePrevUser = () => {
    setUserId((current) => Math.max(1, current - 1))
  }

  const handleNextUser = () => {
    setUserId((current) => current + 1)
  }

  return (
    <main>
      <h1>Data Fetcher</h1>
      <div className="user-controls">
        <span className="user-controls__label">ID користувача:</span>
        <div className="user-controls__buttons">
          <button type="button" onClick={handlePrevUser}>
            Назад
          </button>
          <span className="user-controls__value">{userId}</span>
          <button type="button" onClick={handleNextUser}>
            Вперед
          </button>
        </div>
        <div className="user-controls__quick">
          {[1, 2, 3, 4, 5].map((id) => (
            <button
              key={id}
              type="button"
              className={id === userId ? 'is-active' : undefined}
              onClick={() => setUserId(id)}
            >
              {id}
            </button>
          ))}
        </div>
      </div>
      <DataFetcher userId={userId} />
    </main>
  )
}

export default App
