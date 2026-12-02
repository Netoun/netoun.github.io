import { describe, expect, it } from "vitest";
import { experiences } from "@/features/experiences/data/experiences-data";
import { projects } from "@/features/projects/data/projects-data";
import { PRACTICES, STACK_TOOLS } from "@/features/skills/data/skills-data";
import {
  CV_COPY,
  CV_FOLDED_CLIENTS,
  CV_LOCALES,
  CV_PRACTICE_ORDER,
  CV_PROJECT_TITLES,
  CV_SITE_ONLY_PROJECTS,
  CV_SITE_ONLY_TOOLS,
} from "./cv-copy.data";
import { cvFingerprint, toCvSheet } from "./cv-sheet.data";

const sorted = (keys: string[]) => keys.toSorted();
const jobSlugs = experiences.map((job) => job.slug);
const clientTitles = experiences.flatMap((job) => job.projects.map((project) => project.title));
const practiceIds = PRACTICES.map((practice) => practice.id);

describe.each(CV_LOCALES)("cv copy (%s)", (locale) => {
  const copy = CV_COPY[locale];

  it("has one line per job, client project and project, and no other", () => {
    expect(sorted(Object.keys(copy.jobs))).toEqual(sorted(jobSlugs));
    expect(sorted([...Object.keys(copy.clients), ...CV_FOLDED_CLIENTS])).toEqual(
      sorted(clientTitles),
    );
    expect(sorted([...Object.keys(copy.projects), ...CV_SITE_ONLY_PROJECTS])).toEqual(
      sorted(projects.map((p) => p.slug)),
    );
  });

  it("only overrides what the site's data names", () => {
    expect(Object.keys(copy.clients)).toEqual(
      expect.arrayContaining(Object.keys(copy.clientFacts)),
    );
    expect(practiceIds).toEqual(expect.arrayContaining(Object.keys(copy.practiceWith)));
    expect(practiceIds).toEqual(expect.arrayContaining(Object.keys(copy.practiceTitles ?? {})));
  });

  it("says every job's role again once it says one", () => {
    expect(sorted(Object.keys(copy.roles ?? copy.jobs))).toEqual(sorted(jobSlugs));
  });
});

describe("cv copy", () => {
  it("orders every practice, and no other", () => {
    expect(sorted(CV_PRACTICE_ORDER)).toEqual(sorted(practiceIds));
  });

  it("only drops or retitles what the site's data names", () => {
    expect(projects.map((p) => p.slug)).toEqual(
      expect.arrayContaining(Object.keys(CV_PROJECT_TITLES)),
    );
    expect(STACK_TOOLS).toEqual(expect.arrayContaining(CV_SITE_ONLY_TOOLS));
  });
});

describe("toCvSheet", () => {
  const sheet = toCvSheet("2026-10", "en");

  it("counts periods and the uptime to the given month, as the work log does", () => {
    const [current, ...past] = sheet.jobs;
    expect(current).toMatchObject({ company: "Lonestone", period: "JUL 2021 – NOW", isOpen: true });
    expect(current.duration).toBe("5Y 3M");
    expect(past.map((job) => job.period)).toEqual(["JUL 2019 – JUL 2021", "SEP 2017 – JUL 2019"]);
    expect(sheet.contacts.find((contact) => contact.key === "Uptime")?.value).toBe(
      "9Y 1M · since SEP 2017",
    );
  });

  it("says the same dates, roles and labels in French", () => {
    const french = toCvSheet("2026-10", "fr");
    const [current, ...past] = french.jobs;
    expect(current).toMatchObject({
      role: "Ingénieur full-stack",
      period: "07/2021 – AUJ.",
      duration: "5A 3M",
    });
    expect(past.map((job) => job.period)).toEqual(["07/2019 – 07/2021", "09/2017 – 07/2019"]);
    expect(french.contacts.find((contact) => contact.key === "Uptime")?.value).toBe(
      "9A 1M · depuis 09/2017",
    );
    expect(french.labels.sections.experience).toBe("Expérience");
    expect(french.jobs.map((job) => job.company)).toEqual(sheet.jobs.map((job) => job.company));
    expect(french.projects.map((project) => project.url)).toEqual(
      sheet.projects.map((project) => project.url),
    );
  });

  it("folds the listed-by-site-only client projects into one closing line", () => {
    const lonestone = sheet.jobs.find((job) => job.slug === "lonestone");
    expect(lonestone?.clients.map((client) => client.title)).toEqual([
      "DigiLog",
      "Cuevr",
      "Mon Rét@b' d'abord",
    ]);
    expect(lonestone?.foldedClients).toBe("corporate websites, e.g. Desoutter");
  });

  it("prints the mail address, not the mailto link", () => {
    expect(sheet.contacts.find((contact) => contact.key === "Mail")).toEqual({
      key: "Mail",
      value: "netoun@proton.me",
      href: "mailto:netoun@proton.me",
    });
  });

  it("lists the projects newest first and the stack once, without the site-only entries", () => {
    const dateOf = new Map(projects.map((project) => [project.slug, project.date]));
    const dates = sheet.projects.map((project) => dateOf.get(project.slug));
    expect(dates).toEqual(dates.toSorted().toReversed());
    const slugs = sheet.projects.map((project) => project.slug);
    for (const slug of CV_SITE_ONLY_PROJECTS) expect(slugs).not.toContain(slug);
    expect(sheet.stack.flatMap((group) => group.tools).toSorted()).toEqual(
      STACK_TOOLS.filter((tool) => !CV_SITE_ONLY_TOOLS.includes(tool)).toSorted(),
    );
  });
});

describe("cvFingerprint", () => {
  it("reads the content, not the calendar", () => {
    expect(cvFingerprint()).toMatch(/^[0-9a-f]{8}$/);
    expect(cvFingerprint()).toBe(cvFingerprint());
  });
});
