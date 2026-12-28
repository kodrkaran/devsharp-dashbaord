import { Check, ChevronDown } from "lucide-react";
import { useState } from "react";
import CustomPopover from "./CustomPopover";
import CustomTextInput from "./CustomTextInput";

const palette = [
  "#F0643D",
  "#171717",
  "#49A785",
  "#E9AA48",
  "#DE6262",
  "#6274D6",
  "#7A58B5",
  "#FFFFFF",
];

type CustomColorPickerProps = {
  value?: string;
  defaultValue?: string;
  onValueChange?: (color: string) => void;
  disabled?: boolean;
};

export default function CustomColorPicker({
  value,
  defaultValue = "#F0643D",
  onValueChange,
  disabled,
}: CustomColorPickerProps) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const color = value ?? internalValue;

  const update = (next: string) => {
    if (!/^#[0-9a-f]{6}$/i.test(next)) return;
    setInternalValue(next);
    onValueChange?.(next);
  };

  return (
    <CustomPopover
      open={open}
      onOpenChange={setOpen}
      className="color-popover"
      trigger={
        <button type="button" className="custom-select-trigger color-trigger" disabled={disabled} aria-label={`Selected color ${color}`} aria-expanded={open}>
          <span className="color-swatch" style={{ backgroundColor: color }} />
          <span>{color.toUpperCase()}</span>
          <ChevronDown size={15} />
        </button>
      }
    >
      <div className="color-palette" role="listbox" aria-label="Color options">
        {palette.map((option) => (
          <button type="button" role="option" aria-selected={color.toLowerCase() === option.toLowerCase()} className={`palette-swatch ${color.toLowerCase() === option.toLowerCase() ? "selected" : ""}`} style={{ backgroundColor: option }} key={option} onClick={() => update(option)} aria-label={option}>
            {color.toLowerCase() === option.toLowerCase() && <Check size={14} />}
          </button>
        ))}
      </div>
      <label className="color-hex-input">
        Custom hex
        <CustomTextInput value={color} onChange={(event) => update(event.target.value)} />
      </label>
    </CustomPopover>
  );
}
