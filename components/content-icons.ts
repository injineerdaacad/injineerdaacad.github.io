// The Lucide icon each of the content's icon keys draws.
import {
  BookOpen,
  Bus,
  Cloud,
  CodeXml,
  Database,
  FolderGit2,
  Globe,
  GraduationCap,
  HeartPulse,
  Layers,
  type LucideIcon,
  PanelsTopLeft,
  Plane,
  Plug,
  School,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Tag,
  TicketsPlane,
  Vote,
} from "lucide-react";
import { IconKey, LinkKind } from "@/content/constants";

export const CONTENT_ICONS: Record<IconKey, LucideIcon> = {
  [IconKey.vote]: Vote,
  [IconKey.bus]: Bus,
  [IconKey.heartPulse]: HeartPulse,
  [IconKey.tag]: Tag,
  [IconKey.plane]: Plane,
  [IconKey.ticketsPlane]: TicketsPlane,
  [IconKey.graduationCap]: GraduationCap,
  [IconKey.school]: School,
  [IconKey.bookOpen]: BookOpen,
  [IconKey.layers]: Layers,
  [IconKey.code]: CodeXml,
  [IconKey.server]: Server,
  [IconKey.layout]: PanelsTopLeft,
  [IconKey.smartphone]: Smartphone,
  [IconKey.database]: Database,
  [IconKey.sparkles]: Sparkles,
  [IconKey.cloud]: Cloud,
  [IconKey.shield]: ShieldCheck,
  [IconKey.plug]: Plug,
};

export const LINK_ICONS: Record<LinkKind, LucideIcon> = {
  [LinkKind.code]: FolderGit2,
  [LinkKind.live]: Globe,
};
