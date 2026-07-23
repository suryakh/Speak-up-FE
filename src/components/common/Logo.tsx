import Link from "next/link";
import { MessageSquare } from "lucide-react";

type LogoProps = {
  size?: "sm" | "md" | "lg";
  href?: string;
  iconOnly?: boolean;
};

const sizeClasses = {
  sm: "text-lg gap-1.5",
  md: "text-xl gap-2",
  lg: "text-2xl gap-2.5",
};

const iconSizes = {
  sm: 20,
  md: 24,
  lg: 28,
};

export default function Logo({ size = "md", href = "/", iconOnly = false }: LogoProps) {
  const content = (
    <>
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-cyan-500">
        <MessageSquare
          size={iconOnly ? 18 : iconSizes[size]}
          className="text-white"
          aria-hidden
        />
      </span>
      {!iconOnly && (
        <span className="font-semibold tracking-tight">SpeakUp</span>
      )}
    </>
  );

  const className = `inline-flex items-center ${sizeClasses[size]}`;

  if (href) {
    return (
      <Link href={href} className={className} aria-label="SpeakUp home">
        {content}
      </Link>
    );
  }

  return <div className={className}>{content}</div>;
}
