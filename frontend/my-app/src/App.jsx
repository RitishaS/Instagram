import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Socket from './components/Socket.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Socket/>
    </>
  )
}

export default App
