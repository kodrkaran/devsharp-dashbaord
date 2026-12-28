import * as RadioGroup from "@radix-ui/react-radio-group";
import { Circle } from "lucide-react";
import { useId, type ComponentPropsWithoutRef } from "react";

export type RadioOption = {
  value: string;
  label: string;
  disabled?: boolean;
};

type CustomRadioProps = Omit<
  ComponentPropsWithoutRef<typeof RadioGroup.Root>,
  "children"
> & {
  options: RadioOption[];
};

export default function CustomRadio({
  options,
  className = "",
  ...props
}: CustomRadioProps) {
  const idPrefix = useId();
  return (
    <RadioGroup.Root className={`custom-radio-group ${className}`} {...props}>
      {options.map((option, index) => {
        const labelId = `${idPrefix}-${index}`;
        return (
        <span className="custom-radio-label" key={option.value}>
          <RadioGroup.Item
            className="custom-radio"
            value={option.value}
            disabled={option.disabled}
            aria-labelledby={labelId}
          >
            <RadioGroup.Indicator>
              <Circle size={8} fill="currentColor" />
            </RadioGroup.Indicator>
          </RadioGroup.Item>
          <span id={labelId}>{option.label}</span>
        </span>
      )})}
    </RadioGroup.Root>
  );
}
