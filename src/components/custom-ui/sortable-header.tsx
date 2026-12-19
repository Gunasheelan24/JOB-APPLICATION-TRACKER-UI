import React from "react";
import { ArrowDownAZ, ArrowDownUp, ArrowUpAZ } from "lucide-react";

interface CustomSortableHeaderProps {
  lable: string;
  direction: "asc" | "desc" | false;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

const SortableHeader: React.FC<CustomSortableHeaderProps> = ({
  lable,
  direction,
  onClick,
  ...props
}) => {
  return (
    <main
      onClick={onClick}
      className="flex items-center justify-center gap-1 select-none cursor-pointer"
    >
      <p {...props}>{lable}</p>

      {direction == "asc" ? (
        <ArrowUpAZ size="16" />
      ) : direction == "desc" ? (
        <ArrowDownAZ size="16" />
      ) : (
        <ArrowDownUp size="16" />
      )}
    </main>
  );
};

export default SortableHeader;
