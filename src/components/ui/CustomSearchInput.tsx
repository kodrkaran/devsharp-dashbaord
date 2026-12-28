import { Search } from "lucide-react";
import type { InputHTMLAttributes } from "react";
import CustomTextInput from "./CustomTextInput";

export default function CustomSearchInput(
  props: InputHTMLAttributes<HTMLInputElement>,
) {
  return (
    <CustomTextInput
      type="search"
      leadingIcon={<Search size={15} aria-hidden="true" />}
      {...props}
    />
  );
}
