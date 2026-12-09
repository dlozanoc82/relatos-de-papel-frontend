import { useId } from "react";
import { Check } from "lucide-react";

import type { ComponentPropsWithoutRef, CSSProperties, ReactNode } from "react";

type CheckboxVariant = "default" | "inverse";
type CheckboxSize = "sm" | "md" | "lg";

interface CheckboxProps extends Omit<
  ComponentPropsWithoutRef<"input">,
  "type" | "size"
> {
  variant?: CheckboxVariant;
  size?: CheckboxSize;
  label?: ReactNode;
  description?: string;
  error?: string;
  checkedColor?: string;
  checkmarkColor?: string;
  labelColor?: string;
}

export function Checkbox({
  variant = "default",
  size = "md",
  label,
  description,
  error,
  checkedColor,
  checkmarkColor,
  labelColor,
  className,
  id,
  style,
  disabled,
  required,
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
  ...props
}: CheckboxProps) {
  const generatedId = useId();
  const checkboxId = id ?? generatedId;

  const descriptionId = `${checkboxId}-description`;
  const errorId = `${checkboxId}-error`;

  const describedBy =
    [
      ariaDescribedBy,
      description ? descriptionId : undefined,
      error ? errorId : undefined,
    ]
      .filter(Boolean)
      .join(" ") || undefined;

  const checkboxStyle = {
    ...style,
    ...(checkedColor && {
      "--checkbox-checked": checkedColor,
    }),
    ...(checkmarkColor && {
      "--checkbox-checkmark": checkmarkColor,
    }),
    ...(labelColor && {
      "--checkbox-label": labelColor,
    }),
  } as CSSProperties;

  return (
    <div
      className={["ui-checkbox-field", className].filter(Boolean).join(" ")}
      data-variant={variant}
      data-size={size}
      data-disabled={disabled}
      data-invalid={
        Boolean(error) || ariaInvalid === true || ariaInvalid === "true"
      }
      style={checkboxStyle}
    >
      <label htmlFor={checkboxId} className="ui-checkbox-control">
        <span className="ui-checkbox-box">
          <input
            {...props}
            id={checkboxId}
            type="checkbox"
            className="ui-checkbox-input"
            disabled={disabled}
            required={required}
            aria-invalid={error ? true : ariaInvalid}
            aria-describedby={describedBy}
          />

          <span className="ui-checkbox-indicator" aria-hidden="true">
            <Check className="ui-checkbox-checkmark" />
          </span>
        </span>

        {label != null && (
          <span className="ui-checkbox-label">
            {label}

            {required && (
              <span className="ui-form-required" aria-hidden="true">
                {" *"}
              </span>
            )}
          </span>
        )}
      </label>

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
