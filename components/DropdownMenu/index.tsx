import {
  Content,
  Group,
  Item,
  ItemIndicator,
  Label,
  Portal,
  RadioGroup,
  RadioItem,
  Root,
  Separator,
  Sub,
  SubContent,
  SubTrigger,
  Trigger,
} from "@radix-ui/react-dropdown-menu";
import { cva, type VariantProps } from "class-variance-authority";
import {
  dropdownMenuLabelVariants,
  MENU_CONTENT_COMMON_CLASSES,
  MENU_ITEM_COMMON_CLASSES,
} from "components/DropdownMenu/variants";
import cn from "helpers/cn";
import Link from "next/link";
import { type ComponentProps, type MouseEvent, useState } from "react";

export const DropdownMenu = Root;
export const DropdownMenuSub = Sub;
export const DropdownMenuTrigger = Trigger;
export const DropdownMenuGroup = Group;
export const DropdownMenuPortal = Portal;

export const DropdownMenuItem = ({
  className,
  ...props
}: ComponentProps<typeof Item>) => (
  <Item className={cn(MENU_ITEM_COMMON_CLASSES, className)} {...props} />
);

interface DropdownMenuItemTrackProps
  extends ComponentProps<typeof DropdownMenuItem> {
  name: string;
}
export const DropdownMenuItemTrack = ({
  onSelect,
  name,
  ...props
}: DropdownMenuItemTrackProps) => {
  const handleSelect = (event: Event) => {
    onSelect?.(event);
    if (typeof window !== "undefined") {
      umami.track(name);
    }
  };

  return <DropdownMenuItem onSelect={handleSelect} {...props} />;
};

// DropdownMenuSubTrigger is a DropdownMenuItem acting like a Trigger for the SubMenu
export const DropdownMenuSubTrigger = ({
  className,
  ...props
}: ComponentProps<typeof SubTrigger>) => (
  <SubTrigger className={cn(MENU_ITEM_COMMON_CLASSES, className)} {...props} />
);

export const DropdownMenuItemLink = ({
  className,
  children,
  href,
  ...props
}: ComponentProps<typeof Item> & { href: string }) => (
  <DropdownMenuItem className={cn("w-full", className)} {...props} asChild>
    <Link href={href}>{children}</Link>
  </DropdownMenuItem>
);

export const DropdownMenuContent = ({
  className,
  sideOffset = 4,
  onClick,
  ...props
}: ComponentProps<typeof Content>) => {
  const handleClick = (e: MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    onClick?.(e);
  };
  return (
    <Portal>
      <Content
        sideOffset={sideOffset}
        className={cn(MENU_CONTENT_COMMON_CLASSES, className)}
        onClick={handleClick}
        {...props}
      />
    </Portal>
  );
};

export const DropdownMenuSubContent = ({
  className,
  sideOffset = 4,
  alignOffset = -5,
  onClick,
  ...props
}: ComponentProps<typeof SubContent>) => {
  const handleClick = (e: MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    onClick?.(e);
  };
  return (
    <Portal>
      <SubContent
        className={cn(MENU_CONTENT_COMMON_CLASSES, className)}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        onClick={handleClick}
        {...props}
      />
    </Portal>
  );
};

interface DropdownMenuLabelProps
  extends ComponentProps<typeof Label>,
    VariantProps<typeof dropdownMenuLabelVariants> {}
export const DropdownMenuLabel = ({
  className,
  size = "small",
  ...props
}: DropdownMenuLabelProps) => {
  const dropdownMenuLabelVariantsClassName = dropdownMenuLabelVariants({
    size,
  });
  return (
    <Label
      className={cn(dropdownMenuLabelVariantsClassName, className)}
      {...props}
    />
  );
};

export const DropdownMenuSeparator = ({
  className,
  ...props
}: ComponentProps<typeof Separator>) => (
  <Separator
    className={cn("-mx-1 my-1 h-px bg-slate-200", className)}
    {...props}
  />
);

interface DropdownMenuRadioGroupProps
  extends ComponentProps<typeof RadioGroup> {
  defaultValue?: ComponentProps<typeof RadioGroup>["value"];
}
export const DropdownMenuRadioGroup = ({
  className,
  value,
  onValueChange,
  defaultValue,
  ...props
}: DropdownMenuRadioGroupProps) => {
  const [internalValue, setInternalValue] = useState(defaultValue);

  const handleValueChange = (nextValue: string) => {
    onValueChange?.(nextValue);
    if (!value) {
      setInternalValue(nextValue);
    }
  };

  return (
    <RadioGroup
      value={value ?? internalValue}
      onValueChange={handleValueChange}
      {...props}
    />
  );
};

export const DropdownMenuRadioItem = ({
  className,
  ...props
}: ComponentProps<typeof RadioItem>) => (
  <RadioItem
    className={cn(MENU_ITEM_COMMON_CLASSES, "pl-8.5", className)}
    {...props}
  />
);

const dropdownMenuItemIndicatorVariants = cva(
  ["absolute left-3 inline-flex items-center justify-center"],
  {
    variants: {
      hasChildren: {
        false: ["size-2 rounded-full bg-blue-400"],
      },
    },
  },
);

export const DropdownMenuItemIndicator = ({
  className,
  children,
  ...props
}: ComponentProps<typeof ItemIndicator>) => {
  const dropdownMenuItemIndicatorVariantsClassName =
    dropdownMenuItemIndicatorVariants({ hasChildren: Boolean(children) });
  return (
    <ItemIndicator
      className={cn(dropdownMenuItemIndicatorVariantsClassName, className)}
      {...props}
    >
      {children}
    </ItemIndicator>
  );
};
