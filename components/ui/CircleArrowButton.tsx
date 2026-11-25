import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

type Props = {
  href?: string;
  onClick?: () => void;
  "aria-label": string;
  className?: string;
};

const base =
  "group inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue text-white transition-transform duration-300 ease-expressive hover:scale-105";

export function CircleArrowButton({ href, onClick, className, ...props }: Props) {
  const content = (
    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 ease-expressive group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
  );

  if (href) {
    return (
      <Link href={href} className={cn(base, className)} data-cursor-hover {...props}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={cn(base, className)} data-cursor-hover {...props}>
      {content}
    </button>
  );
}
