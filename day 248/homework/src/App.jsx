import './App.css'
import image1 from './images/avatar.jpg'
import image2 from './images/dog-image-1.jpg'
import image3 from './images/dog-image-2.jpg'
import image4 from './images/dog-image-3.jpg'

function App() {
  return (
    <>
      <div className='absolute z-[-1] w-100 bg-fuchsia-400 h-165 rounded-b-full'></div>
      <div className='h-200 flex justify-center items-center gap-30'>
        <div className='flex items-center justify-center shadow-md  w-70 h-120 bg-white rounded-3xl'>
          <div className='w-65 h-115 border border-b-stone-400 rounded-3xl bg-gray-100'>
            <div className='w-64.5 h-20 bg-fuchsia-400 justify-start items-center flex-col flex rounded-t-3xl rounded-b-2xl'>
              <div className='bg-white w-40 -translate-y-5 h-12 rounded-b-3xl'></div>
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
          </div>
        </div>
        <div>
          <h1 className='text-6xl font-semibold mb-10 text-fuchsia-950'>Simple Booking</h1>
          <p className='text-1xl text-gray-400'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. <br /> Sint, temporibus nisi aut, officiis est debitis facere harum <br /> laudantium voluptas inventore libero, officia quia vel maxime <br /> magnam quidem reprehenderit quis voluptate.</p>
        </div>
      </div>
    </>
  )
}

export default App
