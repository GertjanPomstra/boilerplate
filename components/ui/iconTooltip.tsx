"use client";

import { FC, ReactNode } from "react";
import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface IconTooltipProps {
  icon: ReactNode;
  content: ReactNode;
  className?: string;
  contentClassName?: string;
}

export const IconTooltip: FC<IconTooltipProps> = ({
  icon,
  content,
  className,
  contentClassName,
}) => (
  <TooltipProvider>
    <Tooltip>
      <TooltipTrigger asChild>
        <span className={cn("cursor-help inline-flex items-center", className)}>
          {icon}
        </span>
      </TooltipTrigger>
      <TooltipContent>
        <div className={cn("max-w-60", contentClassName)}>{content}</div>
      </TooltipContent>
    </Tooltip>
  </TooltipProvider>
);
