import { forwardRef, type TextareaHTMLAttributes } from "react";

const CustomTextarea = forwardRef<
  HTMLTextAreaElement,
  TextareaHTMLAttributes<HTMLTextAreaElement>
>(function CustomTextarea({ className = "", ...props }, ref) {
  return <textarea ref={ref} className={`custom-textarea ${className}`} {...props} />;
});

export default CustomTextarea;
