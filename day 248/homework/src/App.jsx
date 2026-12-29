import './App.css'
import image1 from './images/avatar.jpg'
import image2 from './images/dog-image-1.jpg'
import image3 from './images/dog-image-2.jpg'
import image4 from './images/dog-image-3.jpg'

function App() {
  return (
    <>
      <div className='absolute top-0 left-0 z-[-1] w-100 bg-fuchsia-400 h-165 rounded-b-full'></div>
      <div className='mt-20 mb-5 flex-wrap flex justify-center items-center gap-30'>
        <div className='flex items-center justify-center shadow-md  w-70 h-130 bg-white rounded-3xl'>
          <div className='w-65 h-125 border border-b-stone-400 rounded-3xl bg-gray-100'>
            <div className='w-64.5 h-20 bg-fuchsia-400 justify-start items-center flex-col flex rounded-t-3xl rounded-b-2xl'>
              <div className='bg-white w-40 -translate-y-2 h-7 mb-2 rounded-b-3xl'></div>
              <div className='flex justify-between w-55 h-10 -translate-y-3'>
                <p className='text-white text-2xl'>›</p>
                <div className='flex gap-2'>
                  <img className='rounded-full' src={image1} width='40px' alt="" />
                  <div className='flex flex-col'>
                    <h6 className='font-semibold text-white'>Samuel Green</h6>
                    <h6 className='-translate-y-1 text-xs text-gray-300'>advanced to www</h6>
                  </div>
                </div>
                <div>
                  <p className='text-2xl text-white'>:</p>
                </div>
              </div>
            </div>
            <div className='bg-gray-200 w-35 h-9 ml-2 mt-3 rounded-xl'>
              <p className='text-xs ml-3 text-purple-400'>Lorem ipsum dolor <br /> sit amet consectetur</p>
            </div>
            <div className='bg-gray-200 w-35 h-9 ml-2 mt-3 rounded-xl'>
              <p className='text-xs ml-3 text-purple-400'>Lorem ipsum dolor <br /> sit amet consectetur</p>
            </div>
            <div className='flex justify-end mt-2 mr-2'>
              <div className='flex gap-2'>
                <img width='40px' className='rounded-xl' src={image2} alt="" />
                <img width='40px' className='rounded-xl' src={image3} alt="" />
                <img width='40px' className='rounded-xl' src={image4} alt="" />
              </div>
            </div>
            <div className='flex justify-end mt-2 mr-2'>
              <div className='bg-white w-35 h-9 rounded-xl'>
                <p className='text-xs ml-3 text-gray-400'>Lorem ipsum dolor <br /> sit amet consectetur</p>
              </div>
            </div>
            <div className=' bg-gray-200 w-35 h-13 ml-2 mt-3 rounded-xl'>
              <p className=' text-xs ml-3 text-purple-400'>Lorem ipsum dolor <br /> sit amet consectetur <br /> rendom drkef fewf</p>
            </div>
            <div className='justify-between pl-2 pr-2 items-center flex ml-3 mt-2 w-40 h-10 bg-purple-400 rounded-full rounded-bl-xs'>
              <div className='justify-center items-center flex gap-2'>
                <h1 className='text-white text-2xl font-light'>O</h1>
                <p className='text-xs text-gray-50'>1 hour walk</p>
              </div>
              <div>
                <h1 className='scale-[0.9] text-[22px] text-white font-bold'>$49</h1>
              </div>
            </div>
            <div className='justify-between pl-2 pr-2 items-center flex ml-3 mt-2 w-40 h-10 bg-purple-400 rounded-full rounded-bl-xs'>
              <div className='justify-center items-center flex gap-2'>
                <h1 className='text-white text-2xl font-light'>O</h1>
                <p className='text-xs text-gray-50'>1 hour walk</p>
              </div>
              <div>
                <h1 className='scale-[0.9] text-[22px] text-white font-bold'>$49</h1>
              </div>
            </div>            
            <input type="text" className='bg-white ml-2 mt-3 h-10 w-60 pl-5 text-xs rounded-full' placeholder='Type a message' />
          </div>
        </div>
        <div>
          <h1 className='text-6xl font-semibold mb-10 text-fuchsia-950 max-[480px]:text-center p-2'>Simple Booking</h1>
          <p className='text-1xl text-gray-400 max-[480px]:text-center p-2'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. <br /> Sint, temporibus nisi aut, officiis est debitis facere harum <br /> laudantium voluptas inventore libero, officia quia vel maxime <br /> magnam quidem reprehenderit quis voluptate.</p>
        </div>
      </div>
    </>
  )
}

export default App
