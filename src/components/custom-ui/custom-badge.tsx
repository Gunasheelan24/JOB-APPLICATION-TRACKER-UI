import type { ComponentProps } from "react";
import { Badge } from "../ui/badge";

interface CustomBadgeProps extends ComponentProps<typeof Badge> {
  text: string;
}

const CustomBadge = ({ text, ...props }: CustomBadgeProps) => {
  return <Badge {...props}>{text}</Badge>;
};

export default CustomBadge;
