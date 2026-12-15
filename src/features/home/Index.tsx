import React from "react";
import SideBar from "./components/SideBar";
import Header from "./components/Header";
import Application from "./components/Application";

const HomePage: React.FC = () => {
  return (
    <main className="flex h-screen">
      <aside className="w-56">
        <SideBar />
      </aside>

      <section className="w-screen">
        <Header />
        <Application />
      </section>
    </main>
  );
};

export default HomePage;
