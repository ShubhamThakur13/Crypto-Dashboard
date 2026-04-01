import { createContext, useState } from "react";

export let Mycontextmanager = createContext();

export let MycontextProvider = ({children}) => {
    const [ToggleSlideBar, setToggleSlideBar] = useState(true)
    return <Mycontextmanager.Provider value={{ToggleSlideBar, setToggleSlideBar}}>{children}</Mycontextmanager.Provider>
}