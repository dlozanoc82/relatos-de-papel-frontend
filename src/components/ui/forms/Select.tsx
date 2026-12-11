import { useId } from "react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { ChevronDown } from "lucide-react";

interface SelectOption {
  label: string;
  value: string;
  disabled?: boolean;
}

interface SelectProps extends Omit<ComponentPropsWithoutRef<"select">, "size"> {
  options: readonly SelectOption[];
  label?: string;
  description?: string;
  error?: string;
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  placeholder?: string;
  prefix?: string;
  leftIcon?: ReactNode;
}

export function Select({
  options,
  label,
  description,
  error,
  size = "md",
  fullWidth = true,
  placeholder,
  prefix,
  leftIcon,
  id,
  disabled,
  required,
  className,
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
  ...props
}: SelectProps) {
  const generatedId = useId();
  const selectId = id ?? generatedId;
  const descriptionId = `${selectId}-description`;
  const errorId = `${selectId}-error`;

  const describedBy =
    [ariaDescribedBy, description && descriptionId, error && errorId]
      .filter(Boolean)
      .join(" ") || undefined;

  const isInvalid =
    Boolean(error) || ariaInvalid === true || ariaInvalid === "true";

  return (
    <div
      className="ui-select-field"
      data-full-width={fullWidth}
      data-disabled={disabled}
    >
      {label && (
        <label htmlFor={selectId} className="ui-form-label">
          {label}
          {required && <span className="ui-form-required"> *</span>}
        </label>
      )}

      <div
        className="ui-select-control"
        data-size={size}
        data-invalid={isInvalid}
        data-disabled={disabled}
      >
        {leftIcon && (
          <span className="ui-select-left-icon" aria-hidden="true">
            {leftIcon}
          </span>
        )}

        {prefix && (
          <span className="ui-select-prefix" aria-hidden="true">
            {prefix}
          </span>
        )}

        <select
          {...props}
          id={selectId}
          className={`ui-select${className ? ` ${className}` : ""}`}
          disabled={disabled}
          required={required}
          aria-invalid={isInvalid || undefined}
          aria-describedby={describedBy}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}

          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
              disabled={option.disabled}
            >
              {option.label}
            </option>
          ))}
        </select>

        <ChevronDown size={18} className="ui-select-icon" aria-hidden="true" />
      </div>

      {description && (
        <p id={descriptionId} className="ui-form-description">
          {description}
        </p>
      )}

      {error && (
        <p id={errorId} className="ui-form-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
