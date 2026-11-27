import { Footer } from "@/components/layouts/footer/footer.component";
import { WelcomeSectionsNav } from "../components/welcome-sections-nav/welcome-sections-nav.component";
import { contactLinks } from "@/features/site/data/contact-links.data";
import { siteStatus } from "@/features/site/data/site-status.data";
import { footerLabs, footerRackLabHref, footerResume } from "../data/footer-status.data";
import { WelcomeExperienceSection } from "../sections/welcome-experience/welcome-experience.section";
import { WelcomeHeroSection } from "../sections/welcome-hero/welcome-hero.section";
import { WelcomeProjectsSection } from "../sections/welcome-projects/welcome-projects.section";
import { WelcomeSkillsSection } from "../sections/welcome-skills/welcome-skills.section";

const PAGE_TITLE = "Netoun - Full-stack engineer";
const PAGE_DESCRIPTION =
  "Nicolas Coulonnier (Netoun), full-stack engineer at Lonestone in Nantes: React, TypeScript, NestJS in production; WebGL, CSS 3D and canvas Labs with source.";
const SHARE_DESCRIPTION =
  "Full-stack engineer at Lonestone, Nantes. Labs: WebGL, CSS 3D and canvas experiments with their source.";

export function meta() {
  return [
    { title: PAGE_TITLE },
    {
      name: "description",
      content: PAGE_DESCRIPTION,
    },
    { name: "author", content: "Nicolas Coulonnier" },
    { name: "robots", content: "index, follow" },

    { property: "og:title", content: PAGE_TITLE },
    { property: "og:description", content: SHARE_DESCRIPTION },
    { property: "og:url", content: "https://www.netoun.com" },

    { name: "twitter:title", content: PAGE_TITLE },
    { name: "twitter:description", content: SHARE_DESCRIPTION },

    { tagName: "link", rel: "canonical", href: "https://www.netoun.com" },
  ];
}

export default function Welcome() {
  return (
    <>
      <main>
        <WelcomeSectionsNav />
        <WelcomeHeroSection />
        <WelcomeProjectsSection />
        <WelcomeExperienceSection />
        <WelcomeSkillsSection />
      </main>
      <Footer
        id="contact"
        links={contactLinks}
        labs={footerLabs}
        rackLabHref={footerRackLabHref}
        status={siteStatus}
        file={footerResume}
      />
    </>
  );
}
