import { CalendarDays, X } from "lucide-react";
import { format } from "date-fns";
import { useState } from "react";
import { DayPicker } from "react-day-picker";
import CustomPopover from "./CustomPopover";

type DatePickerProps = {
  value?: Date | null;
  defaultValue?: Date;
  onValueChange?: (date: Date | undefined) => void;
  minDate?: Date;
  maxDate?: Date;
  disabledDates?: (date: Date) => boolean;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
};

export default function DatePicker({
  value,
  defaultValue,
  onValueChange,
  minDate,
  maxDate,
  disabledDates,
  placeholder = "Select date",
  disabled,
  className = "",
}: DatePickerProps) {
  const [uncontrolledValue, setUncontrolledValue] = useState<Date | undefined>(defaultValue);
  const [open, setOpen] = useState(false);
  const selected = value === undefined ? uncontrolledValue : value ?? undefined;
  const disabledMatchers = [
    ...(minDate ? [{ before: minDate }] : []),
    ...(maxDate ? [{ after: maxDate }] : []),
    ...(disabledDates ? [disabledDates] : []),
  ];

  const update = (date: Date | undefined) => {
    setUncontrolledValue(date);
    onValueChange?.(date);
    if (date) setOpen(false);
  };

  return (
    <CustomPopover
      open={open}
      onOpenChange={setOpen}
      className="date-popover"
      trigger={
        <button
          type="button"
          className={`custom-date-trigger ${className}`}
          disabled={disabled}
          aria-haspopup="dialog"
          aria-expanded={open}
        >
          <CalendarDays size={16} />
          <span>{selected ? format(selected, "PPP") : placeholder}</span>
        </button>
      }
    >
      <div className="date-picker-actions">
        <strong>Choose a date</strong>
        <div>
          <button type="button" onClick={() => update(new Date())}>Today</button>
          {selected && <button type="button" onClick={() => update(undefined)} aria-label="Clear date"><X size={14} /></button>}
        </div>
      </div>
      <DayPicker
        mode="single"
        selected={selected}
        onSelect={update}
        disabled={disabledMatchers}
        showOutsideDays
        className="premium-day-picker"
      />
    </CustomPopover>
  );
}
