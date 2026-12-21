import { BasketIcon } from "@sanity/icons/Basket";
import { BellIcon } from "@sanity/icons/Bell";
import { BookIcon } from "@sanity/icons/Book";
import { CalendarIcon } from "@sanity/icons/Calendar";
import { CaseIcon } from "@sanity/icons/Case";
import { ClockIcon } from "@sanity/icons/Clock";
import { CommentIcon } from "@sanity/icons/Comment";
import { CreditCardIcon } from "@sanity/icons/CreditCard";
import { DocumentTextIcon } from "@sanity/icons/DocumentText";
import { DownloadIcon } from "@sanity/icons/Download";
import { EarthGlobeIcon } from "@sanity/icons/EarthGlobe";
import { EnvelopeIcon } from "@sanity/icons/Envelope";
import { GithubIcon } from "@sanity/icons/Github";
import { HeartIcon } from "@sanity/icons/Heart";
import { HelpCircleIcon } from "@sanity/icons/HelpCircle";
import { HomeIcon } from "@sanity/icons/Home";
import { ImageIcon } from "@sanity/icons/Image";
import { ImagesIcon } from "@sanity/icons/Images";
import { InfoOutlineIcon } from "@sanity/icons/InfoOutline";
import { LinkIcon } from "@sanity/icons/Link";
import { LinkedinIcon } from "@sanity/icons/Linkedin";
import { MarkerIcon } from "@sanity/icons/Marker";
import { MobileDeviceIcon } from "@sanity/icons/MobileDevice";
import { SparklesIcon } from "@sanity/icons/Sparkles";
import { StarIcon } from "@sanity/icons/Star";
import { TagIcon } from "@sanity/icons/Tag";
import { ThLargeIcon } from "@sanity/icons/ThLarge";
import { UserIcon } from "@sanity/icons/User";
import { UsersIcon } from "@sanity/icons/Users";
import { VideoIcon } from "@sanity/icons/Video";
import type { ComponentType, SVGProps } from "react";
import type { MenuIconName } from "@/lib/menuIcons";

const iconComponents: Record<
  MenuIconName,
  ComponentType<SVGProps<SVGSVGElement>>
> = {
  home: HomeIcon,
  user: UserIcon,
  users: UsersIcon,
  info: InfoOutlineIcon,
  envelope: EnvelopeIcon,
  phone: MobileDeviceIcon,
  comment: CommentIcon,
  calendar: CalendarIcon,
  clock: ClockIcon,
  marker: MarkerIcon,
  globe: EarthGlobeIcon,
  document: DocumentTextIcon,
  book: BookIcon,
  image: ImageIcon,
  images: ImagesIcon,
  video: VideoIcon,
  briefcase: CaseIcon,
  grid: ThLargeIcon,
  tag: TagIcon,
  basket: BasketIcon,
  creditCard: CreditCardIcon,
  star: StarIcon,
  heart: HeartIcon,
  sparkles: SparklesIcon,
  bell: BellIcon,
  help: HelpCircleIcon,
  download: DownloadIcon,
  link: LinkIcon,
  github: GithubIcon,
  linkedin: LinkedinIcon,
};

/** A decorative icon chosen in the Studio; the text with it carries the meaning. */
const MenuIcon = ({
  name,
  className,
}: {
  name: MenuIconName;
  className?: string;
}) => {
  const Icon = iconComponents[name];
  return <Icon aria-hidden="true" className={className} />;
};
export default MenuIcon;
