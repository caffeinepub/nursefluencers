import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { motion } from "motion/react";
import type { NurseCreator } from "../backend.d.ts";
import { formatFollowers } from "../utils/formatters";
import { PlatformIcon, getPlatformClass } from "./PlatformIcon";

interface CreatorCardProps {
  creator: NurseCreator;
  index: number;
}

export function CreatorCard({ creator, index }: CreatorCardProps) {
  const initials = creator.name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  return (
    <motion.div
      data-ocid={`creator.card.${index}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      className="card-hover bg-white rounded-2xl border border-border p-5 flex flex-col gap-4 cursor-default"
    >
      {/* Header row */}
      <div className="flex items-start gap-3">
        <Avatar className="w-16 h-16 rounded-xl shrink-0 ring-2 ring-teal/20">
          <AvatarImage
            src={creator.photoUrl}
            alt={creator.name}
            className="object-cover"
          />
          <AvatarFallback className="rounded-xl bg-teal-light text-teal font-semibold text-lg">
            {initials}
          </AvatarFallback>
        </Avatar>

        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-foreground text-[15px] leading-tight line-clamp-2">
            {creator.name}
          </h3>
          <span className="inline-block mt-1 text-[11px] font-semibold tracking-wide px-2 py-0.5 rounded-full bg-teal-faint text-teal border border-teal/20">
            {creator.credentials}
          </span>
        </div>
      </div>

      {/* Specialty */}
      <div className="flex items-center gap-1.5">
        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
          Specialty
        </span>
        <span className="text-xs font-semibold text-foreground">
          {creator.specialty}
        </span>
      </div>

      {/* Bio */}
      <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
        {creator.bio}
      </p>

      {/* Platforms */}
      <div className="flex flex-wrap gap-2">
        {creator.platforms.map((platform) => (
          <div
            key={platform.name}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold ${getPlatformClass(platform.name)}`}
          >
            <PlatformIcon platform={platform.name} size={12} />
            <span>{formatFollowers(platform.followerCount)}</span>
          </div>
        ))}
      </div>

      {/* Open to collaborations badge */}
      {creator.openToCollaborations && (
        <div className="mt-auto pt-1">
          <Badge className="bg-teal text-white text-[11px] font-semibold px-3 py-1 rounded-full hover:bg-teal-dark">
            ✨ Open to Collaborations
          </Badge>
        </div>
      )}
    </motion.div>
  );
}
