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
        <input onChange={(e) => setStudentId(e.target.value)} type="text" name="" id="" placeholder='student id' />
        <br />
      </div>
      <div className='Result'> 
        <h2>student ID: {studentId}</h2>
      </div>
    </>
  )
}

export default App
