import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import { cn } from "@/utils/cn";

const base =
  "inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full px-6 py-3 text-center text-[1.02rem] leading-tight font-semibold transition-[background-color,color,border-color,transform] duration-200 active:scale-[0.98]";
const tones = {
  mint: "bg-mint text-ink hover:bg-white [--focus:var(--color-mint)]",
  cobalt: "bg-cobalt text-white hover:bg-cobalt-deep",
  outline:
    "border-[1.5px] border-white/55 text-white hover:border-white hover:bg-white/10 [--focus:var(--color-mint)]",
};
type Tone = keyof typeof tones;

export function Button({
  tone = "cobalt",
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { tone?: Tone }) {
  return (
    <button
      type="button"
      className={cn(base, tones[tone], className)}
      {...props}
    />
  );
}

export function ButtonLink({
  tone = "cobalt",
  className,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { tone?: Tone }) {
  return <a className={cn(base, tones[tone], className)} {...props} />;
}
