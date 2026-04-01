import React from 'react'
import { useContext } from 'react'
import { Mycontextmanager } from '../Contexts/Mycontext'

const SlideBar = () => {
  let { ToggleSlideBar } = useContext(Mycontextmanager);

  if (!ToggleSlideBar) return null; // hide completely

  return (
    <div className="w-64 h-screen bg-gray-800 text-white p-4">
      SlideBar....
    </div>
  );
};

export default SlideBar;