import { forwardRef, type InputHTMLAttributes } from "react";
import type { ReactNode } from "react";

export type CustomTextInputProps = InputHTMLAttributes<HTMLInputElement> & {
  leadingIcon?: ReactNode;
  trailingContent?: ReactNode;
};

const CustomTextInput = forwardRef<HTMLInputElement, CustomTextInputProps>(
  function CustomTextInput(
    { leadingIcon, trailingContent, className = "", ...props },
    ref,
  ) {
    return (
      <span className={`custom-input-wrap ${className}`}>
        {leadingIcon && <span className="custom-input-leading">{leadingIcon}</span>}
        <input ref={ref} className="custom-input" {...props} />
        {trailingContent && (
          <span className="custom-input-trailing">{trailingContent}</span>
        )}
      </span>
    );
  },
);

export default CustomTextInput;
