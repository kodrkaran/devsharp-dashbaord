import SearchableSelect from "./SearchableSelect";
import type { SelectOption } from "./CustomSelect";

type CustomComboboxProps = {
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  disabled?: boolean;
  className?: string;
};

export default function CustomCombobox(props: CustomComboboxProps) {
  return <SearchableSelect {...props} />;
}
