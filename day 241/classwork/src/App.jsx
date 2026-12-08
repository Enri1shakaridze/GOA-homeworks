import { useState } from 'react'
import './App.css'

function App() {
  const [studentId, setStudentId] = useState("");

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
