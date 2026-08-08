import { useState } from 'react'

import './App.css'

function App() {
  const [counter, setCounter] = useState(0);
  const increaseCounter = () => {
    setCounter(counter + 1);
  };
  const decreaseCounter = () => {
    setCounter(counter - 1);
  }
  return (
    <>
      <h1>React course and the {counter}</h1>
      <button onClick={increaseCounter}>Increase me</button>
      <button onClick={decreaseCounter}>Decrease me</button>
    </>
  )
}

export default App
