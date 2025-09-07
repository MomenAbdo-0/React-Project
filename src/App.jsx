import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './header.jsx'
import Description from './descripion.jsx'

export function button() {
  return (
    <button onClick={onclick}>Click Me</button>
  )
}
function App() {
  function onclick() {
    alert('Hello !')
  }

  return (
    <>
      <Header />
      <Description text = 'descripion.'/>
      <a href=""></a>
      <button onClick={onclick}/>
    </>
  )
}

export default App
