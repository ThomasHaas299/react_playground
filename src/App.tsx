import { useState } from 'react'
import './App.css'

function Button({ onChange }: { onChange: (count: number) => void }) {
  const [count, setCount] = useState(0)

  return (<button
    className="counter"
    onClick={handleClick}
  >
    Count is {count}
  </button>)

  function handleClick() {
    const newCount = count + 1
    setCount(newCount)
    onChange(newCount)
  }
}

function App() {

  const [counts, setCounts] = useState([0])

  function handleChange(index: number, value: number) {
    // setCounts(prev => ...) instead of using counts directly:
    // handleChange closes over the counts value at render time.
    // If React batches two updates, both handlers see the same
    // stale snapshot — the second would overwrite the first.
    // The callback form receives the actual current state as prev,
    // avoiding stale closure issues.
    setCounts((prev) => {
      const next = [...prev]
      next[index] = value
      return next
    })
  }

  return (
    <>
      <Button onChange={(newCount) => handleChange(0, newCount)} />
      <p>Count 0 is {counts[0]}</p>
      <hr />
      <Button onChange={(newCount) => handleChange(1, newCount)} />
      <p>Count 1 is {counts[1]}</p>
    </>
  )
}

export default App
