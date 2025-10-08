import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import QueryBuilder from './Components/Querybuilder'
import Dropdown from './Components/Dropdown'
import Group from './Components/Group'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <QueryBuilder/>
    </>
  )
}

export default App
