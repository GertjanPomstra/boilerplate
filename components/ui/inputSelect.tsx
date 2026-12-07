"use client";

import { Dispatch, FC, SetStateAction, useState } from "react";
import { Check, ChevronsUpDown, CircleCheck } from "lucide-react";

import { cn } from "@/lib/utils";
import { useTranslations } from "@/i18n";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

interface InputSelectProps {
  items: string[];
  labels?: string[];
  value?: string;
  setValue: Dispatch<SetStateAction<string>> | ((s: string) => void);
  id?: string;
  itemTypeName?: string;
  containedItems?: string[];
  selectIcon?: React.ReactNode;
  containedItemIcon?: React.ReactNode;
  selectPlaceholder?: string;
  inputPlaceholder?: string;
  disabled?: boolean;
  /** Persists combobox filter text when the popover closes (controlled). */
  listSearch?: string;
  onListSearchChange?: (value: string) => void;
}

export const InputSelect: FC<InputSelectProps> = (props) => {
  const {
    items,
    labels,
    value = "",
    setValue,
    id,
    containedItems,
    selectIcon,
    containedItemIcon,
    disabled = false,
    listSearch,
    onListSearchChange,
  } = props;

  const { t } = useTranslations();
  const itemTypeName = props.itemTypeName ?? t("inputSelect.items.value");
  const searchText = t("inputSelect.search", { item: itemTypeName });
  const selectPlaceholder = props.selectPlaceholder ?? searchText;
  const inputPlaceholder = props.inputPlaceholder ?? searchText;

  const [open, setOpen] = useState(false);
  const [internalListSearch, setInternalListSearch] = useState("");
  const comboboxSearch =
    onListSearchChange !== undefined ? (listSearch ?? "") : internalListSearch;
  const setComboboxSearch = onListSearchChange ?? setInternalListSearch;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild disabled={disabled}>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="justify-between"
        >
          {labels && value
            ? labels[items.findIndex((val) => val === value)]
            : value === ""
            ? selectPlaceholder
            : value ?? selectPlaceholder}
          <ChevronsUpDown className="opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0">
        <Command>
          <CommandInput
            id={id}
            placeholder={inputPlaceholder}
            className="h-9"
            value={comboboxSearch}
            onValueChange={setComboboxSearch}
          />
          <CommandList>
            <CommandEmpty>{t("inputSelect.noResults", { item: itemTypeName })}</CommandEmpty>
            <CommandGroup>
              {items.map((item, index) => {
                return (
                  <CommandItem
                    className={cn(
                      "& *:ml-auto",
                      containedItems?.includes(item) || value === item
                        ? ""
                        : "& *:hidden"
                    )}
                    key={index + item}
                    value={item}
                    keywords={labels ? [labels[index]] : undefined}
                    onSelect={(item) => {
                      setValue(item === value ? "" : item);
                      setOpen(false);
                    }}
                  >
                    {labels
                      ? labels[items.findIndex((val) => val === item)]
                      : item === ""
                      ? selectPlaceholder
                      : item ?? selectPlaceholder}
                    {containedItems?.includes(item)
                      ? containedItemIcon || <CircleCheck />
                      : selectIcon || <Check />}
                  </CommandItem>
                );
              })}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};
