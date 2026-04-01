import React, { useContext } from 'react'
import Navbar from './Components/Navbar'
import SlideBar from './Components/SlideBar'
import { Mycontextmanager } from './Contexts/Mycontext'
import Analytics from './Screen/Analytics'
import MyApplicationRouter from './Routers/MyApplicationRouter'

const App = () => {
let {ToggleSlideBar} =  useContext(Mycontextmanager);
  return (
    <div className='flex'>
                <SlideBar />
    <div className='h-screen bg-[#bab9b977] w-screen'>
      <Navbar />
      <MyApplicationRouter/>
      <div className="main">
      </div>
    </div>

    </div>
  )
}

export default App
