import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1 className='notification is-info'>Catalog of Recipes</h1>
    </>
  )
}

export default App
