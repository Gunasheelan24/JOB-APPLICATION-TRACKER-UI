import React from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import { Button } from "../../../components/ui/button";

interface SectionHeaderProps {
  title: string;
  label: string;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ label, title }) => {
  return (
    <>
      <section className="flex items-center justify-between">
        <div>
          <h1 className="font-semibold text-xl">{title}</h1>
          <h5 className="text-sm text-muted-foreground mt-1">{label}</h5>
        </div>
        <Link className="flex items-center" to="/ApplyFlow/add-application">
          <Button className="bg-secondary text-white hover:bg-blue-500 hover:text-white py-5">
            <Plus />
            Add Application
          </Button>
        </Link>
      </section>
    </>
  );
};

export default SectionHeader;
