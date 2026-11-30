import { ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useLanguage } from "@/i18n/LanguageProvider";
import type { Project } from "@/types/project";

export function ProjectCard({ project }: { project: Project }) {
  const { t, language } = useLanguage();
  const description = language === "en" ? project.en?.description ?? project.description : project.description;

  const content = (
    <>
      <div className="project-card-visual">
        {project.image ? (
          <img src={project.image} alt={t.projects.imageAlt(project.title)} loading="lazy" />
        ) : (
          <div className="project-image-fallback" aria-hidden="true" />
        )}
        <span className="project-card-kicker">{language === "en" ? "FEATURED PROJECT" : "PROJETO EM DESTAQUE"}</span>
        <span className="project-card-visual-title" aria-hidden="true">
          MOVIE<span>CHALLENGE</span>
        </span>
      </div>
      <div className="project-card-content">
        <div className="project-card-heading">
          <div>
            <span className="project-card-status">
              <i aria-hidden="true" /> {language === "en" ? "LIVE PROJECT" : "PROJETO ONLINE"}
            </span>
            <h3>{project.title}</h3>
          </div>
          <span className="project-card-arrow" aria-hidden="true"><ArrowUpRight size={19} /></span>
        </div>
        <p>{description}</p>
        <ul aria-label={t.projects.technologiesLabel}>
          {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
        <span className="project-link">
          {language === "en" ? "Explore project" : "Conhecer projeto"} <ArrowUpRight size={15} />
        </span>
      </div>
    </>
  );

  return project.externalUrl ? (
    <article className="project-card project-card--featured" data-reveal>
      <a className="project-card-anchor" href={project.externalUrl} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} — ${language === "en" ? "opens in a new tab" : "abre em uma nova aba"}`}>
        {content}
      </a>
    </article>
  ) : (
    <article className="project-card" data-reveal>
      {project.image ? <img src={project.image} alt={t.projects.imageAlt(project.title)} loading="lazy" /> : <div className="project-image-fallback" aria-hidden="true" />}
      <div className="project-card-content">
        <h3>{project.title}</h3>
        <p>{description}</p>
        <ul aria-label={t.projects.technologiesLabel}>{project.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
        <Link to="/projetos/$slug" params={{ slug: project.slug }} className="project-link">
          {t.projects.viewProject} <ArrowUpRight size={16} />
        </Link>
      </div>
    </article>
  );
}
