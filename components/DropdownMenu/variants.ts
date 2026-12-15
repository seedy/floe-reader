import { cva } from "class-variance-authority";

export const dropdownMenuLabelVariants = cva(["px-2 py-1.5 text-black/60"], {
  defaultVariants: {
    size: "small",
  },
  variants: {
    size: {
      small: ["text-sm"],
      tiny: ["text-2xs"],
    },
  },
});

export const MENU_CONTENT_COMMON_CLASSES = [
  "z-50 min-w-32 overflow-hidden flex flex-col rounded-md border-2 border-secondary-background bg-background p-1 shadow-md",
  "origin-(--radix-dropdown-menu-content-transform-origin) data-[state=open]:animate-dropdown",
  "max-h-[33vh] overflow-y-auto",
];

export const MENU_ITEM_COMMON_CLASSES = [
  "relative flex cursor-default select-none items-center gap-2 rounded-xs px-2 py-1.5 text-sm outline-hidden",
  "[&>svg]:text-lg",
  "data-disabled:opacity-50 data-disabled:cursor-not-allowed",
  "hover:bg-black/5 data-disabled:hover:bg-transparent",
  "focus:bg-black/10",
];
