import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='w-[100] h-200 flex justify-center items-center bg-blue-300'>
        <div className='max-[580px]:h-80 max-[580px]:w-50 bg-white w-120 max-[580px]:flex-col h-40 p-2 gap-4 flex  rounded-2xl'>
          <div>
            <img width='200px'className='roundex-2xl h-[145px]' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgUM3TTBUV_Nho3PGO9LW8dy_xTss43gkL-iC3WCp9uw&s=10" alt="" />
          </div>
          <div>
            <div>
              <h2 className='text-black text-xl font-semibold'>Danny Mcloan</h2>
              <h2 className='text-black text-sm '>Danny Mcloan</h2>
            </div>
            <div className='flex gap-5 mt-4 bg-gray-200 w-60 p-1'>
              <div>
                <p className='text-gray-500'>Artcles</p>
                <p>41</p>
              </div>
              <div>
                <p className='text-gray-500'>Artcles</p>
                <p>41</p>
              </div>
              <div>
                <p className='text-gray-500'>Artcles</p>
                <p>41</p>
              </div>
            </div>
            <div className='mt-1'>
              <button className='border-2 w-15 rounded mr-2 border-blue-700'>Chat</button>
              <button className='w-15 bg-blue-700 ml-2px'>Follow</button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
