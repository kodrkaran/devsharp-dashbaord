import { FileUp, X } from "lucide-react";
import { useId, useRef, useState } from "react";
import type { ChangeEvent } from "react";

type CustomFileUploadProps = {
  accept?: string;
  multiple?: boolean;
  disabled?: boolean;
  onFilesChange?: (files: File[]) => void;
};

export default function CustomFileUpload({
  accept,
  multiple = false,
  disabled = false,
  onFilesChange,
}: CustomFileUploadProps) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<File[]>([]);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(event.target.files ?? []);
    setFiles(selected);
    onFilesChange?.(selected);
  };

  const clearFiles = () => {
    setFiles([]);
    onFilesChange?.([]);
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <div className="custom-file-upload">
      <input
        id={inputId}
        ref={inputRef}
        className="visually-hidden"
        type="file"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        onChange={handleChange}
      />
      <label className="file-upload-button" htmlFor={inputId}>
        <FileUp size={17} />
        <span>{files.length ? "Change files" : "Choose files"}</span>
      </label>
      {files.length > 0 && (
        <div className="file-upload-selection" aria-live="polite">
          <span>{files.map((file) => file.name).join(", ")}</span>
          <button type="button" onClick={clearFiles} aria-label="Remove selected files">
            <X size={15} />
          </button>
        </div>
      )}
    </div>
  );
}
