import axios from 'axios'
import { useEffect, useState } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import './App.css'
import GitHubRepositories from './GitHubRepositories.tsx'
import MyComponent from './MyComponent.jsx'
import MyForm from './MyForm.jsx'
import MyList from './MyList.jsx'
import MyTable from './MyTable.jsx'
import YonginWeather from './YonginWeather.jsx'

const queryClient = new QueryClient()

function App() {
  const [city] = useState('yongin')
  const [weather, setWeather] = useState({
    temp: null,
    desc: '',
    icon: '',
    error: '',
  })

  useEffect(() => {
    const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY

    if (!apiKey) {
      setWeather({
        temp: null,
        desc: '',
        icon: '',
        error: '날씨 API 키가 설정되지 않았습니다. myapp/.env.local에 VITE_OPENWEATHER_API_KEY를 설정해 주세요.',
      })
      return
    }

    const controller = new AbortController()
    const url = new URL('https://api.openweathermap.org/data/2.5/weather')
    url.search = new URLSearchParams({
      q: `${city},KR`,
      appid: apiKey,
      units: 'metric',
    }).toString()

    async function loadWeather() {
      try {
        const response = await axios.get(url.toString(), { signal: controller.signal })
        const result = response.data

        const currentWeather = result.weather?.[0]
        const temperature = result.main?.temp

        if (
          typeof temperature !== 'number' ||
          typeof currentWeather?.main !== 'string' ||
          typeof currentWeather?.icon !== 'string'
        ) {
          throw new Error('날씨 API 응답 형식이 올바르지 않습니다.')
        }

        setWeather({
          temp: temperature,
          desc: currentWeather.main,
          icon: currentWeather.icon,
          error: '',
        })
      } catch (error) {
        if (controller.signal.aborted) return

        const apiMessage = axios.isAxiosError(error) ? error.response?.data?.message : null
        setWeather({
          temp: null,
          desc: '',
          icon: '',
          error:
            typeof apiMessage === 'string'
              ? apiMessage
              : error instanceof Error
                ? error.message
                : '날씨 정보를 불러오지 못했습니다.',
        })
      }
    }

    loadWeather()
    return () => controller.abort()
  }, [city])

  return (
    <QueryClientProvider client={queryClient}>
      <main className="app-shell">
        <header className="page-header">
          <p className="eyebrow">REACT BASICS</p>
          <h1>React 컴포넌트 실습</h1>
          <p className="page-description">
            입력 폼, 클릭 이벤트, 목록 렌더링, 표를 한 페이지에서 확인해 보세요.
          </p>
        </header>

        <div className="component-grid">
          <YonginWeather city={city} weather={weather} />
          <MyForm />
          <MyComponent />
          <GitHubRepositories />
          <MyList />
          <MyTable />
        </div>
      </main>
    </QueryClientProvider>
  )
}

export default App
