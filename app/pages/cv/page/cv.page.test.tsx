import { render, screen, within } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it } from "vitest";
import { toAddress } from "@/features/projects/data/project-processes";
import { projects } from "@/features/projects/data/projects-data";
import { contactLinks } from "@/features/site/data/contact-links.data";
import CvFrPage, { meta as frenchMeta } from "./cv-fr.page";
import CvPage, { meta } from "./cv.page";

function renderPage(path = "/cv/") {
  const router = createMemoryRouter(
    [
      { path: "/cv/", element: <CvPage /> },
      { path: "/cv/fr/", element: <CvFrPage /> },
    ],
    { initialEntries: [path] },
  );
  return render(<RouterProvider router={router} />);
}

describe("CvPage", () => {
  it("prints one sheet: the name, then the home's sections, without the Labs", () => {
    renderPage();
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Nicolas Coulonnier");
    expect(
      screen.getAllByRole("heading", { level: 2 }).map((heading) => heading.textContent),
    ).toEqual(["Experience", "Projects", "Stack", "Agents & LLM", "Education & languages"]);
  });

  it("reads the work log, the projects and the contacts from the site's data", () => {
    renderPage();
    const experience = screen.getByRole("region", { name: "Experience" });
    expect(within(experience).getByText("Lonestone")).toBeInTheDocument();
    expect(within(experience).getByText(/more client work, not listed/)).toBeInTheDocument();
    expect(
      within(experience).getByText(/corporate websites, e\.g\. Desoutter/),
    ).toBeInTheDocument();
    const [project] = projects;
    if (!project) throw new Error("no project");
    // The address breaks after its slashes (`<wbr>`), so its text, not its accessible name.
    const address = screen.getByText(
      (_, element) =>
        element?.tagName === "A" && element.textContent === `${toAddress(project.url)}\u00a0↗`,
    );
    expect(address).toHaveAttribute("href", project.url);
    const mail = contactLinks.find((link) => link.url.startsWith("mailto:"));
    if (!mail) throw new Error("no mail link");
    expect(screen.getByRole("link", { name: mail.url.slice("mailto:".length) })).toHaveAttribute(
      "href",
      mail.url,
    );
  });

  it("offers the PDF and the way home, and stays out of search", () => {
    renderPage();
    expect(screen.getByRole("link", { name: /download pdf/i })).toHaveAttribute(
      "href",
      "/nicolas-coulonnier-cv.pdf",
    );
    const breadcrumb = screen.getByRole("navigation", { name: "Breadcrumb" });
    expect(within(breadcrumb).getByRole("link", { name: "netoun.com" })).toHaveAttribute(
      "href",
      "/",
    );
    expect(meta()).toContainEqual({ name: "robots", content: "noindex, follow" });
  });

  it("offers the French sheet", () => {
    renderPage();
    const languages = screen.getByRole("navigation", { name: "Language" });
    expect(within(languages).getByRole("link", { name: "Français" })).toHaveAttribute(
      "href",
      "/cv/fr/",
    );
    expect(within(languages).queryByRole("link", { name: "English" })).not.toBeInTheDocument();
  });
});

describe("CvFrPage", () => {
  it("prints the same sheet in French, and says so", () => {
    renderPage("/cv/fr/");
    expect(screen.getByRole("main")).toHaveAttribute("lang", "fr");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Nicolas Coulonnier");
    expect(
      screen.getAllByRole("heading", { level: 2 }).map((heading) => heading.textContent),
    ).toEqual(["Expérience", "Projets", "Stack", "Agents & LLM", "Formation & langues"]);
  });

  it("offers its own PDF and the English sheet, and stays out of search", () => {
    renderPage("/cv/fr/");
    expect(screen.getByRole("link", { name: /télécharger le pdf/i })).toHaveAttribute(
      "href",
      "/nicolas-coulonnier-cv-fr.pdf",
    );
    const languages = screen.getByRole("navigation", { name: "Langue" });
    expect(within(languages).getByRole("link", { name: "English" })).toHaveAttribute(
      "href",
      "/cv/",
    );
    expect(frenchMeta()).toContainEqual({ name: "robots", content: "noindex, follow" });
    expect(frenchMeta()).toContainEqual({
      tagName: "link",
      rel: "canonical",
      href: expect.stringMatching(/\/cv\/fr\/$/),
    });
  });
});
