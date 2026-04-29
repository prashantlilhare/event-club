import {
  RiHome4Line,
  RiCalendar2Line,
  RiAddBoxLine,
  RiGroupLine,
  RiBarChartLine,
  RiImage2Line,
} from "@remixicon/react";
import { Link } from "react-router-dom";

export const Sidebar = () => {


  const sideItem = [
    { id: 1, label: "Dashboard", icon: <RiHome4Line size={22}/>, isActive: true,path:'' },
    { id: 2, label: "All Events", icon: <RiCalendar2Line size={22}/>,path:'/allevents' },
    { id: 3, label: "Create Evetns", icon: <RiAddBoxLine size={22}/>,path:'/createEvent' },
    { id: 4, label: "User Management", icon: <RiGroupLine size={22}/>,path:'/users' },
    { id: 5, label: "Reports", icon: <RiBarChartLine size={22}/>,path:'/reports' },
    { id: 6, label: "Gallery", icon: <RiImage2Line size={22}/>,path:'/gallery' },
  ];

  let sideList = sideItem.map((elem, idx) => {
    return (
      <Link key={elem.id} to={elem.path} className=" px-5 py-3 flex items-center content-center gap-3 hover:bg-white hover:scale-105 rounded-xl">
      
        <div className="  text-black">{elem.icon }</div>
          <span className="text-lg text-black font-semibold ">
          {elem.label}
        </span>
        
      </Link>
    );
  });


  // Real Rturn
  return (
    <div className="bg-[#f7f7f7] w-[20%] ">
      {/* Logo  */}
      <h1 className=" text-2xl font-semibold font-mono p-5 mb-5">
        ClubSphere
      </h1>

      {/* Side Items  */}
      <h1 className="font-semibold text-lg  text-gray-500 px-5">Menu</h1>

      <div className="flex flex-col">{sideList}</div>
    </div>
  );
};
