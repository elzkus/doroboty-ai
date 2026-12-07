import { Menu } from "@base-ui/react/menu";
import { ChevronDown } from "lucide-react";
import { Link } from "react-router";
import { buttonVariants } from "@/components/ui/button";

export default function CandidateAccountMenu() {
  return (
    <Menu.Root>
      <Menu.Trigger className={buttonVariants({ size: "sm", className: "public-account" })}>
        Moje konto <ChevronDown aria-hidden="true" />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner align="end" sideOffset={8} className="public-account-menu">
          <Menu.Popup aria-label="Moje konto">
            <Menu.LinkItem closeOnClick render={<Link to="/auth/sign-in?audience=candidate" />}>
              Zaloguj
            </Menu.LinkItem>
            <Menu.LinkItem closeOnClick render={<Link to="/auth/sign-up?audience=candidate" />}>
              Zarejestruj
            </Menu.LinkItem>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
