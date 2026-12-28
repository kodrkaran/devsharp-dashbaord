import { Clock3, X } from "lucide-react";
import { useMemo, useState } from "react";
import CustomPopover from "./CustomPopover";
import CustomTextInput from "./CustomTextInput";

type TimePickerProps = {
  value?: string | null;
  defaultValue?: string;
  onValueChange?: (time: string | undefined) => void;
  minuteStep?: number;
  disabled?: boolean;
  placeholder?: string;
};

function parseTime(value: string | undefined) {
  const match = value?.match(/^(\d{1,2}):(\d{2})\s?(AM|PM)$/i);
  if (!match) return { hour: "09", minute: "00", period: "AM" };
  return { hour: match[1].padStart(2, "0"), minute: match[2], period: match[3].toUpperCase() };
}

export default function TimePicker({
  value,
  defaultValue,
  onValueChange,
  minuteStep = 5,
  disabled,
  placeholder = "Select time",
}: TimePickerProps) {
  const [internalValue, setInternalValue] = useState(defaultValue ?? "");
  const [open, setOpen] = useState(false);
  const currentValue = value === undefined ? internalValue : value ?? "";
  const parsed = parseTime(currentValue || undefined);
  const hours = useMemo(() => Array.from({ length: 12 }, (_, index) => String(index + 1).padStart(2, "0")), []);
  const minutes = useMemo(
    () => Array.from({ length: Math.ceil(60 / minuteStep) }, (_, index) => String(index * minuteStep).padStart(2, "0")),
    [minuteStep],
  );

  const update = (next: { hour: string; minute: string; period: string }) => {
    const formatted = `${next.hour}:${next.minute} ${next.period}`;
    setInternalValue(formatted);
    onValueChange?.(formatted);
  };

  const handleTextChange = (text: string) => {
    setInternalValue(text);
    if (/^(0?[1-9]|1[0-2]):[0-5]\d\s?(AM|PM)$/i.test(text)) {
      onValueChange?.(text.toUpperCase());
    }
  };

  return (
    <CustomPopover
      open={open}
      onOpenChange={setOpen}
      className="time-popover"
      trigger={
        <button type="button" className="custom-date-trigger" disabled={disabled} aria-haspopup="dialog" aria-expanded={open}>
          <Clock3 size={16} /><span>{currentValue || placeholder}</span>
        </button>
      }
    >
      <div className="time-picker">
        <div className="time-input-row">
          <CustomTextInput
            value={currentValue}
            onChange={(event) => handleTextChange(event.target.value)}
            placeholder="09:30 AM"
            aria-label="Enter time"
          />
          {currentValue && <button type="button" className="control-icon-button" onClick={() => { setInternalValue(""); onValueChange?.(undefined); }} aria-label="Clear time"><X size={14} /></button>}
        </div>
        <div className="time-parts">
          <div className="time-option-column" role="listbox" aria-label="Hour">
            {hours.map((hour) => <button type="button" role="option" aria-selected={parsed.hour === hour} className={parsed.hour === hour ? "selected" : ""} key={hour} onClick={() => update({ ...parsed, hour })}>{hour}</button>)}
          </div>
          <div className="time-option-column minutes" role="listbox" aria-label="Minute">
            {minutes.map((minute) => <button type="button" role="option" aria-selected={parsed.minute === minute} className={parsed.minute === minute ? "selected" : ""} key={minute} onClick={() => update({ ...parsed, minute })}>{minute}</button>)}
          </div>
          <div className="time-period">
            {["AM", "PM"].map((period) => <button type="button" aria-pressed={parsed.period === period} className={parsed.period === period ? "selected" : ""} key={period} onClick={() => update({ ...parsed, period })}>{period}</button>)}
          </div>
        </div>
      </div>
    </CustomPopover>
  );
}
