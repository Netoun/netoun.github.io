import { Glyph } from "@/components/primitives/glyph/glyph.component";
import { Tag } from "@/components/primitives/tag/tag.component";
import { STACK_DOMAINS } from "../../data/experience-log";
import type {
  StackDomain,
  LogBranch,
  LogCommit,
  LogGroup,
  LogRef,
  LogRow,
  LogSummary,
} from "../../data/experience-log";
import { type ComponentProps, type ReactNode, useRef } from "react";
import { useBranchHover } from "../../hooks/use-branch-hover.hook";
import { useLineSnap } from "../../hooks/use-line-snap.hook";
import { ExperienceLogGraph } from "./components/experience-log-graph/experience-log-graph.component";
import * as styles from "./experience-log.css";

const DOMAIN_LABEL = {
  frontend: "FRONTEND",
  backend: "BACKEND",
  creative: "CREATIVE",
  systems: "SYSTEMS & AI",
} as const;

type CommitRow = Extract<LogRow, { kind: "commit" }>;
type MainRun = NonNullable<ComponentProps<typeof ExperienceLogGraph>["main"]>;
type BranchHover = ReturnType<typeof useBranchHover>;

interface RowAttrs {
  className: string;
  "data-row": number;
  "data-line-row": string;
}

function isCommitRow(row: LogRow): row is CommitRow {
  return row.kind === "commit";
}

export interface ExperienceLogProps {
  groups: LogGroup[];
  summary: LogSummary;
  litBranch: string | null;
  onLitBranchChange: (slug: string | null) => void;
}

export function ExperienceLog({
  groups,
  summary,
  litBranch,
  onLitBranchChange,
}: ExperienceLogProps) {
  const lit = groups.find((group) => group.branch.slug === litBranch)?.branch;
  const laneDomains = STACK_DOMAINS.filter((domain) =>
    groups.some((group) => group.branch.domain === domain),
  );
  const hover = useBranchHover(onLitBranchChange);
  const logRef = useRef<HTMLDivElement>(null);
  useLineSnap(logRef, styles.linesVar);

  return (
    <div className={styles.logStyle} ref={logRef}>
      <div className={styles.commandLineStyle}>
        <p className={styles.terminalStyle} aria-hidden="true">
          <span className={styles.terminalPromptStyle}>$</span>
          <span className={styles.commandTextStyle}>
            netoun log --graph{" "}
            <span className={styles.argStyle({ domain: lit?.domain ?? "none" })}>
              {lit?.slug ?? "--all"}
            </span>
          </span>
          <Glyph className={styles.terminalCursorStyle}>▐</Glyph>
        </p>
        <p className={styles.totalStyle}>
          SINCE {summary.since} · {summary.total}
        </p>
      </div>

      <ol className={styles.groupsStyle} aria-label="Work history, newest first">
        {groups.map((group, index) => (
          <ExperienceLogGroup
            key={group.branch.slug}
            group={group}
            litBranch={litBranch}
            hover={hover}
            firstRow={groups.slice(0, index).reduce((sum, earlier) => sum + earlier.rows.length, 0)}
          />
        ))}
      </ol>

      <div className={styles.footStyle} aria-hidden="true">
        <span className={styles.endStyle}>
          (END)<Glyph className={styles.cursorStyle}>▐</Glyph>
        </span>
        <span className={styles.legendStyle}>
          <span>LANE = MAIN STACK DOMAIN</span>
          {laneDomains.map((domain) => (
            <span key={domain} className={styles.legendItemStyle}>
              <span className={styles.legendSwatchStyle({ domain })} />
              {DOMAIN_LABEL[domain]}
            </span>
          ))}
        </span>
      </div>
    </div>
  );
}

interface ExperienceLogGroupProps {
  group: LogGroup;
  litBranch: string | null;
  hover: BranchHover;
  firstRow: number;
}

