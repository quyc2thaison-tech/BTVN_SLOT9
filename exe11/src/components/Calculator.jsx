import { useState } from 'react'

export default function Calculator() {
  const [first, setFirst] = useState('')
  const [second, setSecond] = useState('')
  const [op, setOp] = useState('+')
  const [result, setResult] = useState('')

  function compute(e) {
    if (e) e.preventDefault()
    const a = parseFloat(first)
    const b = parseFloat(second)
    if (Number.isNaN(a) || Number.isNaN(b)) {
      setResult('Invalid input')
      return
    }
    let r = 0
    switch (op) {
      case '+':
        r = a + b
        break
      case '-':
        r = a - b
        break
      case '*':
        r = a * b
        break
      case '/':
        r = b === 0 ? '∞ (divide by zero)' : a / b
        break
      default:
        r = 'Unknown'
    }
    setResult(String(r))
  }

  return (
    <div style={{ maxWidth: 420 }}>
      <form onSubmit={compute} style={{ display: 'grid', gap: 8, alignItems: 'center' }}>
        <label>
          First:
          <input type="number" value={first} onChange={(e) => setFirst(e.target.value)} style={{ marginLeft: 8 }} />
        </label>
        <label>
          Second:
          <input type="number" value={second} onChange={(e) => setSecond(e.target.value)} style={{ marginLeft: 8 }} />
        </label>
        <label>
          Operator:
          <select value={op} onChange={(e) => setOp(e.target.value)} style={{ marginLeft: 8 }}>
            <option value="+">+</option>
            <option value="-">-</option>
            <option value="*">*</option>
            <option value="/">/</option>
          </select>
        </label>
        <div>
          <button type="button" onClick={compute} style={{ marginRight: 8 }}>Compute</button>
          <button type="button" onClick={() => { setFirst(''); setSecond(''); setResult('') }}>Clear</button>
        </div>
        <label>
          Result:
          <input readOnly value={result} style={{ marginLeft: 8 }} />
        </label>
      </form>
    </div>
  )
}
