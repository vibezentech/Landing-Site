import { useReducedMotion } from "motion/react-sync";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

type Tone = "plain" | "keyword" | "string" | "func" | "comment" | "muted";
type Token = { text: string; tone: Tone };
type Line = Token[];

const source = [
  "# BURN, BABY, BURN -- MASTER IGNITION ROUTINE",
  "",
  "BANK    36",
  "",
  "#       *********************************",
  "#       GENERAL PURPOSE IGNITION ROUTINES",
  "#       *********************************",
  "",
  "BURNBABY        TC      PHASCHNG",
  "                OCT     04024",
  "",
  "                CAF     ZERO",
  "                TS      DVTOTAL",
  "                TS      DVTOTAL +1",
  "",
  "                TC      BANKCALL",
  "                CADR    P40AUTO",
  "",
  "B*RNB*B*        EXTEND",
  "                DCA     TIG",
  "                DXCH    GOBLTIME",
  "",
  "                INHINT",
  "                TC      IBNKCALL",
  "                CADR    ENGINOF3",
  "                RELINT",
  "",
  "                INDEX   WHICH",
  "                TCF     5",
  "",
  "P42SPOT         =       P40SPOT         # (5)",
  "P12SPOT         =       P40SPOT         # (5)",
  "P63SPOT         =       P41SPOT",
  "P40SPOT         CS      CNTDNDEX        # (5)",
  "# Page 734",
  "                TC      BANKCALL",
  "                CADR    STCLOK2",
  "P41SPOT         TC      INTPRET         # (5)",
  "                DLOAD   DSU",
  "                        TIG",
  "                        D29.9SEC",
  "                STCALL  TDEC1",
  "                        INITCDUW",
  "                BOFF    CALL",
  "                        MUNFLAG",
  "                        GOMIDAV",
  "                        CSMPREC",
  "                VLOAD   MXV",
  "                        VATT1",
  "                        REFSMMAT",
  "                VSR1",
  "                STOVL   V(CSM)",
  "                        RATT1",
  "                VSL4    MXV",
  "                        REFSMMAT",
  "                STCALL  R(CSM)",
  "                        MUNGRAV",
  "                STODL   G(CSM)",
  "                        TAT",
  "                STORE   TDEC1",
  "GOMIDAV         CALRB",
  "                        MIDTOAV1",
  "                TCF     CALLT-35",
  "",
  "                EXTEND",
  "                DCA     PIPTIME1",
  "                DXCH    TIG             # INTEGRATE.",
  "                EXTEND",
  "                DCA     D29.9SEC",
  "                DAS     TIG",
  "",
  "CALLT-35        DXCH    MPAC",
  "                DXCH    SAVET-30",
  "                EXTEND",
  "                DCS     5SECDP",
  "                DAS     SAVET-30",
  "                EXTEND",
  "                DCA     SAVET-30",
  "                TC      LONGCALL",
  "                EBANK=  TTOGO",
  "                2CADR   TIG-35",
  "",
  "                TC      PHASCHNG",
  "                OCT     20254",
  "# Page 735",
  "                TC      CHECKMM",
  "                DEC     63",
  "                TCF     ENDOFJOB        # NOT P63",
  "                CS      CNTDNDEX",
  "                TS      DISPDEX",
  "                TC      INTPRET",
  "                VLOAD   ABVAL",
  "                        VN1",
  "                STORE   ABVEL",
  "                EXIT",
  "                TCF     ENDOFJOB",
  "",
  "#       ********************************",
  "",
  "TIG-35          CAF     5SEC",
  "                TC      TWIDDLE",
  "                ADRES   TIG-30",
  "",
  "                TC      PHASCHNG",
  "                OCT     40154",
  "",
  "                CS      BLANKDEX",
  "                TS      DISPDEX",
  "",
  "                INDEX   WHICH",
  "                CS      6",
  "                EXTEND",
  "                BZMF    TASKOVER",
  "                CAF     4.9SEC",
  "                TC      TWIDDLE",
  "                ADRES   TIG-30.1",
  "",
  "                CAF     PRIO17",
  "                TC      NOVAC",
  "                EBANK=  TTOGO",
  "                2CADR   P41BLANK",
  "",
  "                TCF     TASKOVER",
  "",
  "P41BLANK        TC      BANKCALL",
  "                CADR    CLEANDSP",
  "                TCF     ENDOFJOB",
  "",
  "TIG-30.1        CAF     PRIO17",
  "                TC      NOVAC",
  "                EBANK=  TTOGO",
  "                2CADR   TIG-30A",
  "",
  "                TCF     TASKOVER",
  "# Page 736",
  "TIG-30A         CAF     V16N85B",
  "                TC      BANKCALL",
  "                CADR    REGODSP",
  "",
  "#       ********************************",
  "",
  "TIG-30          CAF     S24.9SEC",
  "                TC      TWIDDLE",
  "                ADRES   TIG-5",
  "",
  "                CS      CNTDNDEX",
  "                TS      DISPDEX",
  "",
  "                INDEX   WHICH",
  "                CA      6",
  "                EXTEND",
  "                BZMF    ULLGNOT",
  "                TS      SAVET-30",
  "                TC      TWIDDLE",
  "                ADRES   ULLGTASK",
  "",
];

