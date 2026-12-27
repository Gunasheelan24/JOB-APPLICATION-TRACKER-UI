import React from "react";
import { Button } from "../ui/button";

interface CustomButtonType {
  children: React.ReactNode;
  buttonProps: React.ComponentProps<typeof Button>;
}

const CustomButton: React.FC<CustomButtonType> = ({ buttonProps, children }) => {
  return (
    <>
      <Button variant={buttonProps.variant} {...buttonProps}>
        {children}
      </Button>
    </>
  );
};

export default CustomButton;
