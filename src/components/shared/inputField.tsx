import { Eye, EyeOff } from "lucide-react";
import React, { useState } from "react";

type PropsType = {
  label?: string;
  type?: string;
  placeholder: string;
  value?: string;
  showPasswordToggle?: boolean;
  onChange: (value: string) => void;
  required?: boolean;
  className?: string;
};

const InputField: React.FC<PropsType> = ({
  label,
  placeholder,
  value = "",
  type = "text",
  onChange,
  required = false,
  className = "",
  showPasswordToggle = false,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const inputType = showPasswordToggle
    ? showPassword
      ? "text"
      : "password"
    : type;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    console.log("Input value changed:", newValue);
    onChange(newValue);
  };

  return (
    <div className={`${className} relative flex-col flex`}>
      <label className="block text-xs md:text-sm font-medium text-gray-700 mb-1">
        {label} {required && "*"}
      </label>
      <input
        onChange={handleChange}
        type={inputType}
        placeholder={placeholder}
        className="w-full px-3 py-2 pr-10 text-xs md:text-sm  border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        value={value}
        required={required}
      />
      {showPasswordToggle && (
        <button
          type="button"
          className="absolute right-3 top-8  text-gray-500 hover:text-gray-700"
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? <EyeOff className="w-4" /> : <Eye className="w-4" />}
        </button>
      )}
    </div>
  );
};

export default InputField;
