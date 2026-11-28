import Batsman from './batsman'
import Counter from './Counter'
import { useState } from 'react'


import './App.css'

function App() {
  function handleClick(){
    alert('I am clicked.')
  }
  const [count, setCount] = useState(0)

  return (
    <>
    <h3>Vite + React</h3>
    <Batsman></Batsman>
    <Counter></Counter>
    {/* <button onClick={() => alert("Button clicked!")}>
  Click me
</button> */}
    <button onClick={handleClick}>click me</button>
    <button onClick={function handleClick2(){alert('clicked 2')}}>click me2</button>
    </>
  )
}

export default App
