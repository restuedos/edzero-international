import { cn } from "@/lib/utils/cn";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  variant?: "default" | "inverse";
  className?: string;
  /** Use "h1" for the page title. */
  as?: "h1" | "h2";
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  variant = "default",
  className,
  as: Heading = "h2",
}: SectionHeaderProps) {
  const isInverse = variant === "inverse";

  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? (
        <p className={cn("mb-3", isInverse ? "eyebrow-inverse" : "eyebrow")}>{eyebrow}</p>
      ) : null}
      <Heading
        className={cn(
          "text-3xl font-bold tracking-tight sm:text-4xl",
          isInverse ? "text-secondary-foreground" : "text-foreground",
        )}
      >
        {title}
      </Heading>
      {description ? (
        <p
          className={cn(
            "mt-4 text-base leading-7 sm:text-lg",
            isInverse ? "text-secondary-foreground/85" : "text-muted-foreground",
          )}
        >
          {description}
        </p>
      ) : null}
      {!isInverse ? (
        <div className="mt-6 h-1 w-16 rounded-full bg-gradient-to-r from-primary to-accent" />
      ) : null}
    </div>
  );
}
