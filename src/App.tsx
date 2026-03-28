import { useState } from 'react'
import './App.css'

function Cell() {
  return (
    <>
      <button className="button"></button>
    </>
  )
}

function Board() {
  return (
    <>
      <div className="line">
        <Cell />
        <Cell />
        <Cell />
      </div>
      <div className="line">
        <Cell />
        <Cell />
        <Cell />
      </div>
      <div className="line">
        <Cell />
        <Cell />
        <Cell />
      </div>
    </>
  )
}

function App() {
  const [xIsNext, setXIsNext] = useState(true)

  return (
    <div className="App">
      <div className="board">
        <Board />
      </div>
    </div>
  )
}

export default App
