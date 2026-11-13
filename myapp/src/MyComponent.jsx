import { useState } from 'react'

function MyComponent() {
  const [isPressed, setIsPressed] = useState(false)

  return (
    <section className="component-card" aria-labelledby="component-heading">
      <h2 id="component-heading">클릭 이벤트</h2>
      <p>버튼을 눌러 컴포넌트 상태를 변경해 보세요.</p>
      <button
        aria-pressed={isPressed}
        className="primary-button"
        onClick={() => setIsPressed((pressed) => !pressed)}
        type="button"
      >
        {isPressed ? '다시 누르기' : '버튼 누르기'}
      </button>
      {isPressed && (
        <p className="status-message" role="status">
          버튼을 눌렀습니다.
        </p>
      )}
    </section>
  )
}

export default MyComponent
