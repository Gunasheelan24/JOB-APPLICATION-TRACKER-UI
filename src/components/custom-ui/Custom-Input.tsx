import React from "react";
import { Label } from "../ui/label";
import { Input } from "../ui/input";

interface CustomInputProps extends React.ComponentProps<typeof Input> {
  labelText: string;
  labelClass: string;
  parentClass: string;
}

const CustomInput: React.FC<CustomInputProps> = ({
  labelText,
  labelClass,
  parentClass,
  id,
  ...inputProps
}) => {
  return (
    <main className={parentClass}>
      <Label htmlFor={id} className={labelClass}>
        {labelText}
      </Label>
      <Input id={labelText} {...inputProps} />
    </main>
  );
};

export default CustomInput;
