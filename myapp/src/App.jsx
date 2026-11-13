import './App.css'
import MyComponent from './MyComponent.jsx'
import MyForm from './MyForm.jsx'
import MyList from './MyList.jsx'
import MyTable from './MyTable.jsx'

function App() {
  return (
    <main className="app-shell">
      <header className="page-header">
        <p className="eyebrow">REACT BASICS</p>
        <h1>React 컴포넌트 실습</h1>
        <p className="page-description">
          입력 폼, 클릭 이벤트, 목록 렌더링, 표를 한 페이지에서 확인해 보세요.
        </p>
      </header>

      <div className="component-grid">
        <MyForm />
        <MyComponent />
        <MyList />
        <MyTable />
      </div>
    </main>
  )
}

export default App
