import { Content } from "@radix-ui/react-dropdown-menu";
import { CopyIcon, EnvelopeClosedIcon, MixIcon } from "@radix-ui/react-icons";
import Button from "components/Button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "components/DropdownMenu";
import H2 from "components/Typography/H2";
import type { ReactNode } from "react";

const itemClassName = "gap-4";

interface ShareDropdownProps {
  open: boolean;
  onOpenChange: (value: boolean) => void;
  onQrCodeOpen: (e: Event) => void;
  onShareMail: (e: Event) => void;
  onCopyLink: () => void;
  trigger: ReactNode;
  children: ReactNode;
}
const ShareDropdown = ({
  open,
  onOpenChange,
  onQrCodeOpen,
  onShareMail,
  onCopyLink,
  trigger,
  children,
}: ShareDropdownProps) => (
  <DropdownMenu open={open} onOpenChange={onOpenChange}>
    <DropdownMenuTrigger asChild>{trigger}</DropdownMenuTrigger>
    <Content
      className="m-0 flex flex-col items-start gap-8 rounded-md border-2 border-solid border-secondary-background bg-background p-4"
      collisionPadding={{ right: 20, top: 20 }}
    >
      <DropdownMenuLabel asChild>
        <H2 color="secondary">Partager mon site vitrine</H2>
      </DropdownMenuLabel>
      <DropdownMenuGroup asChild>
        <div className="flex flex-col items-start">
          <DropdownMenuItem asChild onSelect={onQrCodeOpen}>
            <Button className={itemClassName} type="button" variant="link">
              <MixIcon />
              QR code
            </Button>
          </DropdownMenuItem>
          <DropdownMenuItem asChild onSelect={onShareMail}>
            <Button className={itemClassName} type="button" variant="link">
              <EnvelopeClosedIcon />
              Mail automatique
            </Button>
          </DropdownMenuItem>
          <DropdownMenuItem asChild onSelect={onCopyLink}>
            <Button className={itemClassName} type="button" variant="link">
              <CopyIcon />
              Copier le lien
            </Button>
          </DropdownMenuItem>
        </div>
      </DropdownMenuGroup>
    </Content>
    {children}
  </DropdownMenu>
);

export default ShareDropdown;
