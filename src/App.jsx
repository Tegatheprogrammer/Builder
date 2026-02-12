import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import PortfolioBuilder from './portfoliobuilder'
function App() {
  const [count, setCount] = useState(0)

  return <PortfolioBuilder />
}

export default App
