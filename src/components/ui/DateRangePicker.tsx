import { CalendarDays, X } from "lucide-react";
import { format } from "date-fns";
import { useState } from "react";
import { DayPicker, type DateRange } from "react-day-picker";
import CustomPopover from "./CustomPopover";

type DateRangePickerProps = {
  value?: DateRange;
  defaultValue?: DateRange;
  onValueChange?: (range: DateRange | undefined) => void;
  minDate?: Date;
  maxDate?: Date;
  disabledDates?: (date: Date) => boolean;
  placeholder?: string;
  disabled?: boolean;
};

export default function DateRangePicker({
  value,
  defaultValue,
  onValueChange,
  minDate,
  maxDate,
  disabledDates,
  placeholder = "Select date range",
  disabled,
}: DateRangePickerProps) {
  const [internalRange, setInternalRange] = useState<DateRange | undefined>(defaultValue);
  const [open, setOpen] = useState(false);
  const range = value === undefined ? internalRange : value;
  const disabledMatchers = [
    ...(minDate ? [{ before: minDate }] : []),
    ...(maxDate ? [{ after: maxDate }] : []),
    ...(disabledDates ? [disabledDates] : []),
  ];

  const update = (next: DateRange | undefined) => {
    setInternalRange(next);
    onValueChange?.(next);
  };

  const label = range?.from
    ? `${format(range.from, "MMM d, yyyy")}${range.to ? ` – ${format(range.to, "MMM d, yyyy")}` : " – Select end"}`
    : placeholder;

  return (
    <CustomPopover
      open={open}
      onOpenChange={setOpen}
      className="date-popover"
      trigger={
        <button type="button" className="custom-date-trigger" disabled={disabled} aria-haspopup="dialog" aria-expanded={open}>
          <CalendarDays size={16} /><span>{label}</span>
        </button>
      }
    >
      <div className="date-picker-actions">
        <strong>Select date range</strong>
        <div>
          <button type="button" onClick={() => update({ from: new Date(), to: new Date() })}>Today</button>
          {range && <button type="button" onClick={() => update(undefined)} aria-label="Clear date range"><X size={14} /></button>}
        </div>
      </div>
      <DayPicker
        mode="range"
        selected={range}
        onSelect={update}
        disabled={disabledMatchers}
        numberOfMonths={2}
        showOutsideDays
        className="premium-day-picker range-day-picker"
      />
    </CustomPopover>
  );
}
