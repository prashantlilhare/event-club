import {
  RiCalendarScheduleLine,
  RiGroupLine,
  RiTeamLine,
  RiBarChart2Line,
  RiTimeLine,
} from "@remixicon/react";

export const Dashboard = () => {
  let allProduct = [
    {
      icon: <RiCalendarScheduleLine size={45} />,
      id:1,
      total: "Total Events",
      count: 1,
      time: "1 new in 7 days",
    },
    { icon: <RiGroupLine  size={45} />,id:2, total: "Total Students", count: 0, time: "" },
    {
      icon: <RiTeamLine  size={45} />,
      id:3,
      total: "Total Faculty",
      count: 0,
      time: "0 pending approval",
      color: "red",
    },
    {
      icon: <RiBarChart2Line  size={45} />,
      id:4,
      total: "Total Participants",
      count: 0,
      time: "0 this months",
    },
    { icon: <RiTimeLine  size={45} />,id:5, total: "Upcoming Events", count: 1, time: "" },
  ];

  let dashCard = allProduct.map((elem,idx)=>{
    return(
      <div key={elem.id} className="bg-[#f7f7f7] flex items-center text-center gap-5 py-5 px-10 ">
        <span className="text-gray-700">{elem.icon}</span>
        <div className="flex flex-col ">
          <h1 className="font-semibold text-gray-700">{elem.total}</h1>
          <p className=" text-3xl font-bold">{elem.count}</p>
          <p className="font-semibold text-gray-700">{elem.time}</p>
        </div>
      </div>
    )
  })




  // Real Retur
  return <div className="flex flex-row shrink-0 flex-wrap gap-5 px-5 py-5 overflow-y-scroll">{dashCard}</div>;
};
