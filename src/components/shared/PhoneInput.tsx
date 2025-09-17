import React, { useState, useEffect, useRef } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Input } from "@/ui/input";
import { defaultCountries } from "@/lib/static";

type Country = {
  code: string;
  dialCode: string;
  flag?: string;
  validLength: number[];
  placeholder?: string;
};

type PhoneInputProps = {
  allowedCountries?: Country[];
  showFlags?: boolean;
  defaultCountry?: string;
  className?: string;
  fullWidth?: boolean;
  heightClass?: string;
  onChange: (value: string) => void;
  label?: string;
  required?: boolean;
  value?: string;
  error?: boolean;
  errorMessage?: string;
  onBlur?: () => void;
};

const PhoneInput: React.FC<PhoneInputProps> = ({
  allowedCountries,
  showFlags = false,
  defaultCountry = "",
  className = "",
  onChange,
  label,
  required,
  value = "",
  error = false,
  errorMessage = "",
  onBlur,
}) => {
  const countryList =
    allowedCountries && allowedCountries.length > 0
      ? allowedCountries
      : defaultCountries;

  const [selectedCountry, setSelectedCountry] = useState<Country>(
    countryList.find((c) => c.code === defaultCountry) || countryList[0]
  );

  const [string, setString] = useState("");
  const [internalError, setInternalError] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);

  const formatNumberForDisplay = (digits: string, countryCode: string) => {
    if (countryCode === "PK") {
      if (digits.length > 3) {
        return `${digits.slice(0, 3)}-${digits.slice(3, 10)}`;
      }
    } else if (countryCode === "US" || countryCode === "CA") {
      if (digits.length > 3 && digits.length <= 6) {
        return `${digits.slice(0, 3)}-${digits.slice(3)}`;
      } else if (digits.length > 6) {
        return `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(
          6,
          10
        )}`;
      }
    }
    return digits;
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };

    if (dropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropdownOpen]);

  useEffect(() => {
    if (value) {
      const matchingCountry = countryList.find((country) =>
        value.startsWith(country.dialCode)
      );

      if (matchingCountry) {
        setSelectedCountry(matchingCountry);

        const numberPart = value.substring(matchingCountry.dialCode.length);
        const digitsOnly = numberPart.replace(/\D/g, "");

        const fNum: string = formatNumberForDisplay(
          digitsOnly,
          matchingCountry.code
        );
        setString(fNum);
      } else {
        const digitsOnly = value.replace(/\D/g, "");
        setString(formatNumberForDisplay(digitsOnly, selectedCountry.code));
      }
    } else {
      setString("");
    }
  }, [value, countryList, selectedCountry.code]);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.target;
    const rawValue = input.value;
    const rawCursor = input.selectionStart ?? 0;

    const digitsOnly = rawValue.replace(/\D/g, "");
    const formatted = formatNumberForDisplay(digitsOnly, selectedCountry.code);
    let newCursor = rawCursor;

    const digitsBeforeCursor = rawValue
      .slice(0, rawCursor)
      .replace(/\D/g, "").length;

    let digitCount = 0;
    for (let i = 0; i < formatted.length; i++) {
      if (/\d/.test(formatted[i])) {
        digitCount++;
      }
      if (digitCount === digitsBeforeCursor) {
        newCursor = i + 1;
        break;
      }
    }

    setString(formatted);
    onChange(`${selectedCountry.dialCode} ${formatted}`);

    requestAnimationFrame(() => {
      if (inputRef.current) {
        inputRef.current.setSelectionRange(newCursor, newCursor);
      }
    });
  };

  const handleCountryChange = (code: string) => {
    const newCountry = countryList.find((c) => c.code === code);
    if (!newCountry) return;
    setSelectedCountry(newCountry);
    setString("");
    setInternalError("");
    onChange(newCountry.dialCode);
  };

  const hasError = error || !!errorMessage || !!internalError;
  const displayErrorMessage = errorMessage || internalError;

  return (
    <div className="w-full">
      <Input
        type="text"
        label={label}
        placeholder={selectedCountry.placeholder || "____-____-______"}
        required={required}
        onBlur={onBlur}
        value={string}
        ref={inputRef}
        maxLength={Math.max(...selectedCountry.validLength)}
        onChange={handleInputChange}
        containerClassName={`w-full ${className}`}
        inputClassName="sm:text-xs md:text-sm pl-20"
        error={hasError}
        errorMessage={displayErrorMessage}
        leftIcon={
          <div className="relative" ref={dropdownRef}>
            <div
              className="flex items-center cursor-pointer"
              onClick={() => setDropdownOpen(!dropdownOpen)}
            >
              {showFlags && (
                <img
                  src={selectedCountry.flag}
                  alt={selectedCountry.code}
                  className="w-5 h-4 mr-2"
                />
              )}
              <span className="text-xs md:text-sm text-gray">
                {selectedCountry.dialCode}
              </span>
              <span className="text-gray-500 text-xs ml-1">
                {dropdownOpen ? (
                  <ChevronUp className="size-4" strokeWidth={0.75} />
                ) : (
                  <ChevronDown className="size-4" strokeWidth={0.75} />
                )}
              </span>
            </div>

            {dropdownOpen && (
              <ul className="absolute z-999 bg-white border border-gray-300 rounded mt-2 w-20 max-h-40 overflow-y-auto shadow-lg top-full">
                {countryList.map((country) => (
                  <li
                    key={country.code}
                    className="flex items-center px-3 py-2 cursor-pointer text-gray"
                    onClick={() => {
                      handleCountryChange(country.code);
                      setDropdownOpen(false);
                    }}
                  >
                    {showFlags && (
                      <img
                        src={country.flag}
                        alt={country.code}
                        className="w-5 h-4 mr-2"
                      />
                    )}
                    <span className="text-xs">{country.dialCode}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        }
      />
    </div>
  );
};

export default PhoneInput;