function ExperienceLogGroup({
  group: { branch, rows, main },
  litBranch,
  hover,
  firstRow,
}: ExperienceLogGroupProps) {
  let printOrder = firstRow;
  const rowProps = (): RowAttrs => ({
    className: styles.rowStyle,
    "data-row": printOrder++,
    "data-line-row": "",
  });

  const tipAt = rows.findIndex((row) => row.kind === "tip");
  const lead = rows.slice(0, tipAt);
  const tip = rows[tipAt];
  const commits = rows.filter(isCommitRow);
  const trail = rows.slice(tipAt + 1 + commits.length);
  const dimmed = litBranch !== null && litBranch !== branch.slug;
  const mainRun: MainRun = main === "behind" ? "wait" : "rail";
  const branchSpan = 1 + commits.length;
  const along = (index: number) => (index + 0.5) / branchSpan;

  return (
    <li
      className={styles.groupStyle({ domain: branch.domain })}
      data-dimmed={dimmed ? "" : undefined}
    >
      {lead.map((row) => (
        <div key={row.kind} {...rowProps()} aria-hidden="true">
          <ExperienceLogGraph row={row} main={mainRun} />
          <MachineRow row={row} branch={branch} />
        </div>
      ))}

      {tip?.kind === "tip" && (
        <>
          <div {...rowProps()}>
            <ExperienceLogGraph row={tip} main={mainRun} along={along(0)} />
            <span className={styles.trackStyle} aria-hidden="true" />
            <BranchTip
              branch={branch}
              hash={tip.hash}
              refs={tip.refs}
              refsHover={hover(branch.slug)}
            />
          </div>
          {commits.length > 0 && (
            <ul
              className={styles.commitListStyle}
              aria-label={`Client projects at ${branch.company}`}
            >
              {commits.map((row, index) => (
                <ExperienceLogCommit
                  key={row.commit.title}
                  row={row}
                  main={mainRun}
                  along={along(index + 1)}
                  rowAttrs={rowProps()}
                />
              ))}
            </ul>
          )}
        </>
      )}

      {trail.map((row) =>
        row.kind === "elided" ? (
          <div key="elided" {...rowProps()}>
            <ExperienceLogGraph row={row} main={mainRun} />
            <p className={styles.machineRowStyle} data-line-content="">
              <span aria-hidden="true">⋮</span> more client work, not listed
            </p>
          </div>
        ) : (
          <div key={row.kind} {...rowProps()} aria-hidden="true">
            <ExperienceLogGraph row={row} main={row.kind === "root" ? "none" : mainRun} />
            <MachineRow row={row} branch={branch} />
          </div>
        ),
      )}
    </li>
  );
}

interface ExperienceLogCommitProps {
  row: CommitRow;
  main: MainRun;
  along: number;
  rowAttrs: RowAttrs;
}

function ExperienceLogCommit({ row, main, along, rowAttrs }: ExperienceLogCommitProps) {
  return (
    <li {...rowAttrs}>
      <ExperienceLogGraph row={row} main={main} along={along} />
      <div className={styles.commitStyle} data-line-content="">
        <div className={styles.commitHeadStyle}>
          <h4 className={styles.commitTitleStyle}>{row.commit.title}</h4>
          <p className={styles.commitDomainStyle}>
            <span
              className={styles.commitLedStyle({
                domain: row.commit.domain,
              })}
              aria-hidden="true"
            />
            MOSTLY {DOMAIN_LABEL[row.commit.domain]}
          </p>
          <CommitStat hash={row.hash} commit={row.commit} />
        </div>
        <div className={styles.commitBodyStyle}>
          <AddedHunk domain={row.commit.domain} className={styles.commitDescriptionStyle}>
            <p className={styles.commitDescriptionTextStyle}>{row.commit.description}</p>
          </AddedHunk>
          <StackList tags={row.commit.stack} />
        </div>
      </div>
    </li>
  );
}

interface BranchTipProps {
  branch: LogBranch;
  hash: string;
  refs: LogRef[];
  refsHover: ReturnType<BranchHover>;
}

