import { LoaderCircle } from "lucide-react";

import type { ComponentPropsWithoutRef, CSSProperties, ReactNode } from "react";

type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "danger"
  | "inverse";

type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ComponentPropsWithoutRef<"button"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  isLoading?: boolean;
  loadingText?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  backgroundColor?: string;
  textColor?: string;
  hoverColor?: string;
}

export function Button({
  variant = "primary",
  size = "md",
  fullWidth = false,
  isLoading = false,
  loadingText,
  leftIcon,
  rightIcon,
  backgroundColor,
  textColor,
  hoverColor,
  className,
  children,
  disabled,
  style,
  type = "button",
  ...props
}: ButtonProps) {
  const buttonStyle = {
    ...style,
    ...(backgroundColor && {
      "--button-background": backgroundColor,
    }),
    ...(textColor && {
      "--button-text": textColor,
    }),
    ...(hoverColor && {
      "--button-hover": hoverColor,
    }),
  } as CSSProperties;

  return (
    <button
      {...props}
      type={type}
      className={["ui-button", className].filter(Boolean).join(" ")}
      data-variant={variant}
      data-size={size}
      data-full-width={fullWidth}
      data-loading={isLoading}
      disabled={disabled || isLoading}
      aria-busy={isLoading}
      style={buttonStyle}
    >
      {isLoading ? (
        <LoaderCircle className="ui-button-spinner" aria-hidden="true" />
      ) : (
        leftIcon && (
          <span className="ui-button-icon" aria-hidden="true">
            {leftIcon}
          </span>
        )
      )}

      <span className="ui-button-label">
        {isLoading && loadingText ? loadingText : children}
      </span>

      {!isLoading && rightIcon && (
        <span className="ui-button-icon" aria-hidden="true">
          {rightIcon}
        </span>
      )}
    </button>
  );
}
