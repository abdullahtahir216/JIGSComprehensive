import React, { useState, useRef, useEffect, useCallback } from "react";
import { ChevronDown, ChevronUp, Search } from "lucide-react";

export interface SelectOption {
  label: string;
  value: string;
}

export interface AdvancedSelectFieldProps {
  options: SelectOption[];
  label?: string;
  placeholder?: string;
  value?: SelectOption | null;
  defaultValue?: SelectOption | null;
  onChange?: (selected: SelectOption | null) => void;
  onBlur?: () => void;
  required?: boolean;
  disabled?: boolean;
  error?: boolean;
  errorMessage?: string;
  className?: string;
  searchable?: boolean;
  loading?: boolean;
  renderOption?: (option: SelectOption) => React.ReactNode;
}

const AdvancedSelectField: React.FC<AdvancedSelectFieldProps> = ({
  options,
  label,
  placeholder = "Select",
  value,
  defaultValue = null,
  onChange,
  onBlur,
  required = false,
  disabled = false,
  error = false,
  errorMessage,
  className = "",
  searchable = true,
  loading = false,
  renderOption,
}) => {
  const [open, setOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [highlightedIndex, setHighlightedIndex] = useState(-1);

  // Internal state for uncontrolled component
  const [internalValue, setInternalValue] = useState<SelectOption | null>(
    defaultValue
  );

  // Use controlled or uncontrolled value
  const selected = value !== undefined ? value : internalValue;

  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const optionsRef = useRef<HTMLDivElement>(null);

  // Filter options based on search
  const filteredOptions = options.filter((option) =>
    option.label.toLowerCase().includes(searchValue.toLowerCase())
  );

  // Handle option selection
  const handleSelect = useCallback(
    (option: SelectOption) => {
      if (value === undefined) {
        setInternalValue(option);
      }
      onChange?.(option);
      setSearchValue("");
      setOpen(false);
      setHighlightedIndex(-1);
      onBlur?.();
    },
    [onChange, onBlur, value]
  );

  // Handle keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!open) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setOpen(true);
      }
      return;
    }

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setHighlightedIndex((prev) =>
          prev < filteredOptions.length - 1 ? prev + 1 : 0
        );
        break;
      case "ArrowUp":
        e.preventDefault();
        setHighlightedIndex((prev) =>
          prev > 0 ? prev - 1 : filteredOptions.length - 1
        );
        break;
      case "Enter":
        e.preventDefault();
        if (highlightedIndex >= 0 && filteredOptions[highlightedIndex]) {
          handleSelect(filteredOptions[highlightedIndex]);
        }
        break;
      case "Escape":
        e.preventDefault();
        setOpen(false);
        setSearchValue("");
        setHighlightedIndex(-1);
        break;
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
        setSearchValue("");
        setHighlightedIndex(-1);
        onBlur?.();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onBlur]);

  // Focus search input when dropdown opens
  useEffect(() => {
    if (open && searchable && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [open, searchable]);

  // Scroll highlighted option into view
  useEffect(() => {
    if (optionsRef.current && highlightedIndex >= 0) {
      const optionEl = optionsRef.current.children[
        highlightedIndex
      ] as HTMLElement;
      if (optionEl) {
        optionEl.scrollIntoView({ block: "nearest" });
      }
    }
  }, [highlightedIndex]);

  return (
    <div className={`relative w-full ${className}`} ref={containerRef}>
      {/* Label */}
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {label} {required && "*"}
        </label>
      )}

      {/* Main Select Button */}
      <div
        className={`
          relative w-full px-3 py-2 border rounded-md bg-white cursor-pointer
          transition-all duration-200 flex items-center justify-between
          ${
            disabled
              ? "bg-gray-100 cursor-not-allowed opacity-60"
              : "hover:border-gray-400"
          }
          ${error ? "border-red-500 ring-1 ring-red-500" : "border-gray-300"}
          ${open && !error ? "ring-2 ring-blue-500 border-blue-500" : ""}
        `}
        onClick={() => !disabled && setOpen(!open)}
        onKeyDown={handleKeyDown}
        tabIndex={disabled ? -1 : 0}
      >
        <span
          className={`flex-1 truncate text-left ${
            selected ? "text-gray-900" : "text-gray-400"
          }`}
        >
          {selected ? selected.label : placeholder}
        </span>

        {open ? (
          <ChevronUp className="w-4 h-4 text-gray-500 ml-2 flex-shrink-0" />
        ) : (
          <ChevronDown className="w-4 h-4 text-gray-500 ml-2 flex-shrink-0" />
        )}
      </div>

      {/* Dropdown */}
      {open && (
        <div className="absolute top-full left-0 right-0 z-50 mt-1 bg-white border border-gray-300 rounded-md shadow-lg">
          {/* Search Input */}
          {searchable && (
            <div className="p-2 border-b border-gray-200">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder="Search..."
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  value={searchValue}
                  onChange={(e) => {
                    setSearchValue(e.target.value);
                    setHighlightedIndex(-1);
                  }}
                  onKeyDown={handleKeyDown}
                />
              </div>
            </div>
          )}

          {/* Options List */}
          <div ref={optionsRef} className="max-h-60 overflow-y-auto">
            {loading ? (
              <div className="px-3 py-2 text-sm text-gray-500">Loading...</div>
            ) : filteredOptions.length > 0 ? (
              filteredOptions.map((option, index) => (
                <div
                  key={option.value}
                  className={`
                    px-3 py-2 cursor-pointer text-sm transition-colors
                    ${
                      selected?.value === option.value
                        ? "bg-blue-50 text-blue-900 font-medium"
                        : "text-gray-900 hover:bg-gray-50"
                    }
                    ${highlightedIndex === index ? "bg-gray-100" : ""}
                  `}
                  onClick={() => handleSelect(option)}
                  onMouseEnter={() => setHighlightedIndex(index)}
                >
                  {renderOption ? renderOption(option) : option.label}
                </div>
              ))
            ) : (
              <div className="px-3 py-2 text-sm text-gray-500">
                No options found
              </div>
            )}
          </div>
        </div>
      )}

      {/* Error Message */}
      {error && errorMessage && (
        <p className="text-sm text-red-600 mt-1">{errorMessage}</p>
      )}
    </div>
  );
};
export default AdvancedSelectField;
