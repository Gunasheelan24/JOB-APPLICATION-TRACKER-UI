import React from "react";
import { Input } from "../../../components/ui/input";
import { Button } from "../../../components/ui/button";
import { Bell, ChevronDown, Search } from "lucide-react";

const Header: React.FC = () => {
  return (
    <header className="flex items-center justify-end gap-3 pe-3 pt-3 border-b pb-3">
      <section className="w-1/3 relative">
        <Search
          size={18}
          className="absolute top-1/2 -translate-y-1/2 left-2 stroke-2"
        />
        <Input
          type="text"
          placeholder="Search Applications, companies, or roles...."
          id="Search-Id"
          className="h-10 absolute top-1/2 -translate-y-1/2 ps-9"
        />

        <Button className="absolute top-1/2 -translate-y-1/2 right-2.5 text-sm bg-[#f2f2f4] text-black rounded-sm">
          <kbd>&#x2318;</kbd>K
        </Button>
      </section>

      <Button
        variant="outline"
        className="h-10 w-10 cursor-pointer rounded-4xl"
      >
        <Bell className="!w-5 !h-5 stroke-2" />
      </Button>

      <section className="flex items-center gap-1 cursor-pointer">
        <Button
          variant="outline"
          className="h-10 w-10 cursor-pointer rounded-4xl !text-white bg-black hover:bg-black"
        >
          GS
        </Button>
        <ChevronDown className="!w-4" />
      </section>
    </header>
  );
};

export default Header;
