import { useState } from 'react'

const numbers = [...Array.from({ length: 100 }, (_, index) => index + 1), 202000422]
const pageSize = 20

function MyList() {
  const [visibleCount, setVisibleCount] = useState(pageSize)
  const hasMore = visibleCount < numbers.length

  return (
    <section className="component-card" aria-labelledby="list-heading">
      <h2 id="list-heading">숫자 목록</h2>
      <p>
        {numbers.length.toLocaleString()}개 항목 중{' '}
        {visibleCount.toLocaleString()}개 표시
      </p>
      <ol className="number-list">
        {numbers.slice(0, visibleCount).map((number) => (
          <li key={number}>목록 항목 {number}</li>
        ))}
      </ol>
      {hasMore && (
        <button
          className="secondary-button"
          onClick={() =>
            setVisibleCount((count) => Math.min(count + pageSize, numbers.length))
          }
          type="button"
        >
          목록 더 보기
        </button>
      )}
    </section>
  )
}

export default MyList