const toneClass: Record<Tone, string> = {
  plain: "text-ink",
  keyword: "text-cobalt",
  string: "text-[#9a5b00]",
  func: "text-[#0e7c6b]",
  comment: "text-ink/50",
  muted: "text-ink/60",
};

function highlight(line: string): Line {
  if (!line) return [{ text: " ", tone: "plain" }];
  const tokens: Line = [];
  let index = 0;
  for (const part of line.match(/\s+|\S+/g) ?? []) {
    if (/^\s+$/.test(part)) {
      tokens.push({ text: part, tone: "plain" });
      index += part.length;
      continue;
    }
    if (part.startsWith("#")) {
      tokens.push({ text: line.slice(index), tone: "comment" });
      break;
    }
    let tone: Tone = "plain";
    if (/^[-+]?\d[\d.]*$/.test(part)) tone = "string";
    else if (index === 0) tone = "func";
    else if (index >= 16 && index < 24) tone = "keyword";
    tokens.push({ text: part, tone });
    index += part.length;
  }
  return tokens.length ? tokens : [{ text: line, tone: "plain" }];
}

const script = source.map(highlight);
const lineLengths = script.map((line) =>
  line.reduce((count, token) => count + token.text.length, 0),
);
/** Fallback window size until the real panel height is measured. */
const DEFAULT_WINDOW_LINES = 8;
const LINE_HEIGHT = 1.35;

function renderTokens(tokens: Token[], limit: number) {
  let remaining = limit;
  return tokens.map((token, index) => {
    if (remaining <= 0) return null;
    const text = token.text.slice(0, remaining);
    remaining -= token.text.length;
    return (
      <span key={index} className={toneClass[token.tone]}>
        {text}
      </span>
    );
  });
}

/** Decorative code-editor animation: lines type themselves out and scroll up. */
export function CodeTyping() {
  const reduced = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const lastCount = useRef<number | null>(null);
  const [visible, setVisible] = useState(false);
  const [instant, setInstant] = useState(false);
  const [windowLines, setWindowLines] = useState(DEFAULT_WINDOW_LINES);
  const [line, setLine] = useState(0);
  const [char, setChar] = useState(0);

  // Fit the window to the actual panel height and start pre-filled.
  useLayoutEffect(() => {
    const element = viewportRef.current;
    if (!element) return;
    const update = () => {
      const styles = getComputedStyle(element);
      const lineHeight = parseFloat(styles.lineHeight) || 1;
      const padding =
        parseFloat(styles.paddingTop) + parseFloat(styles.paddingBottom);
      const count = Math.max(
        3,
        Math.floor((element.clientHeight - padding) / lineHeight),
      );
      // Keep the panel filled from the bottom whenever its size changes.
      if (count !== lastCount.current) {
        lastCount.current = count;
        setWindowLines(count);
        setLine(count - 1);
        setChar(lineLengths[count - 1] ?? 0);
      }
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // Only animate while the panel is on (or near) the screen.
  useEffect(() => {
    const element = panelRef.current;
    if (!element || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: "200px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reduced || !visible) return;
    if (line >= script.length) {
      const hold = window.setTimeout(() => {
        setInstant(true);
        setLine(windowLines - 1);
        setChar(lineLengths[windowLines - 1] ?? 0);
      }, 2800);
      return () => window.clearTimeout(hold);
    }
    if (char < lineLengths[line]) {
      const type = window.setTimeout(
        () => setChar((current) => current + 1),
        20 + Math.random() * 26,
      );
      return () => window.clearTimeout(type);
    }
    const next = window.setTimeout(() => {
      setLine((current) => current + 1);
      setChar(0);
    }, 220);
    return () => window.clearTimeout(next);
  }, [line, char, reduced, visible, windowLines]);

  // Re-arm the scroll transition one frame after the loop jumps back.
  useEffect(() => {
    if (!instant) return;
    const frame = requestAnimationFrame(() => setInstant(false));
    return () => cancelAnimationFrame(frame);
  }, [instant]);

  const shownLine = reduced ? script.length - 1 : line;
  const offset = reduced ? 0 : Math.max(0, line - windowLines + 1);

  return (
    <div
      ref={panelRef}
      aria-hidden="true"
      className="relative flex w-full max-w-[604px] flex-col overflow-hidden rounded-3xl bg-tint @container lg:h-full"
    >
      <div
        ref={viewportRef}
        className="h-[calc(10.8em+2rem)] overflow-hidden px-3 py-4 font-mono text-[clamp(0.4rem,2.8cqw,0.95rem)] leading-[1.35] sm:px-5 lg:absolute lg:inset-0 lg:h-auto [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_84%,transparent)]"
      >
        <div
          className={
            instant
              ? "transition-none"
              : "transition-transform duration-300 ease-out"
          }
          style={{ transform: `translateY(-${offset * LINE_HEIGHT}em)` }}
        >
          {script.map((tokens, index) => {
            if (index > shownLine) return null;
            const typed = index < shownLine ? lineLengths[index] : char;
            return (
              <div key={index} className="flex whitespace-pre">
                <span>
                  {renderTokens(tokens, typed)}
                  {index === shownLine && !reduced && line < script.length && (
                    <span className="code-caret ml-0.5 inline-block h-[1.05em] w-[0.5ch] translate-y-[0.2em] bg-cobalt" />
                  )}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
