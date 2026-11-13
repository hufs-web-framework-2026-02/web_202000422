import { useState } from 'react'

function MyForm() {
  const [user, setUser] = useState({
    firstName: '',
    lastName: '',
    email: '',
  })
  const [greeting, setGreeting] = useState('')

  function handleChange(event) {
    const { name, value } = event.target
    setUser((currentUser) => ({ ...currentUser, [name]: value }))
    setGreeting('')
  }

  function handleSubmit(event) {
    event.preventDefault()
    alert('학번: 202000422')
    setGreeting(`${user.firstName} ${user.lastName}님, 환영합니다!`)
  }

  return (
    <section className="component-card" aria-labelledby="form-heading">
      <h2 id="form-heading">사용자 정보 입력</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="firstName">이름</label>
          <input
            autoComplete="given-name"
            id="firstName"
            name="firstName"
            onChange={handleChange}
            required
            value={user.firstName}
          />
        </div>
        <div className="form-field">
          <label htmlFor="lastName">성</label>
          <input
            autoComplete="family-name"
            id="lastName"
            name="lastName"
            onChange={handleChange}
            required
            value={user.lastName}
          />
        </div>
        <div className="form-field">
          <label htmlFor="email">이메일</label>
          <input
            autoComplete="email"
            id="email"
            name="email"
            onChange={handleChange}
            required
            type="email"
            value={user.email}
          />
        </div>
        <button className="primary-button" type="submit">
          정보 제출
        </button>
      </form>
      {greeting && (
        <p className="status-message" role="status">
          {greeting}
        </p>
      )}
    </section>
  )
}

export default MyForm
