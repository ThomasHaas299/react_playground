import { useState } from 'react'
import './App.css'

function Cell({
  value,
  onCellClick
}: {
  value: string
  onCellClick: () => void
}) {
  return (
    <>
      <button className="button" onClick={onCellClick}>
        {value}
      </button>
    </>
  )
}

function Board() {
  const [cells, setCells] = useState(Array(9).fill(''))

  const handleCellClick = (index: number) => {
    const newCells = [...cells]
    newCells[index] = 'X'
    setCells(newCells)
  }

  return (
    <>
      <div className="line">
        <Cell value={cells[0]} onCellClick={() => handleCellClick(0)} />
        <Cell value={cells[1]} onCellClick={() => handleCellClick(1)} />
        <Cell value={cells[2]} onCellClick={() => handleCellClick(2)} />
      </div>
      <div className="line">
        <Cell value={cells[3]} onCellClick={() => handleCellClick(3)} />
        <Cell value={cells[4]} onCellClick={() => handleCellClick(4)} />
        <Cell value={cells[5]} onCellClick={() => handleCellClick(5)} />
      </div>
      <div className="line">
        <Cell value={cells[6]} onCellClick={() => handleCellClick(6)} />
        <Cell value={cells[7]} onCellClick={() => handleCellClick(7)} />
        <Cell value={cells[8]} onCellClick={() => handleCellClick(8)} />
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
