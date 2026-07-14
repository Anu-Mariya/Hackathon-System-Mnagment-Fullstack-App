import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import AddTeam from './components/AddTeam'
import ViewAllTeams from './components/ViewAllTeams'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <AddTeam />
      <ViewAllTeams />
    </>
  )
}

export default App