function BranchTip({ branch, hash, refs, refsHover }: BranchTipProps) {
  const mixLabel = STACK_DOMAINS.filter((domain) => branch.mix[domain] > 0)
    .map((domain) => `${branch.mix[domain]} ${DOMAIN_LABEL[domain]}`)
    .join(" · ");

  return (
    <div className={styles.tipStyle} data-line-content="">
      <div className={styles.tipColumnStyle}>
        <div className={styles.refsStyle} aria-hidden="true" {...refsHover}>
          <span className={styles.tipHashStyle}>{hash}</span>
          {refs.map((ref) => (
            <RefPill key={ref.label} logRef={ref} slug={branch.slug} />
          ))}
        </div>
        <h3 className={styles.companyStyle}>{branch.company}</h3>
        <p className={styles.roleStyle}>{branch.role}</p>
        <p className={styles.locationStyle}>{branch.location}</p>
        <div className={styles.mixStyle}>
          <span className={styles.mixLedsStyle} aria-hidden="true">
            {STACK_DOMAINS.flatMap((domain) =>
              Array.from({ length: branch.mix[domain] }, (_, index) => (
                <span key={`${domain}-${index}`} className={styles.mixLedStyle({ domain })} />
              )),
            )}
          </span>
          <p className={styles.mixLabelStyle}>{mixLabel}</p>
        </div>
      </div>
      <div className={styles.tipColumnStyle}>
        <p className={styles.periodStyle}>
          <span>
            <time dateTime={branch.start}>{branch.startLabel}</time> –{" "}
            {branch.end ? <time dateTime={branch.end}>{branch.endLabel}</time> : branch.endLabel}
          </span>
          <span className={styles.durationStyle}>&nbsp;· {branch.duration}</span>
        </p>
        {branch.description && (
          <AddedHunk domain="lane" className={styles.descriptionStyle}>
            <p className={styles.descriptionTextStyle}>{branch.description}</p>
          </AddedHunk>
        )}
        {branch.stack.length > 0 && <StackList tags={branch.stack} />}
      </div>
    </div>
  );
}

interface RefPillProps {
  logRef: LogRef;
  slug: string;
}

function RefPill({ logRef, slug }: RefPillProps) {
  if (logRef.kind === "head" && logRef.label.startsWith("HEAD -> ")) {
    return (
      <span className={styles.refStyle({ kind: "head" })}>
        <span className={styles.headLabelStyle}>HEAD</span>
        <span className={styles.headArrowStyle}>{"->"}</span>
        <span className={styles.headSlugStyle}>
          {logRef.label.slice("HEAD -> ".length) || slug}
        </span>
      </span>
    );
  }
  return <span className={styles.refStyle({ kind: logRef.kind })}>{logRef.label}</span>;
}

const PLUS_GUTTER = "+\n".repeat(16);

interface AddedHunkProps {
  domain: "lane" | StackDomain;
  className?: string;
  children: ReactNode;
}

function AddedHunk({ domain, className, children }: AddedHunkProps) {
  return (
    <div className={`${styles.diffStyle({ domain })}${className ? ` ${className}` : ""}`}>
      <span className={styles.diffGutterStyle} aria-hidden="true">
        {PLUS_GUTTER}
      </span>
      {children}
    </div>
  );
}

interface CommitStatProps {
  hash: string;
  commit: LogCommit;
}

function CommitStat({ hash, commit }: CommitStatProps) {
  const tools = commit.stack.length;
  return (
    <p className={styles.commitStatStyle} aria-hidden="true">
      <span className={styles.hashStyle}>{hash}</span>
      <span>
        stack | {tools}{" "}
        <span className={styles.statPlusStyle({ domain: commit.domain })}>{"+".repeat(tools)}</span>
      </span>
    </p>
  );
}

interface MachineRowProps {
  row: LogRow;
  branch: LogBranch;
}

function MachineRow({ row, branch }: MachineRowProps) {
  if (row.kind !== "merge" && row.kind !== "root") return null;
  return (
    <p className={styles.machineRowStyle} data-line-content="">
      <span className={styles.hashStyle}>{row.hash}</span>
      {row.kind === "merge" ? (
        <span>
          Merge branch &apos;<span className={styles.mergedNameStyle}>{branch.slug}</span>&apos;
        </span>
      ) : (
        <span>Initial commit</span>
      )}
      {row.refs.map((ref) => (
        <RefPill key={ref.label} logRef={ref} slug={branch.slug} />
      ))}
    </p>
  );
}

interface StackListProps {
  tags: string[];
}

function StackList({ tags }: StackListProps) {
  return (
    <ul className={styles.stackStyle} aria-label="Stack">
      {tags.map((tag) => (
        <li key={tag}>
          <Tag size="medium" mark="+">
            {tag}
          </Tag>
        </li>
      ))}
    </ul>
  );
}
