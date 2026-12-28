import { Check, ChevronDown, Search } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import CustomPopover from "./CustomPopover";
import CustomTextInput from "./CustomTextInput";
import type { SelectOption } from "./CustomSelect";

type SearchableSelectProps = {
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  disabled?: boolean;
  className?: string;
};

export default function SearchableSelect({
  options,
  value,
  defaultValue,
  onValueChange,
  placeholder = "Choose an option",
  searchPlaceholder = "Search options",
  disabled,
  className = "",
}: SearchableSelectProps) {
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue ?? "");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const searchRef = useRef<HTMLInputElement>(null);
  const currentValue = value ?? uncontrolledValue;
  const selected = options.find((option) => option.value === currentValue);
  const filtered = useMemo(
    () => options.filter((option) => option.label.toLowerCase().includes(query.toLowerCase())),
    [options, query],
  );

  const choose = (option: SelectOption) => {
    if (option.disabled) return;
    setUncontrolledValue(option.value);
    onValueChange?.(option.value);
    setQuery("");
    setOpen(false);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (filtered.length === 0) return;
      const direction = event.key === "ArrowDown" ? 1 : -1;
      setActiveIndex((index) => (index + direction + filtered.length) % filtered.length);
    }
    if (event.key === "Enter" && filtered[activeIndex]) {
      event.preventDefault();
      choose(filtered[activeIndex]);
    }
  };

  return (
    <CustomPopover
      open={open}
      onOpenChange={(nextOpen) => {
        setOpen(nextOpen);
        if (nextOpen) requestAnimationFrame(() => searchRef.current?.focus());
        else setQuery("");
      }}
      className="select-popover"
      trigger={
        <button
          type="button"
          className={`custom-select-trigger ${className}`}
          disabled={disabled}
          aria-haspopup="listbox"
          aria-expanded={open}
        >
          <span>{selected?.label ?? placeholder}</span>
          <ChevronDown size={16} />
        </button>
      }
    >
      <div className="select-search">
        <Search size={15} />
        <CustomTextInput
          ref={searchRef}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActiveIndex(0);
          }}
          onKeyDown={handleKeyDown}
          placeholder={searchPlaceholder}
          role="combobox"
          aria-expanded={open}
          aria-controls="searchable-select-options"
          aria-activedescendant={filtered[activeIndex] ? `option-${filtered[activeIndex].value}` : undefined}
        />
      </div>
      <div id="searchable-select-options" className="custom-option-list" role="listbox">
        {filtered.length ? filtered.map((option, index) => (
          <button
            type="button"
            role="option"
            id={`option-${option.value}`}
            aria-selected={option.value === currentValue}
            className={`custom-option ${index === activeIndex ? "keyboard-active" : ""}`}
            key={option.value}
            disabled={option.disabled}
            onMouseEnter={() => setActiveIndex(index)}
            onClick={() => choose(option)}
          >
            {option.avatar && <span className="select-avatar">{option.avatar}</span>}
            <span className="select-item-copy">
              <strong>{option.label}</strong>
              {option.role && <small>{option.role}</small>}
              {option.description && <small>{option.description}</small>}
            </span>
            {option.value === currentValue && <Check size={15} className="select-check-icon" />}
          </button>
        )) : <p className="select-empty">No matching options</p>}
      </div>
    </CustomPopover>
  );
}
