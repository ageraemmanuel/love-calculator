import { useState } from 'react'
import './App.css'

function App() {

  const [name, setName] = useState('')
  const [years, setYears] = useState('')
  const [result, setResult] = useState('')


  const percent = Math.min(100, Math.floor(Math.random() * 50) + parseInt(years) * 5)

  const calculateLove = () => {
    if (!name || !years) {
      setResult("All fields are required!")
    } else {
      setResult(`${name} loves you ${percent}% 💘`)
    }
  }

  return (
    <div className='wrapper'>
      <div className="container">
        <h1>Love Calculator 💝</h1>
        <input type="text"
          placeholder='Enter the name of your lover'
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input type="number"
          placeholder='Enter years'
          value={years}
          onChange={(e) => setYears(e.target.value)}
        />
        <button onClick={calculateLove}> Calculate Now </button>
        {result && <div className='result'>{result}</div>}
      </div>
    </div>
  )
}

export default App
