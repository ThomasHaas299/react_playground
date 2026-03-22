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

  function handleChange(index: number, newCount: number) {
    const newCounts = [...counts]
    newCounts[index] = newCount
    setCounts(newCounts)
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
