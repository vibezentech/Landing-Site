import { useEffect, useRef, useState } from "react";
import { services } from "@/data/content";
import { cn } from "@/utils/cn";
import { CheckIcon, ChevronDownIcon } from "./Icons";

const options = [...services.map((service) => service.name), "Something else"];

type Props = {
  id: string;
  value: string;
  onChange: (value: string) => void;
};

/** Custom service dropdown so the option list can match the site's styling. */
export function ServiceSelect({ id, value, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const close = (focusButton = false) => {
    setOpen(false);
    setActive(-1);
    if (focusButton) buttonRef.current?.focus();
  };

  const openList = (start?: number) => {
    setOpen(true);
    setActive(start ?? Math.max(0, options.indexOf(value)));
  };

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) close();
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  useEffect(() => {
    if (!open || active < 0) return;
    listRef.current
      ?.querySelector(`[data-index="${active}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  const choose = (index: number) => {
    onChange(options[index]);
    close(true);
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    const key = event.key;
    if (!open) {
      if (
        key === "ArrowDown" ||
        key === "ArrowUp" ||
        key === "Enter" ||
        key === " "
      ) {
        event.preventDefault();
        openList(key === "ArrowUp" ? options.length - 1 : undefined);
      }
      return;
    }
    switch (key) {
      case "ArrowDown":
        event.preventDefault();
        setActive((index) => Math.min(options.length - 1, index + 1));
        break;
      case "ArrowUp":
        event.preventDefault();
        setActive((index) => Math.max(0, index - 1));
        break;
      case "Home":
        event.preventDefault();
        setActive(0);
        break;
      case "End":
        event.preventDefault();
        setActive(options.length - 1);
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        if (active >= 0) choose(active);
        break;
      case "Escape":
        event.preventDefault();
        close(true);
        break;
      case "Tab":
        close();
        break;
    }
  };

  return (
    <div ref={rootRef} className="relative" onKeyDown={onKeyDown}>
      <button
        ref={buttonRef}
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? `${id}-listbox` : undefined}
        aria-activedescendant={
          open && active >= 0 ? `${id}-option-${active}` : undefined
        }
        onClick={() => (open ? close() : openList())}
        className={cn(
          "field-control flex cursor-pointer items-center justify-between gap-3 text-left",
          !value && "text-[#aeece4]",
        )}
      >
        <span className="truncate">{value || "Choose a service"}</span>
        <ChevronDownIcon
          aria-hidden="true"
          className={cn(
            "size-5 shrink-0 transition-transform duration-200",
            open && "rotate-180",
          )}
        />
      </button>
      {open && (
        <ul
          ref={listRef}
          id={`${id}-listbox`}
          role="listbox"
          aria-label="Service"
          tabIndex={-1}
          className="absolute inset-x-0 top-full z-20 mt-2 max-h-[17rem] overflow-auto overscroll-contain rounded-2xl border border-ink/10 bg-white p-1.5 text-ink shadow-[0_24px_60px_-24px_rgba(12,25,52,0.55)]"
        >
          {options.map((option, index) => {
            const selected = option === value;
            return (
              <li
                key={option}
                id={`${id}-option-${index}`}
                data-index={index}
                role="option"
                aria-selected={selected}
                onPointerEnter={() => setActive(index)}
                onClick={() => choose(index)}
                className={cn(
                  "flex cursor-pointer items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-[0.95rem] transition-colors",
                  active === index
                    ? "bg-cobalt text-white"
                    : selected
                      ? "font-semibold text-cobalt"
                      : "text-ink",
                )}
              >
                {option}
                {selected && (
                  <CheckIcon
                    aria-hidden="true"
                    className={cn(
                      "size-4 shrink-0",
                      active === index ? "text-white" : "text-cobalt",
                    )}
                  />
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
