import { afterEach, describe, expect, it } from "vitest";
import { RESUME_HREF } from "@/features/site/data/resume.data";
import { describeClick } from "./use-analytics.hook";

const link = (href: string) => {
  const anchor = document.createElement("a");
  anchor.href = href;
  return anchor;
};

describe("describeClick", () => {
  afterEach(() => {
    window.history.replaceState(null, "", "/");
  });

  it("names a mailto link without its address", () => {
    expect(describeClick(link("mailto:someone@example.com"))).toEqual({ name: "contact-email" });
  });

  it("names a link out by its host and keeps the URL as the title", () => {
    expect(describeClick(link("https://github.com/netoun"))).toEqual({
      name: "outbound-github.com",
      title: "https://github.com/netoun",
    });
  });

  it("names the résumé with the page it was taken from", () => {
    window.history.replaceState(null, "", "/labs/");
    expect(describeClick(link(RESUME_HREF))).toEqual({ name: "cv-download", title: "/labs/" });
  });

  it("ignores links inside the site and non-web schemes", () => {
    expect(describeClick(link("/labs/"))).toBeUndefined();
    expect(describeClick(link("tel:+33000000000"))).toBeUndefined();
  });
});
