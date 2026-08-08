import { useState } from 'react'
import './App.css'

function App() {
  const [bgColor, setBgColor] = useState('bg-black')

  const blueColor = () => {
    setBgColor('bg-blue-500')
  }

  const greenColor = () => {
    setBgColor('bg-green-500')
  }

  const redColor = () => {
    setBgColor('bg-red-500')
  }

  return (
    <div className={`w-full h-screen duration-200 ${bgColor}`}>
      <h1 className="p-4 text-xl font-bold">BG Changer</h1>
      
      <div className="p-4">
        <button className="border border-black px-3 py-1 mr-2 cursor-pointer" onClick={blueColor}>
          Blue
        </button>
        <button className="border border-black px-3 py-1 mr-2 cursor-pointer" onClick={greenColor}>
          Green
        </button>
        <button className="border border-black px-3 py-1 mr-2 cursor-pointer" onClick={redColor}>
          Red
        </button>
      </div>
    </div>
  )
}

export default App