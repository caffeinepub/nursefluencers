import { Mic } from "lucide-react";
import { SiInstagram, SiLinkedin, SiTiktok, SiYoutube } from "react-icons/si";

interface PlatformIconProps {
  platform: string;
  size?: number;
  className?: string;
}

export function PlatformIcon({
  platform,
  size = 16,
  className = "",
}: PlatformIconProps) {
  const name = platform.toLowerCase();
  if (name === "tiktok") return <SiTiktok size={size} className={className} />;
  if (name === "youtube")
    return <SiYoutube size={size} className={className} />;
  if (name === "instagram")
    return <SiInstagram size={size} className={className} />;
  if (name === "linkedin")
    return <SiLinkedin size={size} className={className} />;
  if (name === "podcast") return <Mic size={size} className={className} />;
  return null;
}

export function getPlatformClass(platform: string): string {
  const name = platform.toLowerCase();
  if (name === "tiktok") return "platform-tiktok";
  if (name === "youtube") return "platform-youtube";
  if (name === "instagram") return "platform-instagram";
  if (name === "podcast") return "platform-podcast";
  if (name === "linkedin") return "platform-linkedin";
  return "bg-muted text-muted-foreground";
}
