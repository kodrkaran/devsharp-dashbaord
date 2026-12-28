import * as SwitchPrimitive from "@radix-ui/react-switch";
import { useId, type ComponentPropsWithoutRef, type ReactNode } from "react";

type CustomSwitchProps = ComponentPropsWithoutRef<typeof SwitchPrimitive.Root> & {
  label?: ReactNode;
};

export default function CustomSwitch({
  label,
  className = "",
  ...props
}: CustomSwitchProps) {
  const labelId = useId();
  return (
    <span className={`custom-switch-label ${className}`}>
      {label && <span id={labelId}>{label}</span>}
      <SwitchPrimitive.Root
        className="custom-switch"
        aria-labelledby={label ? labelId : undefined}
        {...props}
      >
        <SwitchPrimitive.Thumb className="custom-switch-thumb" />
      </SwitchPrimitive.Root>
    </span>
  );
}
