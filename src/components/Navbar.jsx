import {
  RiNotification3Line,
  RiSearchLine,
  RiMoonLine,
  RiCommandLine,
  RiArrowDownSLine,
  RiArrowUpSLine,
} from "@remixicon/react";
import { Logout } from "./Logout";
import { useState } from "react";

export const Navbar = () => {
  const [logShow, setlogShow] = useState(false);

  let logDown = function () {
    setlogShow(!logShow);
    console.log(logShow);
  };

  // Real Return

  return (
    <div className=" px-5">
      <nav className="bg-[#f7f7f7] w-full h-20 flex items-center justify-between rounded-2xl">
        {/* SearchBar Left */}
        <div className="flex flex-row items-center bg-white px-4 py-2  rounded-full">
          <h1 className="text-4xl font-semibold text-purple-800 ">
            Admin Dashboard
          </h1>
        </div>

        {/* Left Account  */}

        <div className="flex items-center p-2 justify-between gap-3">
          <div className="bg-white rounded-full p-3">
            {" "}
            <RiMoonLine className="h-5 w-5" />{" "}
          </div>
          <div className="bg-white rounded-full p-3 ">
            <p className="bg-red-500 rounded-full absolute px-2 -mt-5 ml-3">
              3
            </p>
            <RiNotification3Line className="h-5 w-5" />
          </div>

          <div className="bg-[#f7f7f7] h-20 w-full flex items-center px-5 gap-5 p-3 relative ">
            {/* Logo  */}
            <img
              className="h-10 w-10 rounded-full items-center"
              src="src/assets/Michael pfp.jpg"
              alt=""
            />
            {/* Name  */}
            <div className="leading-3">
              <h1 className="text-lg font-semibold leading-6">Totok Michael</h1>
              <p className="text-gray-500 font-semibold">Admin</p>
              <RiArrowDownSLine onClick={logDown} />
            </div>
          </div>
          <div>{logShow ? <Logout /> : null}</div>
        </div>
      </nav>
    </div>
  );
};
