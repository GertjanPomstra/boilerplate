"use client";

import { ChangeEvent, FC } from "react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export type SearchBarProps = {
  value: string;
  onValueChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  inputClassName?: string;
  disabled?: boolean;
  "aria-label"?: string;
};

export const SearchBar: FC<SearchBarProps> = (props) => {
  const {
    value,
    onValueChange,
    placeholder,
    className,
    inputClassName,
    disabled,
    "aria-label": ariaLabel,
  } = props;

  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    onValueChange(e.target.value);
  };

  return (
    <div className={cn("w-full", className)}>
      <Input
        type="search"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={inputClassName}
        disabled={disabled}
        aria-label={ariaLabel ?? placeholder}
      />
    </div>
  );
};
