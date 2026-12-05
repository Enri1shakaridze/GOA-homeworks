import { useState } from 'react'
import './App.css'

function App() {
  const [name, setname] = useState("")
  const [lastName, setLastName] = useState("");
  const [age, setAge] = useState("");
  const [address, setAddress] = useState("");
  const [classNumber, setClassNumber] = useState("");
  const [studentId, setStudentId] = useState("");
  const [lunch, setlunch] = useState("");

  return (
    <>
      <div>
        <input onChange={(e) => setname(e.target.value)} type="text" name="" id="" placeholder='name' />
        <input onChange={(e) => setLastName(e.target.value)} type="text" name="" id="" placeholder='last name' />
        <input onChange={(e) => setAge(e.target.value)} type="text" name="" id="" placeholder='enter age' />
        <input onChange={(e) => setAddress(e.target.value)} type="text" name="" id="" placeholder='enter address' />
        <input onChange={(e) => setClassNumber(e.target.value)} type="text" name="" id="" placeholder='class number' />
        <input onChange={(e) => setStudentId(e.target.value)} type="text" name="" id="" placeholder='student id' />
        <br />
        <label htmlFor="radios1">pizza</label>
        <input onChange={(e) => setlunch(e.target.value)} value={"Pizza"} type="radio" name="radioss" id="radios1" />
        <label htmlFor="radios2">burger</label>
        <input onChange={(e) => setlunch(e.target.value)} value={"Burger"} type="radio" name="radioss" id="radios2" />
        <label htmlFor="radios3">pasta</label>
        <input onChange={(e) => setlunch(e.target.value)} value={"Pasta"} type="radio" name="radioss" id="radios3" />
        <label htmlFor="radios4">salad</label>
        <input onChange={(e) => setlunch(e.target.value)} value={"Salad"} type="radio" name="radioss" id="radios4" />
      </div>
      <div className='Result'> 
        <h2>name: {name}</h2>
        <h2>last Name: {lastName}</h2>
        <h2>age: {age}</h2>
        <h2>address: {address}</h2>
        <h2>class numebr: {classNumber}</h2>
        <h2>student ID: {studentId}</h2>
        <h2>favorite lunch: {lunch}</h2>
      </div>
    </>
  )
}

export default App
