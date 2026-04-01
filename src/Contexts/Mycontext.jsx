import { createContext, useState } from "react";

export let Mycontextmanager = createContext();

export let MycontextProvider = ({children}) => {
    const [ToggleSlideBar, setToggleSlideBar] = useState(false)
    const [Open, setOpen] = useState(false)
    const [Pages, setPages] = useState(false)
    const [Auth, setAuth] = useState(false)
    return <Mycontextmanager.Provider value={{ToggleSlideBar, setToggleSlideBar,Open, setOpen,Pages, setPages,Auth, setAuth}}>{children}</Mycontextmanager.Provider>
}