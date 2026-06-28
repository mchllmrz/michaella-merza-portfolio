import { useState } from 'react'
import Home from './Home'
import About from './About'
import Projects from './Projects'
import Skills from './Skills'
import Contact from './Contact'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    
    <Home/>
    <About/>
    <Projects/>
    <Skills/>
    <Contact/>
    </>
  )
}

export default App
