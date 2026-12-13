"use client";

import { Fragment, useState } from "react";
import type { Project } from "@/types/project";
import ProjectCard from "./ProjectCard";
import { useLang } from "../i18n/LanguageProvider";

const src = (value: string) => (/^(https?:|\/)/.test(value) ? value : `/${value}`);

const lines = (title: string) =>
  title.split("|").map((part, i) => (
    <Fragment key={i}>
      {i > 0 && <br />}
      {part.trim()}
    </Fragment>
  ));

const FILTER_KEYS = [
  "all",
  "saudi",
  "egypt",
  "ecommerce",
  "website",
  "dashboard",
  "landing",
] as const;

const PROJECTS_PER_LOAD = 6;

export default function Projects({ projects }: { projects: Project[] }) {
  const { t, lang } = useLang();
  const [currentFilter, setCurrentFilter] = useState("all");
  const [visibleCount, setVisibleCount] = useState(PROJECTS_PER_LOAD);

  const filteredProjects = projects.filter((p) => {
    if (currentFilter === "all") return true;
    return p.market === currentFilter || p.category === currentFilter;
  });

  const visibleProjects = filteredProjects.slice(0, visibleCount);
  const remaining = filteredProjects.length - visibleCount;
  const countToShow = Math.min(PROJECTS_PER_LOAD, remaining);

  const handleFilter = (filter: string) => {
    setCurrentFilter(filter);
    setVisibleCount(PROJECTS_PER_LOAD);
  };

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + PROJECTS_PER_LOAD);
  };

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const navbar = document.getElementById("navbar");
      const offset = navbar ? navbar.offsetHeight : 70;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const filters = FILTER_KEYS.map((key) => ({
    key,
    label: t.projects.filters[key],
  }));

  return (
    <section className="section projects" id="projects">
      <div className="container">
        <div className="section-label reveal">{t.projects.label}</div>
        <h2 className="section-title reveal">
          {t.projects.title1}
          <br />
          <span className="accent">{t.projects.title2}</span>
        </h2>
        <p className="section-sub reveal">{t.projects.sub}</p>

        <div className="project-filters reveal">
          {filters.map((f) => (
            <button
              key={f.key}
              className={`filter-btn${
                currentFilter === f.key ? " active" : ""
              }`}
              data-filter={f.key}
              onClick={() => handleFilter(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="projects-featured" id="projectsGrid">
          {visibleProjects.map((p, i) => {
            const ar = lang === "ar";
            const pick = (en: string | null, arabic: string | null) =>
              (ar && arabic) || en || "";
            const live = p.live_label === "liveDemo" ? "liveDemo" : "liveSite";
            return (
              <ProjectCard
                key={p.id}
                country={p.market ?? ""}
                type={p.category ?? ""}
                countryBadge={pick(p.country_badge, p.country_badge_ar)}
                typeBadge={pick(p.type_badge, p.type_badge_ar)}
                roleBadge={pick(p.role_badge, p.role_badge_ar)}
                title={lines(pick(p.title, p.title_ar))}
                desc={pick(p.short_description, p.short_description_ar)}
                features={ar && p.features_ar.length ? p.features_ar : p.features}
                techLine={p.technologies.join(" · ")}
                links={
                  <>
                    {p.live_url && (
                      <a href={p.live_url} target="_blank" rel="noopener noreferrer"
                        className="btn btn-primary btn-sm">
                        {t.projects[live]}
                      </a>
                    )}
                    {p.github_url && (
                      <a href={p.github_url} target="_blank" rel="noopener noreferrer"
                        className="btn btn-outline btn-sm">
                        {t.projects[p.live_url ? "github" : "githubArrow"]}
                      </a>
                    )}
                    {p.live_label === "demoSoon" && (
                      <span className="deployment-badge">{t.projects.demoSoon}</span>
                    )}
                    {p.live_label === "deploying" && (
                      <span className="deployment-badge">🚧 Deployment in Progress</span>
                    )}
                  </>
                }
                imageSrc={p.cover_image ? src(p.cover_image) : "/favicon.ico"}
                imageAlt={p.image_alt || p.title.replace("|", " ")}
                imageLabel={p.image_label || p.title.replace("|", "·")}
                num={String(i + 1).padStart(2, "0")}
                reverse={i % 2 === 1}
              />
            );
          })}
        </div>

        {remaining > 0 && (
          <div className="projects-load-more reveal">
            <button
              id="loadMoreProjects"
              className="load-more-btn"
              onClick={handleLoadMore}
            >
              {t.projects.loadMore}
              <span className="load-more-count">
                {t.projects.loadMoreCount(countToShow)}
              </span>
              <span className="load-more-arrow">↓</span>
            </button>
          </div>
        )}

        <div className="projects-view-all reveal">
          <p className="pva-note">{t.projects.viewAllNote}</p>
          <a
            href="#contact"
            className="btn btn-outline"
            onClick={(e) => handleAnchorClick(e, "#contact")}
          >
            {t.projects.viewAllButton}
          </a>
        </div>
      </div>
    </section>
  );
}
