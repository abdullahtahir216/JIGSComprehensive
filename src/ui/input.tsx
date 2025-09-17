import React, { useState, useRef, useImperativeHandle } from "react";
import { cn } from "@/lib/utils";
import { Eye, EyeOff } from "lucide-react";
import { useTypingPlaceholder } from "@/hooks/useTypingPlaceholder";
import LabelText from "../components/shared/LabelText";

export type InputProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "placeholder"
> & {
  label?: string;
  labelClassName?: string;
  containerClassName?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  iconClassName?: string;
  required?: boolean;
  showPasswordToggle?: boolean;
  error?: boolean;
  errorMessage?: string;
  inputClassName?: string;
  focusClassName?: string;
  placeholder?: string | string[];
};

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      label,
      labelClassName,
      containerClassName,
      leftIcon,
      rightIcon,
      iconClassName,
      type = "text",
      required = false,
      showPasswordToggle = true,
      error = false,
      errorMessage,
      inputClassName,
      focusClassName = "ring-1 ring-ring ring-offset-1",
      placeholder,
      ...props
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = useState(false);
    const [isFocused, setIsFocused] = useState(false);
    const wrapperRef = useRef<HTMLDivElement>(null);
    const internalRef = useRef<HTMLInputElement>(null);

    useImperativeHandle(ref, () => internalRef.current as HTMLInputElement);

    const isPasswordField = type === "password";
    const shouldShowToggle = isPasswordField && showPasswordToggle;
    const inputType = isPasswordField && showPassword ? "text" : type;

    const typingValue = useTypingPlaceholder(
      Array.isArray(placeholder) && placeholder.length > 0 ? placeholder : []
    );

    const dynamicPlaceholder =
      Array.isArray(placeholder) && placeholder.length > 0
        ? typingValue
        : (placeholder as string);

    const togglePasswordVisibility = () => {
      setShowPassword(!showPassword);
    };

    const handleFocus = () => {
      setIsFocused(true);
    };

    const handleBlur = () => {
      setIsFocused(false);
    };

    return (
      <>
        <div className="flex flex-col">
          <div className={cn("w-full ", containerClassName)}>
            <LabelText className={labelClassName} required={required}>
              {label}
            </LabelText>
            <div
              ref={wrapperRef}
              className={cn(
                "flex items-center",
                "relative border rounded-md px-3 bg-background transition-all",
                " min-h-10 lg:min-h-12 ",
                isFocused && !error && focusClassName,
                className
              )}
            >
              {leftIcon && (
                <div
                  className={cn(
                    "absolute inset-y-0 left-0 pl-3 flex items-center",
                    isPasswordField ? "pointer-events-none" : "",
                    iconClassName
                  )}
                >
                  {leftIcon}
                </div>
              )}
              <input
                type={inputType}
                placeholder={dynamicPlaceholder}
                className={cn(
                  "h-full w-full bg-transparent focus:outline-none text-xs md:text-sm lg:text-base placeholder:!text-xs placeholder:lg:!text-sm",
                  "file:border-0 file:bg-transparent file:text-sm file:font-medium",
                  "placeholder:text-muted-foreground",
                  "disabled:cursor-not-allowed disabled:opacity-50",
                  "focus:placeholder-transparent",
                  leftIcon && "pl-10",
                  (rightIcon || shouldShowToggle) && "pr-10",
                  inputClassName
                )}
                autoComplete={
                  type === "password"
                    ? "current-password"
                    : type === "email"
                    ? "email"
                    : "off"
                }
                data-autofill-target="true"
                ref={internalRef} // ✅ You keep using internalRef
                onFocus={handleFocus}
                onBlur={handleBlur}
                {...props}
              />
              {shouldShowToggle ? (
                <button
                  type="button"
                  className={cn(
                    "absolute inset-y-0 right-0 pr-3 flex items-center",
                    iconClassName
                  )}
                  onClick={togglePasswordVisibility}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="size-4 lg:size-6 text-muted-foreground" />
                  ) : (
                    <Eye className="size-4 lg:size-6 text-muted-foreground" />
                  )}
                </button>
              ) : rightIcon ? (
                <div
                  className={cn(
                    "absolute inset-y-0 right-0 pr-3 flex items-center",
                    iconClassName
                  )}
                >
                  {rightIcon}
                </div>
              ) : null}
            </div>
          </div>
          {error && errorMessage && (
            <p className="text-xs md:text-sm text-error lg:text-base">
              {errorMessage}
            </p>
          )}
        </div>
      </>
    );
  }
);

Input.displayName = "Input";

export { Input };
