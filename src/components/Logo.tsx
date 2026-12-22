import { cn } from "@/utils/cn";

/** Transparent vector variant of the supplied Vibezen mark. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <img
        src="/vibezen-mark.svg"
        width="44"
        height="39"
        alt=""
        className="-ml-[2.7px] h-9 w-10 shrink-0 sm:h-10 sm:w-11"
      />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.05rem] tracking-[-0.035em] sm:text-[1.16rem]">
          Vibezen
        </span>
        <span className="mt-1 text-[0.7rem] font-bold tracking-[0.24em] uppercase sm:text-[0.72rem]">
          Technology
        </span>
      </span>
    </span>
  );
}
