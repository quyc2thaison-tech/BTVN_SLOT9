import { useState } from 'react'

export default function TodoList() {
  const [items, setItems] = useState([])
  const [text, setText] = useState('')

  function addItem(e) {
    e.preventDefault()
    const v = text.trim()
    if (!v) return
    setItems((s) => [...s, v])
    setText('')
  }

  function removeItem(i) {
    setItems((s) => s.filter((_, idx) => idx !== i))
  }

  return (
    <div>
      <form onSubmit={addItem} style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <input
          placeholder="Add item"
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={{ flex: 1, padding: '6px 8px' }}
        />
        <button type="submit">Add List</button>
      </form>

      <h3 style={{ textAlign: 'center' }}>List of Items</h3>
      <ul>
        {items.length === 0 && <li style={{ opacity: 0.6 }}>No items yet</li>}
        {items.map((it, idx) => (
          <li key={idx} style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
            <span>{it}</span>
            <button onClick={() => removeItem(idx)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  )
}
