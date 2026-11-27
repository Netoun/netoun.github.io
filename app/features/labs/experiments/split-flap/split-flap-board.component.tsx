import { assignInlineVars } from "@vanilla-extract/dynamic";
import { memo } from "react";
import { BOARD_COLS, DRUM, type BoardState } from "./split-flap-drum";
import * as styles from "./split-flap-board.css";

const isMark = (glyph: string) => glyph === "_" || glyph === "❯";

interface HalfProps {
  glyph: string;
  className: string;
  half: "top" | "bottom";
}

function Half({ glyph, className, half }: HalfProps) {
  return (
    <span className={className}>
      <span className={styles.glyph} data-half={half} data-mark={isMark(glyph) || undefined}>
        {glyph}
      </span>
    </span>
  );
}

interface FlapProps {
  current: number;
  previous: number;
  flips: number;
  steps?: number;
  moving: boolean;
}

const Flap = memo(function Flap({ current, previous, flips, steps, moving }: FlapProps) {
  const next = DRUM[current];
  const old = DRUM[previous];
  const parity = flips === 0 ? undefined : flips % 2 === 0 ? "b" : "a";

  return (
    <span className={styles.cell}>
      <span className={styles.flap} data-parity={parity}>
        <Half glyph={next} half="top" className={styles.staticTop} />
        <span className={styles.staticBottom}>
          <span className={styles.glyph} data-half="bottom" data-mark={isMark(old) || undefined}>
            {old}
          </span>
          <span className={styles.shade} />
        </span>
        <Half glyph={old} half="top" className={styles.leafTop} />
        <Half glyph={next} half="bottom" className={styles.leafBottom} />
        <span className={styles.hinge} />
      </span>
      {steps !== undefined && (
        <span className={styles.steps} data-moving={moving || undefined}>
          {String(steps).padStart(2, "0")}
        </span>
      )}
    </span>
  );
});

export interface SplitFlapBoardProps {
  state: BoardState;
  targets: readonly number[];
  flipMs: number;
  steps?: readonly number[];
  label: string;
}

export function SplitFlapBoard({ state, targets, flipMs, steps, label }: SplitFlapBoardProps) {
  const rows = Math.ceil(state.current.length / BOARD_COLS);

  return (
    <div
      className={styles.board}
      style={assignInlineVars({ [styles.flipDuration]: `${flipMs}ms` })}
    >
      <span className={styles.srOnly}>{label}</span>
      {Array.from({ length: rows }, (_, row) => (
        <span key={row} className={styles.row} aria-hidden="true">
          {state.current.slice(row * BOARD_COLS, (row + 1) * BOARD_COLS).map((current, col) => {
            const index = row * BOARD_COLS + col;
            return (
              <Flap
                // oxlint-disable-next-line react/no-array-index-key
                key={index}
                current={current}
                previous={state.previous[index]}
                flips={state.flips[index]}
                steps={steps?.[index]}
                moving={current !== targets[index]}
              />
            );
          })}
        </span>
      ))}
    </div>
  );
}
