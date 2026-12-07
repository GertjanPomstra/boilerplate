// Type declarations for modules without type definitions

declare module "@/components/ui/separator" {
  import { FC, HTMLAttributes } from "react";

  interface SeparatorProps extends HTMLAttributes<HTMLDivElement> {
    orientation?: "horizontal" | "vertical";
    decorative?: boolean;
  }

  export const Separator: FC<SeparatorProps>;
}

declare module "@/components/ui/accordion" {
  import { FC, HTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

  interface AccordionProps {
    type?: "single" | "multiple";
    collapsible?: boolean;
    defaultValue?: string;
    className?: string;
    children?: ReactNode;
  }

  interface AccordionItemProps extends HTMLAttributes<HTMLDivElement> {
    value: string;
  }

  interface AccordionTriggerProps
    extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode;
  }

  interface AccordionContentProps extends HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
  }

  export const Accordion: FC<AccordionProps>;
  export const AccordionItem: FC<AccordionItemProps>;
  export const AccordionTrigger: FC<AccordionTriggerProps>;
  export const AccordionContent: FC<AccordionContentProps>;
}

declare module "@/components/ui/dropdown-menu" {
  import { FC, HTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

  interface DropdownMenuProps {
    children: ReactNode;
  }

  interface DropdownMenuTriggerProps {
    children: ReactNode;
    asChild?: boolean;
  }

  interface DropdownMenuContentProps extends HTMLAttributes<HTMLDivElement> {
    align?: "start" | "center" | "end";
    sideOffset?: number;
    children: ReactNode;
  }

  interface DropdownMenuItemProps
    extends ButtonHTMLAttributes<HTMLButtonElement> {
    inset?: boolean;
    asChild?: boolean;
  }

  export const DropdownMenu: FC<DropdownMenuProps>;
  export const DropdownMenuTrigger: FC<DropdownMenuTriggerProps>;
  export const DropdownMenuContent: FC<DropdownMenuContentProps>;
  export const DropdownMenuLabel: FC<HTMLAttributes<HTMLDivElement>>;
  export const DropdownMenuSeparator: FC<HTMLAttributes<HTMLDivElement>>;
  export const DropdownMenuItem: FC<DropdownMenuItemProps>;
}

declare module "@/components/ui/textarea" {
  import { FC, TextareaHTMLAttributes } from "react";

  export interface TextareaProps
    extends TextareaHTMLAttributes<HTMLTextAreaElement> {}

  export const Textarea: FC<TextareaProps>;
}
