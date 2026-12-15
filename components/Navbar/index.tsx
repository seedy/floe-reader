"use client";

import { CalendarIcon } from "@radix-ui/react-icons";
import Button from "components/Button";
import ButtonLink from "components/Button/Link";
import ButtonLinkNext from "components/Button/Link/Next";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItemTrack,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "components/DropdownMenu";
import IconButton from "components/IconButton";
import IconButtonHamburgerMenu from "components/IconButton/HamburgerMenu";
import LogoFull from "components/Logo/Full";
import Sidebar from "components/Navbar/Sidebar";
import useAnimateOnScroll from "components/Navbar/useAnimateOnScroll";
import SkipLink from "components/SkipLink";
import SlotTrack from "components/Slot/Track";
import { PORTFOLIO, SERVICES, ZCAL_FIRST, ZCAL_THERAPY } from "constants/links";
import cn from "helpers/cn";
import Link from "next/link";
import {
  type ComponentProps,
  type ComponentRef,
  type Ref,
  useImperativeHandle,
  useRef,
} from "react";

interface NavbarProps extends ComponentProps<"nav"> {
  ref?: Ref<ComponentRef<"nav">>;
}
const Navbar = ({ className, ref: forwardedRef, ...props }: NavbarProps) => {
  const innerRef = useRef<ComponentRef<"nav"> | null>(null);
  // biome-ignore lint/style/noNonNullAssertion: bind forwardedRef to innerRef
  useImperativeHandle(forwardedRef, () => innerRef.current!, []);

  useAnimateOnScroll(innerRef);

  const onOpenAutoFocus = () => {
    if (!innerRef.current) return;
    innerRef.current.removeAttribute("aria-hidden");
    innerRef.current.removeAttribute("data-aria-hidden");
  };

  return (
    <nav
      ref={innerRef}
      className={cn(
        "pointer-events-auto fixed z-9999 h-0 max-h-16 overflow-hidden bg-background transition-[height] duration-200 ease-out",
        "inset-x-0 bottom-0 lg:bottom-auto lg:top-0",
        className,
      )}
      {...props}
    >
      <div className="flex size-full items-center justify-between bg-tertiary/20 px-5 py-0">
        <SkipLink />
        <Link href="/" aria-label="Accueil">
          <LogoFull />
        </Link>
        <div className="hidden gap-6 lg:flex">
          <SlotTrack name="click navbar link prestations">
            <ButtonLinkNext
              href={{
                hash: SERVICES,
                pathname: "/",
              }}
              variant="link"
            >
              Prestations
            </ButtonLinkNext>
          </SlotTrack>
          <SlotTrack name="click navbar link portfolio">
            <ButtonLink
              variant="link"
              href={PORTFOLIO}
              external
              target="_blank"
            >
              Portfolio
            </ButtonLink>
          </SlotTrack>
          <SlotTrack name="click navbar link therapy">
            <ButtonLink variant="link" href="/therapy">
              Photo-thérapie
            </ButtonLink>
          </SlotTrack>
        </div>
        <div className="hidden lg:flex">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="contained">Je prends rendez-vous</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent loop className="z-9999">
              <DropdownMenuLabel>Type de prestation</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItemTrack name="click navbar cta first" asChild>
                <ButtonLink
                  variant="link"
                  href={ZCAL_FIRST}
                  className="justify-start"
                  external
                >
                  Photo
                </ButtonLink>
              </DropdownMenuItemTrack>
              <DropdownMenuItemTrack name="click navbar cta therapy" asChild>
                <ButtonLink
                  variant="link"
                  href={ZCAL_THERAPY}
                  className="justify-start"
                  external
                >
                  Photo-thérapie
                </ButtonLink>
              </DropdownMenuItemTrack>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <div className="flex items-center gap-2 lg:hidden">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <IconButton tooltip="Prendre rendez-vous" size="small">
                <CalendarIcon />
              </IconButton>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="z-9999">
              <DropdownMenuLabel>Type de prestation</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItemTrack name="click navbar icon first" asChild>
                <ButtonLink
                  variant="link"
                  className="justify-start"
                  href={ZCAL_FIRST}
                  external
                >
                  Photo
                </ButtonLink>
              </DropdownMenuItemTrack>
              <DropdownMenuItemTrack name="click navbar icon therapy" asChild>
                <ButtonLink
                  variant="link"
                  href={ZCAL_THERAPY}
                  className="justify-start"
                  external
                >
                  Photo-thérapie
                </ButtonLink>
              </DropdownMenuItemTrack>
            </DropdownMenuContent>
          </DropdownMenu>
          <Sidebar onOpenAutoFocus={onOpenAutoFocus}>
            <IconButtonHamburgerMenu tooltip="Menu" size="small" />
          </Sidebar>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
