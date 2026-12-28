import * as SelectPrimitive from "@radix-ui/react-select";
import { Check, ChevronDown, ChevronUp } from "lucide-react";
import type { ReactNode } from "react";

export type SelectOption = {
  value: string;
  label: string;
  group?: string;
  disabled?: boolean;
  description?: string;
  avatar?: string;
  role?: string;
  render?: ReactNode;
};

type CustomSelectProps = {
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  name?: string;
  className?: string;
  ariaLabel?: string;
};

export default function CustomSelect({
  options,
  value,
  defaultValue,
  onValueChange,
  placeholder = "Select an option",
  disabled,
  name,
  className = "",
  ariaLabel,
}: CustomSelectProps) {
  const groups = options.reduce<Record<string, SelectOption[]>>((result, option) => {
    const group = option.group ?? "";
    (result[group] ??= []).push(option);
    return result;
  }, {});

  return (
    <SelectPrimitive.Root
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange}
      disabled={disabled}
      name={name}
    >
      <SelectPrimitive.Trigger
        className={`custom-select-trigger ${className}`}
        aria-label={ariaLabel}
      >
        <SelectPrimitive.Value placeholder={placeholder} />
        <SelectPrimitive.Icon><ChevronDown size={16} /></SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>
      <SelectPrimitive.Portal>
        <SelectPrimitive.Content
          className="custom-select-content"
          position="popper"
          sideOffset={6}
          collisionPadding={12}
        >
          <SelectPrimitive.ScrollUpButton className="select-scroll-button">
            <ChevronUp size={15} />
          </SelectPrimitive.ScrollUpButton>
          <SelectPrimitive.Viewport className="custom-select-viewport">
            {Object.entries(groups).map(([group, groupOptions]) => (
              <SelectPrimitive.Group key={group || "ungrouped"}>
                {group && (
                  <SelectPrimitive.Label className="select-group-label">
                    {group}
                  </SelectPrimitive.Label>
                )}
                {groupOptions.map((option) => (
                  <SelectPrimitive.Item
                    className="custom-select-item"
                    key={option.value}
                    value={option.value}
                    disabled={option.disabled}
                    textValue={option.label}
                  >
                    {option.render ?? (
                      <>
                        {option.avatar && (
                          <span className="select-avatar">{option.avatar}</span>
                        )}
                        <span className="select-item-copy">
                          <SelectPrimitive.ItemText>
                            {option.label}
                          </SelectPrimitive.ItemText>
                          {option.role && <small>{option.role}</small>}
                        </span>
                        {option.description && <small>{option.description}</small>}
                      </>
                    )}
                    <SelectPrimitive.ItemIndicator className="select-check">
                      <Check size={15} />
                    </SelectPrimitive.ItemIndicator>
                  </SelectPrimitive.Item>
                ))}
              </SelectPrimitive.Group>
            ))}
          </SelectPrimitive.Viewport>
          <SelectPrimitive.ScrollDownButton className="select-scroll-button">
            <ChevronDown size={15} />
          </SelectPrimitive.ScrollDownButton>
        </SelectPrimitive.Content>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  );
}
