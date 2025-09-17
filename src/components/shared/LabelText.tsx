import { cn } from "@/lib/utils";
import React from "react";

type PropsType = {
  children: React.ReactNode;
  className?: string;
  required?: boolean;
  htmlFor?: string;
};

const LabelText: React.FC<PropsType> = (props) => {
  const { children, className, required, htmlFor } = props;

  return (
    <label
      htmlFor={htmlFor ? htmlFor : "label-text"}
      className={cn(
        "block text-xs md:text-sm lg:text-base font-medium mb-1 text-caption",
        className
      )}
    >
      {children}
      {required && <span className="text-error"> *</span>}
    </label>
  );
};

export default LabelText;
