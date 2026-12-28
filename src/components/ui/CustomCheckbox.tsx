import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { Check, Minus } from "lucide-react";
import { useId, type ComponentPropsWithoutRef, type ReactNode } from "react";

type CustomCheckboxProps = Omit<
  ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>,
  "children"
> & {
  label?: ReactNode;
};

export default function CustomCheckbox({
  label,
  className = "",
  ...props
}: CustomCheckboxProps) {
  const labelId = useId();
  return (
    <span className="custom-checkbox-label">
      <CheckboxPrimitive.Root
        className={`custom-checkbox ${className}`}
        aria-labelledby={label ? labelId : undefined}
        {...props}
      >
        <CheckboxPrimitive.Indicator>
          {props.checked === "indeterminate" ? (
            <Minus size={13} strokeWidth={2.5} />
          ) : (
            <Check size={13} strokeWidth={2.5} />
          )}
        </CheckboxPrimitive.Indicator>
      </CheckboxPrimitive.Root>
      {label && <span id={labelId}>{label}</span>}
    </span>
  );
}
