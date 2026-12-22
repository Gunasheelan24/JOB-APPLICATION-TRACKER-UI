import React, { useState, type Dispatch, type SetStateAction } from "react";
import { logo } from "../../../assets/img/Index";
import { Progress } from "../../../components/ui/progress";
import { NavLink } from "react-router-dom";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { Bell, CalendarCheck2, Goal, House, Layers, Settings } from "lucide-react";

interface SideBarProps {
  setIsSideBarOpen: Dispatch<SetStateAction<boolean>>;
  isSideBarOpen: boolean;
}

const SideBar: React.FC<SideBarProps> = ({ isSideBarOpen, setIsSideBarOpen }) => {
  const [progress] = useState(1);

  const sideBarContent = [
    {
      id: 0,
      path: "dashboard",
      label: "Dashboard",
      icons: <House size={19} />,
    },
    {
      id: 1,
      path: "application",
      label: "Applications",
      icons: <Layers size={19} />,
    },
    {
      id: 2,
      path: "interview",
      label: "Interviews",
      icons: <CalendarCheck2 size={19} />,
    },
    {
      id: 3,
      path: "/reminders",
      label: "Reminders",
      icons: <Bell size={19} />,
    },
    {
      id: 4,
      path: "/settings",
      label: "Settings",
      icons: <Settings size={19} />,
    },
  ];

  return (
    <aside className="flex h-full flex-col w-56 shrink-0 border-r relative pt-4">
      <section className="flex items-center ps-7 pe-4 justify-between md:ps-0 md:px-0 md:justify-center relative">
        {isSideBarOpen ? (
          <PanelLeftClose className="size-6 mt-1 block md:hidden" onClick={() => setIsSideBarOpen(false)} />
        ) : (
          <PanelLeftOpen className="size-6 mt-1 block md:hidden" onClick={() => setIsSideBarOpen(true)} />
        )}

        <div className="flex items-center gap-1 select-none">
          <img src={logo} alt="ApplyFlow-logo" className="size-6 object-contain" />
          <h2 className="font-bold font-sans text-[1.1rem] mt-1">ApplyFlow</h2>
        </div>
      </section>

      <section className="pt-5">
        <ul className="flex flex-col px-3.5">
          {sideBarContent.map(({ id, label, icons, path }) => (
            <li key={id}>
              <NavLink
                to={path}
                className={({ isActive }) =>
                  `flex items-center gap-3.5 px-8 py-2 mt-3 rounded-xl font-sans font-normal text-[0.9rem] cursor-pointer hover:bg-sidebar-active-hover ${isActive && "bg-sidebar-active font-semibold"}`
                }
              >
                {icons}
                <span>{label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </section>

      {/* Dynamic Popup */}
      <section className="mt-auto p-3 font-sans">
        <div className="border rounded-md p-3">
          <Goal size={18} />
          <h3 className="text-[0.9rem] font-bold mt-1">Job Search Goal</h3>
          <p className="text-[0.9rem]">Track your progress and stay consistent</p>
          <Progress value={progress * 33.3} className="mt-2" />
          <p className="text-[0.9rem] mt-2">0 of 3 applications</p>
        </div>
      </section>
    </aside>
  );
};

export default SideBar;
