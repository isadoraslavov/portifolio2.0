import { Header } from "@/components/portfolio/header"
import { HeroSection } from "@/components/portfolio/hero-section"
import { AboutSection } from "@/components/portfolio/about-section"
import { SkillsSection } from "@/components/portfolio/skills-section"
import { ProjectSection } from "@/components/portfolio/project-section"
import { GithubSection } from "@/components/portfolio/github-section"
import { DocumentationSection } from "@/components/portfolio/documentation-section"
import { ContactSection } from "@/components/portfolio/contact-section"
import { Footer } from "@/components/portfolio/footer"

export default function PortfolioPage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectSection />
        <GithubSection />
        <DocumentationSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
