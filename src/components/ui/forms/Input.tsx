import { useId } from "react";

import type { ComponentPropsWithoutRef, CSSProperties, ReactNode } from "react";

type InputVariant = "default" | "filled" | "ghost" | "inverse";
type InputSize = "sm" | "md" | "lg";

interface InputProps extends Omit<ComponentPropsWithoutRef<"input">, "size"> {
  variant?: InputVariant;
  size?: InputSize;
  label?: string;
  description?: string;
  error?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  fullWidth?: boolean;
  placeholderColor?: string;
}

export function Input({
  variant = "default",
  size = "md",
  label,
  description,
  error,
  leftIcon,
  rightIcon,
  fullWidth = true,
  placeholderColor,
  className,
  id,
  style,
  disabled,
  required,
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  const descriptionId = `${inputId}-description`;
  const errorId = `${inputId}-error`;

  const describedBy =
    [
      ariaDescribedBy,
      description ? descriptionId : undefined,
      error ? errorId : undefined,
    ]
      .filter(Boolean)
      .join(" ") || undefined;

  const inputStyle = {
    ...style,
    ...(placeholderColor && {
      "--input-placeholder": placeholderColor,
    }),
  } as CSSProperties;

  return (
    <div
      className="ui-input-field"
      data-full-width={fullWidth}
      data-disabled={disabled}
    >
      {label && (
        <label htmlFor={inputId} className="ui-form-label">
          {label}

          {required && (
            <span className="ui-form-required" aria-hidden="true">
              {" *"}
            </span>
          )}
        </label>
      )}

      <div
        className="ui-input-control"
        data-variant={variant}
        data-size={size}
        data-invalid={
          Boolean(error) || ariaInvalid === true || ariaInvalid === "true"
        }
        data-disabled={disabled}
      >
        {leftIcon && (
          <span className="ui-input-icon" aria-hidden="true">
            {leftIcon}
          </span>
        )}

        <input
          {...props}
          id={inputId}
          className={["ui-input", className].filter(Boolean).join(" ")}
          style={inputStyle}
          disabled={disabled}
          required={required}
          aria-invalid={error ? true : ariaInvalid}
          aria-describedby={describedBy}
        />

        {rightIcon && <span className="ui-input-icon">{rightIcon}</span>}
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
