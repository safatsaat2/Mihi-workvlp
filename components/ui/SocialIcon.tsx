import { cn } from "@/lib/utils";

export type SocialName = "Facebook" | "Instagram" | "LinkedIn" | "X";

const paths: Record<SocialName, React.ReactNode> = {
  Facebook: (
    <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.87.24-1.46 1.5-1.46h1.6V4.46A21 21 0 0 0 14.27 4C11.95 4 10.5 5.42 10.5 8.02V10.5H8v3h2.5V21h3Z" />
  ),
  Instagram: (
    <>
      <path d="M12 2.9c2.96 0 3.31.01 4.48.06 1.08.05 1.66.23 2.05.38.52.2.88.44 1.27.83.39.39.63.75.83 1.27.15.39.33.97.38 2.05.05 1.17.06 1.52.06 4.48s-.01 3.31-.06 4.48c-.05 1.08-.23 1.66-.38 2.05-.2.52-.44.88-.83 1.27-.39.39-.75.63-1.27.83-.39.15-.97.33-2.05.38-1.17.05-1.52.06-4.48.06s-3.31-.01-4.48-.06c-1.08-.05-1.66-.23-2.05-.38a3.4 3.4 0 0 1-1.27-.83 3.4 3.4 0 0 1-.83-1.27c-.15-.39-.33-.97-.38-2.05C2.91 15.31 2.9 14.96 2.9 12s.01-3.31.06-4.48c.05-1.08.23-1.66.38-2.05.2-.52.44-.88.83-1.27.39-.39.75-.63 1.27-.83.39-.15.97-.33 2.05-.38C8.69 2.91 9.04 2.9 12 2.9Z" />
      <circle cx="12" cy="12" r="3.4" />
      <circle cx="17.2" cy="6.8" r="1.1" />
    </>
  ),
  LinkedIn: (
    <>
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v10.75H3V9.75Z" />
      <path d="M10 9.75h3.83v1.47h.05a4.2 4.2 0 0 1 3.78-2.08c4.04 0 4.79 2.66 4.79 6.12v5.24h-4v-4.65c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46v4.73h-4V9.75Z" />
    </>
  ),
  X: (
    <path d="M17.2 3h3.3l-7.2 8.23L21.75 21h-6.62l-5.19-6.78L4 21H.68l7.7-8.8L.5 3h6.79l4.69 6.2L17.2 3Zm-1.16 16.03h1.83L6.03 4.86H4.07l11.97 14.17Z" />
  ),
};

export function SocialIcon({
  name,
  className,
}: {
  name: SocialName;
  className?: string;
}) {
  const isOutline = name === "Instagram";

  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      focusable="false"
      className={cn("size-4", className)}
      fill={isOutline ? "none" : "currentColor"}
      stroke={isOutline ? "currentColor" : "none"}
      strokeWidth={isOutline ? 1.6 : undefined}
    >
      {paths[name]}
    </svg>
  );
}
