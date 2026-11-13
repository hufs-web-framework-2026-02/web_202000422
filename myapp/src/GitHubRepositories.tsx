import axios from 'axios'
import { useQuery } from '@tanstack/react-query'

type Repository = {
  id: number
  full_name: string
  html_url: string
}

type RepositorySearchResponse = {
  items: Repository[]
}

function isRepository(value: unknown): value is Repository {
  return (
    value !== null &&
    typeof value === 'object' &&
    'id' in value &&
    typeof value.id === 'number' &&
    'full_name' in value &&
    typeof value.full_name === 'string' &&
    'html_url' in value &&
    typeof value.html_url === 'string'
  )
}

async function getRepositories(): Promise<Repository[]> {
  const response = await axios.get<RepositorySearchResponse>(
    'https://api.github.com/search/repositories',
    { params: { q: 'react', per_page: 10, sort: 'stars' } },
  )
  const items: unknown = response.data?.items

  if (!Array.isArray(items) || !items.every(isRepository)) {
    throw new Error('GitHub API 응답 형식이 올바르지 않습니다.')
  }

  return items
}

function GitHubRepositories() {
  const { isLoading, isError, isSuccess, data, error } = useQuery({
    queryKey: ['repositories'],
    queryFn: getRepositories,
  })

  if (isLoading) {
    return (
      <section className="component-card" aria-labelledby="github-heading">
        <h2 id="github-heading">GitHub 저장소</h2>
        <p role="status">Loading...</p>
      </section>
    )
  }

  if (isError) {
    return (
      <section className="component-card" aria-labelledby="github-heading">
        <h2 id="github-heading">GitHub 저장소</h2>
        <p className="weather-error" role="alert">
          Error... {error.message}
        </p>
      </section>
    )
  }

  return (
    <section className="component-card" aria-labelledby="github-heading">
      <h2 id="github-heading">GitHub 저장소</h2>
      {isSuccess && data && (
        <table className="car-table">
          <caption>React 검색 결과</caption>
          <thead>
            <tr>
              <th scope="col">저장소</th>
            </tr>
          </thead>
          <tbody>
            {data.map((repository) => (
              <tr key={repository.id}>
                <td>
                  <a href={repository.html_url} rel="noreferrer" target="_blank">
                    {repository.full_name}
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  )
}

export default GitHubRepositories
