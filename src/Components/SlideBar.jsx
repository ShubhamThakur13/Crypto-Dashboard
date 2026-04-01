import React from 'react'
import { useContext } from 'react'
import { Mycontextmanager } from '../Contexts/Mycontext'
import { NavLink } from 'react-router-dom';

const SlideBar = () => {
  let { ToggleSlideBar, Open, setOpen, Pages, setPages, Auth, setAuth } = useContext(Mycontextmanager);

  if (!ToggleSlideBar) return null; 

  return (
    <div className="w-64 h-screen bg-gray-800 text-white p-4 transition-all duration-3000">
      <div className="top">
      <h1 className='text-2xl font-extrabold'>AdminKit</h1>

      <div className='flex py-6 items-center gap-3'>
        <img className='w-[30%]' src="/man3.jpg" alt="Image" />
        <p>Shubham Thakur</p>
      </div>
      </div>


<div className="middle flex flex-col gap-1 w-[100%]">
  <p className='text-xs py-2'>Pages</p>
      <div className="Dashboards">
        <div className='flex justify-between cursor-pointer' onClick={() => {setOpen((prev) => !prev)}}>
        <h2 className='text-xm cursor-pointer'><span><i class="ri-equalizer-line"></i></span> Dashboard</h2>
         <p><i class="ri-arrow-down-s-line"></i></p>
         </div>
        {Open && (
          <div className="inneroptions text-[14px] flex flex-col">
            <NavLink to={'/Dashborad/Analytics'} className={({isActive}) => isActive? `text-red-600` : ''}>Analytics</NavLink>
            <NavLink to={'/Dashborad/E-Commerce'} className={({isActive}) => isActive? `text-red-600` : ''}>E-Commerce</NavLink>
            <NavLink to={'/Dashborad/Crypto'} className={({isActive}) => isActive? `text-red-600` : ''}>Crypto</NavLink>
          </div>
        )}
      </div>

      <div className="pages">
        <div className='flex justify-between cursor-pointer' onClick={()=>{setPages(prev => !prev)}}>
        <h1 className='text-xm cursor-pointer' ><span><i class="ri-draft-line"></i></span>Pages</h1>
         <p><i class="ri-arrow-down-s-line"></i></p>
         </div>
        {Pages &&  <div className="inneroptions text-[14px] flex flex-col">
            <NavLink to={'/Pages/Setting'} className={({isActive}) => isActive? `text-red-600` : ''}>Settings</NavLink>
            <NavLink to={'/Pages/Projects'} className={({isActive}) => isActive? `text-red-600` : ''}>Projects</NavLink>
            <NavLink to={'/Pages/Clients'} className={({isActive}) => isActive? `text-red-600` : ''}>Clients</NavLink>
            <NavLink to={'Pages/Orders'} className={({isActive}) => isActive ? `text-red-600` : ''}>Orders</NavLink>
            <NavLink to={'Pages/Pricing'} className={({isActive}) => isActive ? `text-red-600` : ''}>Pricing</NavLink>
            <NavLink to={'Pages/Chat'} className={({isActive}) => isActive ? `text-red-600` : ''}>Chat</NavLink>
             <NavLink to={'Pages/BlankPage'} className={({isActive}) => isActive ? `text-red-600` : ''}>Blank Page</NavLink>
          </div>}
      </div>

      <NavLink to={'/Profile'}><span><i className="ri-user-3-line text-xm"></i></span>Profile</NavLink>
   
      <NavLink to={'/Invoice'}><span><i class="ri-receipt-line"></i></span>Invoice</NavLink>
    
      <NavLink to={'/Task'}><span><i class="ri-list-check"></i></span>Task</NavLink>
    
      <NavLink to={'/Calender'}><span><i class="ri-calendar-line"></i></span>Calender</NavLink>

      <div className="Auth">
        <div className='flex justify-between cursor-pointer' onClick={()=> {setAuth(prev => !prev)}}>
        <p><span><i class="ri-file-user-line"></i></span>Auth</p>
        <p><i class="ri-arrow-down-s-line"></i></p>
        </div>
        {Auth && (
          <div className="inneroptions text-[14px] flex flex-col">
            <NavLink to={'/Auth/SignIn'} className={({isActive}) => isActive? `text-red-600` : ''}>SignIn</NavLink>
            <NavLink to={'/Auth/SignUp'} className={({isActive}) => isActive? `text-red-600` : ''}>SignUp</NavLink>
            <NavLink to={'/Auth/RestPassword'} className={({isActive}) => isActive? `text-red-600` : ''}>RestPassword</NavLink>
            <NavLink to={'/Auth/404Page'} className={({isActive}) => isActive? `text-red-600` : ''}>404 Page</NavLink>
            <NavLink to={'/Auth/500Page'} className={({isActive}) => isActive? `text-red-600` : ''}>500 Page</NavLink>
          </div>
        )}
      </div>
      </div>



    </div>
  );
};

export default SlideBar;