import React from "react";
import CustomButton from "../../../components/custom-ui/custom-button";
import { Link } from "react-router-dom";

interface SectionHeaderProps {
  title: string;
  label: string;
  buttonClass: string;
  children: React.ReactNode;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ label, title, buttonClass, children }) => {
  return (
    <>
      <section className="flex items-center justify-between">
        <div>
          <h1 className="font-semibold text-xl">{title}</h1>
          {label && <h5 className="text-sm text-muted-foreground mt-1">{label}</h5>}
        </div>
        <Link className="flex items-center" to="/ApplyFlow/add-application">
          <CustomButton
            buttonProps={{
              className: buttonClass,
            }}
          >
            {children}
          </CustomButton>
        </Link>
      </section>
    </>
  );
};

export default SectionHeader;
