import React from "react";
import SlideBar from "./SlideBar";
import { Mycontextmanager } from "../Contexts/Mycontext";
import { useContext } from "react";

const Navbar = () => {
  let { setToggleSlideBar } = useContext(Mycontextmanager);
  return (
    <div className="px-4 py-5 flex items-center justify-between bg-white">
      <div className="left flex gap-3 items-center">
        <p
          onClick={() => setToggleSlideBar((prev) => !prev)}
          className="text-2xl font-bold hover:text-blue-500 cursor-pointer "
        >
          <i class="ri-menu-2-fill"></i>
        </p>
        <div className="flex items-center relative">
          <input
            className="bg-[#cfcfcf91] rounded-3xl px-2 py-1 w-[250px] flex items-center"
            type="search"
            name=""
            id=""
            placeholder="search"
          />
          <p className="absolute  right-2 cursor-pointer">
            <i class="ri-search-line"></i>
          </p>
        </div>

        <p>
          Mega Menu{" "}
          <span>
            <i class="ri-arrow-down-s-line"></i>
          </span>
        </p>
        <p>
          Resources{" "}
          <span>
            <i class="ri-arrow-down-s-line"></i>
          </span>
        </p>
      </div>

      <div className="right flex gap-3 items-center text-xl">
        <p>
          <i class="ri-notification-3-line"></i>
        </p>
        <p>
          <i class="ri-chat-4-line"></i>
        </p>
        <img
          className="rounded-4xl w-7 h-7 object-cover"
          src="./flag.png"
          alt=""
        />
        <p>
          <i class="ri-checkbox-blank-line"></i>
        </p>
        <img
          className="rounded-4xl h-7 w-7 object-cover"
          src="./man3.jpg"
          alt=""
        />
      </div>
    </div>
  );
};

export default Navbar;
