import { Check, ChevronDown, Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import CustomPopover from "./CustomPopover";
import CustomTextInput from "./CustomTextInput";
import type { SelectOption } from "./CustomSelect";

type MultiSelectProps = {
  options: SelectOption[];
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (values: string[]) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  disabled?: boolean;
  className?: string;
};

export default function MultiSelect({
  options,
  value,
  defaultValue = [],
  onValueChange,
  placeholder = "Select people",
  searchPlaceholder = "Search people",
  disabled,
  className = "",
}: MultiSelectProps) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const selectedValues = value ?? internalValue;
  const selectedOptions = options.filter((option) => selectedValues.includes(option.value));
  const filtered = useMemo(
    () => options.filter((option) => option.label.toLowerCase().includes(query.toLowerCase())),
    [options, query],
  );

  const update = (next: string[]) => {
    setInternalValue(next);
    onValueChange?.(next);
  };

  const toggle = (option: SelectOption) => {
    if (option.disabled) return;
    update(selectedValues.includes(option.value)
      ? selectedValues.filter((item) => item !== option.value)
      : [...selectedValues, option.value]);
  };

  return (
    <div className="multi-select-wrap">
      {selectedOptions.length > 0 && (
        <div className="selected-chips">
          {selectedOptions.map((option) => (
            <span className="selected-chip" key={option.value}>
              {option.avatar && <span className="chip-avatar">{option.avatar}</span>}
              {option.label}
              <button
                type="button"
                aria-label={`Remove ${option.label}`}
                onClick={() => toggle(option)}
              >
                <X size={12} />
              </button>
            </span>
          ))}
        </div>
      )}
      <CustomPopover
        open={open}
        onOpenChange={(nextOpen) => {
          setOpen(nextOpen);
          if (!nextOpen) setQuery("");
        }}
        className="select-popover multi-select-popover"
        trigger={
          <button
            type="button"
            className={`custom-select-trigger ${className}`}
            disabled={disabled}
            aria-haspopup="listbox"
            aria-expanded={open}
          >
            <span>{selectedValues.length ? `${selectedValues.length} selected` : placeholder}</span>
            <ChevronDown size={16} />
          </button>
        }
      >
        <div className="select-search">
          <Search size={15} />
          <CustomTextInput
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={searchPlaceholder}
            aria-label={searchPlaceholder}
          />
        </div>
        <div className="multi-select-actions">
          <button type="button" onClick={() => update(options.filter((option) => !option.disabled).map((option) => option.value))}>Select all</button>
          <button type="button" onClick={() => update([])}>Clear all</button>
        </div>
        <div className="custom-option-list" role="listbox" aria-multiselectable="true">
          {filtered.length ? filtered.map((option) => {
            const selected = selectedValues.includes(option.value);
            return (
              <button
                type="button"
                role="option"
                aria-selected={selected}
                className="custom-option"
                key={option.value}
                disabled={option.disabled}
                onClick={() => toggle(option)}
              >
                <span className={`option-checkbox ${selected ? "checked" : ""}`}>{selected && <Check size={12} />}</span>
                {option.avatar && <span className="select-avatar">{option.avatar}</span>}
                <span className="select-item-copy">
                  <strong>{option.label}</strong>
                  {option.role && <small>{option.role}</small>}
                </span>
              </button>
            );
          }) : <p className="select-empty">No matching options</p>}
        </div>
      </CustomPopover>
    </div>
  );
}
