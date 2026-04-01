import React, { useContext } from 'react'
import Navbar from './Components/Navbar'
import SlideBar from './Components/SlideBar'
import { Mycontextmanager } from './Contexts/Mycontext'

const App = () => {
let {ToggleSlideBar} =  useContext(Mycontextmanager);
  return (
    <div className='flex'>
                <SlideBar />
    <div className='h-screen bg-[#bab9b977] w-screen'>
      <Navbar />
    </div>

    </div>
  )
}

export default App
