import type { TagOption } from "@lib/simpleIconTags";
import { cn } from "@lib/utils";

type Props = {
  className?: string;
  iconClassName?: string;
  labelClassName?: string;
  tag: TagOption;
};

export function TagIcon({ tag, className }: { className?: string; tag: TagOption }) {
  if (!tag.iconPath) return null;

  const isInvertedBrand =
    tag.iconSlug === "nextdotjs" ||
    tag.iconSlug === "shadcnui" ||
    tag.iconSlug === "tanstack" ||
    tag.iconSlug === "rust" ||
    tag.iconSlug === "bun" ||
    tag.iconSlug === "expo" ||
    tag.iconSlug === "apple";

  return (
    <svg
      aria-hidden="true"
      viewBox={tag.iconViewBox ?? "0 0 24 24"}
      className={cn(
        "size-3 shrink-0 align-middle",
        isInvertedBrand ? "text-foreground" : undefined,
        className,
      )}
      style={!isInvertedBrand && tag.iconHex ? { color: `#${tag.iconHex}` } : undefined}
    >
      <path fill="currentColor" d={tag.iconPath} />
    </svg>
  );
}

export default function TagBadge({ tag, className, iconClassName, labelClassName }: Props) {
  return (
    <span
      className={cn(
        "inline-flex min-w-0 items-center justify-center gap-1.5 align-middle text-sm leading-none",
        className,
      )}
    >
      <TagIcon tag={tag} className={iconClassName} />
      <span className={cn("truncate leading-none", labelClassName)}>{tag.label}</span>
    </span>
  );
}
