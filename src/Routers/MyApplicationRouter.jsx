import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Analytics from '../Screen/Analytics'
import ECommerce from '../Screen/E-Commerce'
import Crypto from '../Screen/Crypto'
import Settings from '../Screen/Settings'
import Projects from '../Screen/Projects'
import Clients from '../Screen/Clients'
import Orders from '../Screen/Orders'
import Pricing from '../Screen/Pricing'
import Chat from '../Screen/Chat'
import BlankPage from '../Screen/BlankPage'
import Profile from '../Screen/Profile'
import Invoice from '../Screen/Invoice'
import Task from '../Screen/Task'
import Calender from '../Screen/Calender'
import SignIn from '../Screen/Auth/SignIn'
import ResetPassword from '../Screen/Auth/ResetPassword'
import Error404 from '../Screen/Auth/Error404'
import Error500 from '../Screen/Auth/Error500'
import SignUp from '../Screen/Auth/SignUp'

const MyApplicationRouter = () => {
  return (
    <div>
      <Routes>
        <Route path='/Dashborad'>
        <Route path='/Dashborad/Analytics' element={<Analytics/>}/>
        <Route path='/Dashborad/E-Commerce' element={<ECommerce/>}/>
        <Route  path='/Dashborad/Crypto' element={<Crypto/>}/>
        </Route>

        <Route>
          <Route path='/Pages/Setting' element={<Settings/>}/>
          <Route path='/Pages/Projects' element={<Projects/>}/>
          <Route path='/Pages/Clients' element={<Clients/>}/>
          <Route path='/Pages/Orders' element={<Orders/>}/>
          <Route path='/Pages/Pricing' element={<Pricing/>}/>
          <Route path='/Pages/Chat' element={<Chat/>}/>
          <Route path='/Pages/BlankPage' element={<BlankPage/>}/>
        </Route>

        <Route path='/Profile' element={<Profile/>}/>
        <Route path='/Invoice' element={<Invoice/>}/>
        <Route path='/Task' element={<Task/>}/>
        <Route path='/Calender' element={<Calender/>}/>

        <Route path='/Auth'>
        <Route path='/Auth/SignIn' element={<SignIn/>} />
        <Route path='/Auth/SignUp' element={<SignUp/>} />
        <Route path='/Auth/RestPassword' element={<ResetPassword/>} />
        <Route path='/Auth/404Page' element={<Error404/>} />
        <Route path='/Auth/500Page' element={<Error500/>} />
        </Route>

      </Routes>
    </div>
  )
}

export default MyApplicationRouter
