import React from "react";
import SideBar from "./components/side-bar";
import Header from "./components/Header";
import { useEffect, useState } from "react";
import { useMediaQuery } from "react-responsive";
import { Outlet } from "react-router-dom";

const HomePage: React.FC = () => {
  const isDesktop = useMediaQuery({ minWidth: 768 });
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    setIsActive(() => (isDesktop ? true : false));
  }, [isDesktop]);
  return (
    <main className="flex h-dvh overflow-hidden">
      <aside
        className={`w-56 shrink-0 bg-white z-10 h-full
      ${isActive ? "block" : "hidden"}
      ${isDesktop ? "" : "fixed inset-y-0 left-0"}`}
      >
        <SideBar setIsSideBarOpen={setIsActive} isSideBarOpen={isActive} />
      </aside>

      <section className="flex flex-1 min-w-0 flex-col overflow-hidden">
        <div className="shrink-0">
          <Header setIsActive={setIsActive} />
        </div>

        <div className="flex-1 min-h-0 overflow-auto bg-[#f9f6f3]">
          <Outlet />
        </div>
      </section>
    </main>
  );
};

export default HomePage;
