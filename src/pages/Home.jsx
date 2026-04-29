import { Sidebar } from "../components/Sidebar";
import { Navbar } from "../components/Navbar";
import { Outlet } from "react-router-dom";


export const Home = () => {

  return (
    <div className="bg-white flex h-screen w-screen">
      <Sidebar />
      <div className="flex flex-col w-screen">
        <Navbar />
       <Outlet/>
      </div>
    </div>
  );
};
