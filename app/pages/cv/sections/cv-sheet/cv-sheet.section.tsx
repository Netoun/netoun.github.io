import clsx from "clsx";
import { siteStatus } from "@/features/site/data/site-status.data";
import type { CvLocale } from "../../data/cv-copy.data";
import { cvFingerprint, toCvSheet } from "../../data/cv-sheet.data";
import { CvSheetEducation } from "./components/education/cv-sheet-education.component";
import { CvSheetHeader } from "./components/header/cv-sheet-header.component";
import { CvSheetLog } from "./components/log/cv-sheet-log.component";
import { CvSheetPointer } from "./components/pointer/cv-sheet-pointer.component";
import { CvSheetPractices } from "./components/practices/cv-sheet-practices.component";
import { CvSheetProcesses } from "./components/processes/cv-sheet-processes.component";
import { CvSheetStack } from "./components/stack/cv-sheet-stack.component";
import { CvSheetStatus } from "./components/status/cv-sheet-status.component";
import { CvSheetTitle } from "./components/title/cv-sheet-title.component";
import * as styles from "./cv-sheet.css";

const BUILD_MONTH = __BUILD_DATE__.slice(0, 7);

interface CvSheetSectionProps {
  locale: CvLocale;
}

export function CvSheetSection({ locale }: CvSheetSectionProps) {
  const sheet = toCvSheet(BUILD_MONTH, locale);
  const { sections } = sheet.labels;

  return (
    <div className={styles.frame}>
      <article className={styles.sheet} data-cv-fingerprint={cvFingerprint()}>
        <div className={styles.page} data-cv-page>
          <CvSheetHeader
            name={sheet.name}
            tagline={sheet.tagline}
            lead={sheet.lead}
            contacts={sheet.contacts}
          />
          <div className={styles.rule} />
          <div className={styles.columns}>
            <div className={styles.column}>
              <section
                className={clsx(styles.block, styles.spare.experience)}
                aria-labelledby="cv-experience"
              >
                <CvSheetTitle id="cv-experience" command="git log --graph">
                  {sections.experience}
                </CvSheetTitle>
                <CvSheetLog jobs={sheet.jobs} moreLabel={sheet.labels.moreClients} />
              </section>
              <section
                className={clsx(styles.block, styles.spare.projects)}
                aria-labelledby="cv-projects"
              >
                <CvSheetTitle id="cv-projects">{sections.projects}</CvSheetTitle>
                <CvSheetProcesses projects={sheet.projects} />
              </section>
            </div>
            <div className={styles.column}>
              <section className={styles.block} aria-labelledby="cv-stack">
                <CvSheetTitle id="cv-stack">{sections.stack}</CvSheetTitle>
                <CvSheetStack groups={sheet.stack} />
              </section>
              <section className={styles.block} aria-labelledby="cv-practices">
                <CvSheetTitle id="cv-practices">{sections.practices}</CvSheetTitle>
                <CvSheetPractices practices={sheet.practices} />
              </section>
              <section className={styles.block} aria-labelledby="cv-education">
                <CvSheetTitle id="cv-education">{sections.education}</CvSheetTitle>
                <CvSheetEducation education={sheet.education} languages={sheet.languages} />
              </section>
              <CvSheetPointer
                className={styles.pointer}
                label={sheet.labels.pointerLabel}
                text={sheet.labels.pointer}
              />
            </div>
          </div>
          <CvSheetStatus
            host={siteStatus.host}
            buildDate={siteStatus.buildDate}
            commit={siteStatus.commit}
            sourceUrl={siteStatus.sourceUrl}
          />
        </div>
      </article>
    </div>
  );
}
