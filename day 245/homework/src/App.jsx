import { useState } from 'react'
import './App.css'
import fd from './assets/fd.jpg'
import logo from './assets/logo.svg'
import arr from './assets/arr.svg'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='font-["Poppins"] flex justify-between items-center'>
        <div className=' pl-80 flex justify-center flex-col gap-20'>
          <div>
            <img src={logo} alt="" />
          </div>
          <div className='flex flex-col gap-5'>
            <h1 className='tracking-[22px] font-light text-5xl text-[hsl(0,36%,70%)]'>WE`RE</h1>
            <h1 className='tracking-[25px] text-5xl'>COMING <br /> SOON</h1>
            <p className='text-[hsl(0,36%,70%)] '>Lorem, ipsum dolor sit amet consectetur adipisicing elit. <br /> Eius et officiis odio nemo, excepturi  repudiandae<br /> quae exercitationem.</p>
            <div className='flex '>
              <input className='border-1 h-12 pl-3 w-70 text-[hsl(0,36%,70%)] border-[hsl(0, 100%, 98%)] rounded-2xl' type="text" placeholder='Enter Address' />
              <div onClick={(e) => {
                  e.target.previousElementSibling.value.includes('@gmail.com') ? e.target.parentElement.nextElementSibling.textContent='': e.target.parentElement.nextElementSibling.textContent='Please provide a valid email'
                }} className='-translate-x-10 flex justify-center items-center h-12 w-30 rounded-full p-5 bg-[hsl(0,36%,70%)]'>
                <img src={arr} className='' alt="" />
              </div>
            </div>
            <p className='translate-x-2.5 -translate-y-5 text-orange-600'></p>
          </div>
        </div>
        <div>
          <img src={fd} alt="" />
        </div>
      </div>
    </>
  )
}

export default App
