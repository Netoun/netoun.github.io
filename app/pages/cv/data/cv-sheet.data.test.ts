import { describe, expect, it } from "vitest";
import { experiences } from "@/features/experiences/data/experiences-data";
import { projects } from "@/features/projects/data/projects-data";
import { PRACTICES, STACK_TOOLS } from "@/features/skills/data/skills-data";
import {
  CV_CLIENT_FACTS,
  CV_CLIENTS,
  CV_FOLDED_CLIENTS,
  CV_JOBS,
  CV_PRACTICE_ORDER,
  CV_PRACTICE_WITH,
  CV_PROJECT_TITLES,
  CV_PROJECTS,
  CV_SITE_ONLY_PROJECTS,
  CV_SITE_ONLY_TOOLS,
} from "./cv-copy.data";
import { cvFingerprint, toCvSheet } from "./cv-sheet.data";

const sorted = (keys: string[]) => keys.toSorted();

describe("cv copy", () => {
  it("has one line per job, client project and project, and no other", () => {
    expect(sorted(Object.keys(CV_JOBS))).toEqual(sorted(experiences.map((job) => job.slug)));
    expect(sorted([...Object.keys(CV_CLIENTS), ...CV_FOLDED_CLIENTS])).toEqual(
      sorted(experiences.flatMap((job) => job.projects.map((project) => project.title))),
    );
    expect(sorted([...Object.keys(CV_PROJECTS), ...CV_SITE_ONLY_PROJECTS])).toEqual(
      sorted(projects.map((p) => p.slug)),
    );
  });

  it("orders every practice, and no other", () => {
    expect(sorted(CV_PRACTICE_ORDER)).toEqual(sorted(PRACTICES.map((practice) => practice.id)));
  });

  it("only overrides what the site's data names", () => {
    expect(Object.keys(CV_CLIENTS)).toEqual(expect.arrayContaining(Object.keys(CV_CLIENT_FACTS)));
    expect(Object.keys(CV_PROJECTS)).toEqual(
      expect.arrayContaining(Object.keys(CV_PROJECT_TITLES)),
    );
    expect(CV_PRACTICE_ORDER).toEqual(expect.arrayContaining(Object.keys(CV_PRACTICE_WITH)));
    expect(STACK_TOOLS).toEqual(expect.arrayContaining(CV_SITE_ONLY_TOOLS));
  });
});

describe("toCvSheet", () => {
  const sheet = toCvSheet("2026-10");

  it("counts periods and the uptime to the given month, as the work log does", () => {
    const [current, ...past] = sheet.jobs;
    expect(current).toMatchObject({ company: "Lonestone", period: "JUL 2021 – NOW", isOpen: true });
    expect(current.duration).toBe("5Y 3M");
    expect(past.map((job) => job.period)).toEqual(["JUL 2019 – JUL 2021", "SEP 2017 – JUL 2019"]);
    expect(sheet.contacts.find((contact) => contact.key === "Uptime")?.value).toBe(
      "9Y 1M · since SEP 2017",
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
