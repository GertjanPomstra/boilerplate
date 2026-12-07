"use client";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { FC, useState } from "react";
import { AvatarButton } from "./avatar-components/avatar-button";
import { AvatarContent } from "./avatar-components/avatar-content";

export const AvatarMenu: FC = () => {
  const [open, setOpen] = useState(false);

  const closeMenu = () => {
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger>
        <AvatarButton />
      </PopoverTrigger>

      <PopoverContent className="w-72">
        <AvatarContent closeMenu={closeMenu} />
      </PopoverContent>
    </Popover>
  );
};
