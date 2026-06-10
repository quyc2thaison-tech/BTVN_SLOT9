import { useState } from 'react'

const ITEMS = ['React', 'NodeJs', 'MongoDB', 'Express', 'Angular', 'VueJs']

export default function SearchFilter() {
  const [term, setTerm] = useState('')
  const filtered = ITEMS.filter((it) => it.toLowerCase().includes(term.toLowerCase()))

  return (
    <div style={{ maxWidth: 420 }}>
      <label style={{ display: 'block', marginBottom: 8 }}>
        Search:
        <input value={term} onChange={(e) => setTerm(e.target.value)} style={{ marginLeft: 8 }} />
      </label>

      <ul>
        {filtered.map((it) => (
          <li key={it} style={{ padding: '4px 0' }}>{it}</li>
        ))}
        {filtered.length === 0 && <li style={{ opacity: 0.6 }}>No matches</li>}
      </ul>
    </div>
  )
}
