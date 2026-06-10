import './App.css'
import TodoList from './components/TodoList'
import Calculator from './components/Calculator'
import SearchFilter from './components/SearchFilter'

function App() {
  return (
    <div style={{ padding: 24, fontFamily: 'system-ui, sans-serif', maxWidth: 900, margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center' }}>Exercise 11 — React Components</h1>

      <section style={{ marginTop: 32 }}>
        <h2>1. To-do List</h2>
        <p>Create a to-do list application with add and delete functionality.</p>
        <TodoList />
      </section>

      <hr style={{ margin: '32px 0' }} />

      <section>
        <h2>2. Calculator</h2>
        <p>Basic arithmetic operations: add, subtract, multiply, divide.</p>
        <Calculator />
      </section>

      <hr style={{ margin: '32px 0' }} />

      <section>
        <h2>3. Search Filter</h2>
        <p>Live filter a list of technologies by search term.</p>
        <SearchFilter />
      </section>
    </div>
  )
}

export default App
