import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Card from './components/card'


function App() {
  const [count, setCount] = useState(0);

  let myObj = {
    username: "Himanshu", 
    age: 30
  }
  let newArr = [1, 2, 3, 4, 5];
 
  return (
    <>
      <h1 className="bg-green-500 text-white p-4 text-center text-3xl font-bold rounded-2xl">Tailwind is working!</h1>

      <Card username= "Nature Bird" btnTxt="Press Here" someObj={myObj} newArr={newArr} />
      <Card username= "A bird sparrow" btnTxt="click Me"/> 
    </>
  )
}

export default App
