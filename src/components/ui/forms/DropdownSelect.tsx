import { useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent, ReactNode } from "react";
import { Check, ChevronDown } from "lucide-react";

interface DropdownOption {
  value: string;
  label: string;
}

interface DropdownSelectProps {
  options: readonly DropdownOption[];
  value: string;
  onChange: (value: string) => void;
  prefix?: string;
  leftIcon?: ReactNode;
  placeholder?: string;
  ariaLabel?: string;
  disabled?: boolean;
}

export const DropdownSelect = ({
  options,
  value,
  onChange,
  prefix,
  leftIcon,
  placeholder = "Seleccionar",
  ariaLabel = "Seleccionar opción",
  disabled = false,
}: DropdownSelectProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listId = useId();

  const selectedIndex = options.findIndex((option) => option.value === value);

  const selectedOption = options[selectedIndex];
  const selectedLabel = selectedOption?.label ?? placeholder;
  const isDisabled = disabled || options.length === 0;

  useEffect(() => {
    if (!isOpen) return;

    const handleOutsideClick = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !containerRef.current?.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const activeOption = document.getElementById(`${listId}-${activeIndex}`);

    activeOption?.scrollIntoView({ block: "nearest" });
  }, [isOpen, activeIndex, listId]);

  const openDropdown = () => {
    if (isDisabled) return;

    setActiveIndex(Math.max(selectedIndex, 0));
    setIsOpen(true);
  };

  const handleToggle = () => {
    if (isOpen) {
      setIsOpen(false);
      return;
    }

    openDropdown();
  };

  const handleSelect = (optionValue: string) => {
    onChange(optionValue);
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (isDisabled) return;

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();

        if (!isOpen) {
          openDropdown();
          return;
        }

        setActiveIndex((current) => Math.min(current + 1, options.length - 1));
        break;

      case "ArrowUp":
        event.preventDefault();

        if (!isOpen) {
          openDropdown();
          return;
        }

        setActiveIndex((current) => Math.max(current - 1, 0));
        break;

      case "Home":
        if (!isOpen) return;

        event.preventDefault();
        setActiveIndex(0);
        break;

      case "End":
        if (!isOpen) return;

        event.preventDefault();
        setActiveIndex(options.length - 1);
        break;

      case "Enter":
      case " ":
        event.preventDefault();

        if (!isOpen) {
          openDropdown();
          return;
        }

        if (options[activeIndex]) {
          handleSelect(options[activeIndex].value);
        }
        break;

      case "Escape":
        if (!isOpen) return;

        event.preventDefault();
        event.stopPropagation();
        setIsOpen(false);
        break;

      case "Tab":
        setIsOpen(false);
        break;
    }
  };

  const activeOptionId = isOpen ? `${listId}-${activeIndex}` : undefined;

  return (
    <div
      ref={containerRef}
      className="ui-dropdown-select"
      data-open={isOpen}
      data-disabled={isDisabled}
    >
      <button
        ref={triggerRef}
        type="button"
        role="combobox"
        className="ui-dropdown-trigger"
        aria-label={`${ariaLabel}: ${selectedLabel}`}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-controls={isOpen ? listId : undefined}
        aria-activedescendant={activeOptionId}
        disabled={isDisabled}
        onClick={handleToggle}
        onKeyDown={handleKeyDown}
        onBlur={() => setIsOpen(false)}
      >
        {leftIcon && (
          <span className="ui-dropdown-left-icon" aria-hidden="true">
            {leftIcon}
          </span>
        )}

        {prefix && <span className="ui-dropdown-prefix">{prefix}</span>}

        <span className="ui-dropdown-value">{selectedLabel}</span>

        <ChevronDown
          size={18}
          className="ui-dropdown-chevron"
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <ul
          id={listId}
          role="listbox"
          aria-label={ariaLabel}
          className="ui-dropdown-menu"
        >
          {options.map((option, index) => {
            const isSelected = option.value === value;
            const isActive = index === activeIndex;

            return (
              <li
                key={option.value}
                id={`${listId}-${index}`}
                role="option"
                aria-selected={isSelected}
                data-active={isActive}
                className="ui-dropdown-option"
                onMouseDown={(event) => event.preventDefault()}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => handleSelect(option.value)}
              >
                <span>{option.label}</span>

                {isSelected && (
                  <Check
                    size={16}
                    className="ui-dropdown-check"
                    aria-hidden="true"
                  />
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};
