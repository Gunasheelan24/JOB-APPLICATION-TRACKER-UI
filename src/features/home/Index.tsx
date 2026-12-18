import React, { useEffect, useState } from "react";
import SideBar from "./components/side-bar";
// import Application from "./components/Application";
import ViewApplication from "./components/view-application";
import Header from "./components/Header";
import { useMediaQuery } from "react-responsive";

const HomePage: React.FC = () => {
  const isDesktop = useMediaQuery({ minWidth: 768 });
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    setIsActive(() => (isDesktop ? true : false));
  }, [isDesktop]);
  return (
    <main className="flex h-screen">
      <aside
        className={`w-56 bg-white z-10 h-full ${isActive ? "block" : "hidden"} ${isDesktop ? "" : "fixed"}`}
      >
        <SideBar setIsActive={setIsActive} isActive={isActive} />
      </aside>

      <section className="w-screen">
        <Header setIsActive={setIsActive} />
        {/* <Application /> */}
        <ViewApplication />
      </section>
    </main>
  );
};

export default HomePage;
