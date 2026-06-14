import Image from "next/image";
import Link from "next/link";
import { resolveMediaUrl } from "@/lib/api/client";
import type { TeamItem } from "@/types";

interface TeamCardProps {
  member: TeamItem;
}

export function TeamCard({ member }: TeamCardProps) {
  const photoUrl = resolveMediaUrl(member.photo);

  return (
    <article className="rounded-3xl border border-border bg-card p-6 text-center shadow-sm">
      {photoUrl ? (
        <div className="relative mx-auto h-24 w-24 overflow-hidden rounded-full">
          <Image
            src={photoUrl}
            alt={member.photo?.alternativeText || member.name}
            fill
            className="object-cover"
            sizes="96px"
          />
        </div>
      ) : (
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-primary/10 text-2xl font-bold text-primary">
          {member.name.charAt(0)}
        </div>
      )}
      <h3 className="mt-4 text-lg font-bold text-foreground">{member.name}</h3>
      <p className="mt-1 text-sm font-medium text-primary">{member.position}</p>
      <p className="mt-2 text-xs uppercase tracking-wide text-muted-foreground">{member.country}</p>
      {member.linkedin ? (
        <Link
          href={member.linkedin}
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-block text-xs font-semibold text-primary hover:underline"
        >
          LinkedIn
        </Link>
      ) : null}
    </article>
  );
}
