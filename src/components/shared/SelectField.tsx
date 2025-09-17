import { ChevronDown } from "lucide-react";

type PropsType = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
  placeholder: string;
  required?: boolean;
  className?: string;
};
const SelectField: React.FC<PropsType> = ({
  label,
  value,
  onChange,
  options = [],
  placeholder = "Select",
  required = false,
  className = "",
  ...props
}) => {
  return (
    <div className={className}>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label} {required && "*"}
      </label>
      <div className="relative">
        <select
          className={`w-full appearance-none bg-white border border-gray-300 rounded-md px-3 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            !value ? "text-gray-400" : "text-gray-900"
          }`}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
          {...props}
        >
          <option value="">{placeholder}</option>
          {options.map((option, index) => (
            <option key={index} value={option} className="text-gray-900">
              {option}
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
      </div>
    </div>
  );
};

export default SelectField;
