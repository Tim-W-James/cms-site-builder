import MenuIcon from "@/components/MenuIcon";
import SmartLink from "@/components/SmartLink";
import type { NavLinkEntry } from "@/lib/navigation";

/** A slim row of secondary links above the menu, such as contact details. */
const TopLinks = ({ links }: { links: NavLinkEntry[] }) =>
  links.length > 0 ? (
    <nav aria-label="Quick links" className="border-b bg-muted text-sm">
      <ul className="frame-container flex flex-wrap justify-center gap-x-5 gap-y-1 py-2 text-muted-foreground lg:justify-end">
        {links.map(({ key, label, icon, to }) => (
          <li key={key}>
            <SmartLink
              className="flex items-center gap-1 hover:text-foreground"
              to={to}
            >
              {icon ? <MenuIcon className="size-5" name={icon} /> : null}
              {label}
            </SmartLink>
          </li>
        ))}
      </ul>
    </nav>
  ) : null;
export default TopLinks;
