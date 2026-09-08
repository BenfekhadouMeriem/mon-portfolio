import { useState, useMemo, useRef, useEffect } from "react";
import { FaGithub, FaExternalLinkAlt, FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { useI18n } from "../../i18n/I18nProvider";
import globalAgriImg from "../assets/project/agri.png";
import hackathonImg from "../assets/project/hackathon.png";
import omcImg from "../assets/project/omc.png";
import suiqgameImg from "../assets/project/suiqgame.png";
import innoImg from "../assets/project/inno.png";
import appImg from "../assets/project/app1.png";
import conciergiteImg from "../assets/project/conciergiteImg.jpg";

export interface Project {
  image: string | null;
  descKey: string;
  repo: string | null;
  demo: string | null;
  tech: string;
}

export type TabKey = "web" | "mobile" | "desktop";

const ALL_PROJECTS: Record<TabKey, Project[]> = {
  web: [
    {
      image: conciergiteImg,
      descKey: "projects.desc.conciergite",
      repo: null,
      demo: "https://conciergite.com/",
      tech: "Next.js + React + PostgreSQL + Tailwind CSS",
    },
    {
      image: globalAgriImg,
      descKey: "projects.desc.agri",
      repo: null,
      demo: "https://global-agrifood.rf.gd/",
      tech: "Laravel + PHP + MySQL + Bootstrap",
    },
    {
      image: omcImg,
      descKey: "projects.desc.omc",
      repo: "https://github.com/BenfekhadouMeriem/porfolio-omc",
      demo: "https://benfekhadoumeriem.github.io/porfolio-omc/",
      tech: "React + Tailwind CSS",
    },
    {
      image: hackathonImg,
      descKey: "projects.desc.hackathon",
      repo: null,
      demo: "https://mysite-xi-rouge.vercel.app/",
      tech: "React + Tailwind CSS + Vite",
    },
    {
      image: null,
      descKey: "projects.desc.aufis",
      repo: null,
      demo: null,
      tech: "Laravel + PHP + MySQL",
    },
    {
      image: null,
      descKey: "projects.desc.fadia",
      repo: null,
      demo: "https://fadialahmad.com/",
      tech: "Next.js + React + Tailwind CSS",
    },
    {
      image: null,
      descKey: "projects.desc.menuqr",
      repo: null,
      demo: null,
      tech: "Laravel + PHP + MySQL",
    },
    {
      image: null,
      descKey: "projects.desc.chatbot",
      repo: null,
      demo: null,
      tech: "Laravel + PHP + API REST",
    },
    {
      image: suiqgameImg,
      descKey: "projects.desc.squid",
      repo: "https://github.com/BenfekhadouMeriem/squid-game",
      demo: "https://benfekhadoumeriem.github.io/squid-game/games/red-light-green-light.html",
      tech: "HTML + CSS + JavaScript",
    },
  ],
  desktop: [
    {
      image: innoImg,
      descKey: "projects.desc.inno",
      repo: null,
      demo: "https://drive.google.com/file/d/1_6gFQeVLIzz34WnUoTfzOpmfCgEs3Nfk/view?usp=sharing",
      tech: "PHP + SQLite",
    },
  ],
  mobile: [
    {
      image: appImg,
      descKey: "projects.desc.elearning",
      repo: null,
      demo: "https://drive.google.com/file/d/1tEJGk6vjWSZTI5d4cBsPnPGjTUI2Iekn/view?usp=sharing",
      tech: "Flutter + Dart + Firebase",
    },
  ],
};

const TABS: { key: TabKey; labelKey: string }[] = [
  { key: "web", labelKey: "projects.tab.web" },
  { key: "mobile", labelKey: "projects.tab.mobile" },
  { key: "desktop", labelKey: "projects.tab.desktop" },
];

const MAX_CHIPS = 4;
const ALL = "__all__";

const splitTech = (s: string) => s.split(/\s*\+\s*/).map((t) => t.trim()).filter(Boolean);

export default function Projects() {
  const { t, dir } = useI18n();
  const [activeTab, setActiveTab] = useState<TabKey>("web");
  const [stackFilter, setStackFilter] = useState(ALL);
  const [startIndex, setStartIndex] = useState(0);
  const [activeDot, setActiveDot] = useState(0);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const rtl = dir === "rtl";

  // Reset paging / filter when tab changes
  const onTabChange = (key: TabKey) => {
    setActiveTab(key);
    setStackFilter(ALL);
    setStartIndex(0);
    setActiveDot(0);
  };

  // Unique stack chips for current tab
  const stackOptions = useMemo(() => {
    const set = new Set<string>();
    ALL_PROJECTS[activeTab].forEach((p) => splitTech(p.tech).forEach((x) => set.add(x)));
    return [ALL, ...Array.from(set)];
  }, [activeTab]);

  const filteredProjects = useMemo(() => {
    const list = ALL_PROJECTS[activeTab];
    if (stackFilter === ALL) return list;
    return list.filter((p) =>
      splitTech(p.tech).some((x) => x.toLowerCase() === stackFilter.toLowerCase())
    );
  }, [activeTab, stackFilter]);

  const projectsToShow = filteredProjects.slice(startIndex, startIndex + 3);
  const totalProjects = filteredProjects.length;
  const canGoNext = startIndex + 3 < totalProjects;
  const canGoPrev = startIndex > 0;

  // Mobile snap: track active dot from scroll position (RTL-aware)
  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    const onScroll = () => {
      const card = el.querySelector<HTMLElement>(".project-card");
      if (!card) return;
      const w = card.getBoundingClientRect().width + 16;
      setActiveDot(Math.round(Math.abs(el.scrollLeft) / w));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [filteredProjects.length]);

  const scrollToIndex = (i: number) => {
    const el = gridRef.current;
    const card = el?.querySelector<HTMLElement>(".project-card");
    if (!el || !card) return;
    const w = card.getBoundingClientRect().width + 16;
    el.scrollTo({ left: rtl ? -w * i : w * i, behavior: "smooth" });
    setActiveDot(i);
  };

  return (
    <section id="projects" className="projects-section">
      <h2 className="project-title">{t("projects.title")}</h2>

      <div className="project-tabs">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            type="button"
            className={`tab ${activeTab === tab.key ? "active" : ""}`}
            onClick={() => onTabChange(tab.key)}
          >
            <span className="tab-text">{t(tab.labelKey)}</span>
          </button>
        ))}
      </div>

      {/* Stack filter chips */}
      {stackOptions.length > 2 && (
        <div className="stack-filters" role="tablist" aria-label={t("projects.filter.label")}>
          {stackOptions.map((s) => (
            <button
              key={s}
              type="button"
              className={`stack-filter ${stackFilter === s ? "active" : ""}`}
              onClick={() => {
                setStackFilter(s);
                setStartIndex(0);
              }}
            >
              {s === ALL ? t("projects.filter.all") : s}
            </button>
          ))}
        </div>
      )}

      <div className="projects-carousel">
        <button
          type="button"
          className={`arrow-btn ${!canGoPrev ? "disabled" : ""}`}
          onClick={() => canGoPrev && setStartIndex(startIndex - 3)}
          disabled={!canGoPrev}
          aria-label={t("projects.prev")}
        >
          {rtl ? <FaArrowRight /> : <FaArrowLeft />}
        </button>

        <div className="projects-grid" ref={gridRef}>
          {projectsToShow.length === 0 && (
            <div className="project-card empty">{t("projects.empty")}</div>
          )}
          {projectsToShow.map((project, index) => {
            const techs = splitTech(project.tech);
            const visible = techs.slice(0, MAX_CHIPS);
            const extra = techs.length - visible.length;
            return (
              <div className="project-card" key={project.descKey}>
                {project.image ? (
                  <div className="project-image-wrap">
                    <img
                      src={project.image}
                      alt={t("projects.imageAlt", { n: startIndex + index + 1 })}
                      className="project-image"
                      loading="lazy"
                    />
                  </div>
                ) : (
                  <div className="project-image-wrap project-image-placeholder" aria-hidden="true">
                    <span>{techs[0]}</span>
                  </div>
                )}
                <p className="project-desc">{t(project.descKey)}</p>
                <div className="project-tech-chips">
                  {visible.map((x, i) => (
                    <span className="tech-chip" key={i}>{x}</span>
                  ))}
                  {extra > 0 && <span className="tech-chip tech-chip-more">+{extra}</span>}
                </div>
                <div className="project-links">
                  {project.repo && (
                    <a href={project.repo} target="_blank" rel="noopener noreferrer">
                      <button type="button" className="repo-btn">
                        <span className="link-icon"><FaGithub /></span>
                        <span className="link-text">{t("projects.repo")}</span>
                      </button>
                    </a>
                  )}
                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noopener noreferrer">
                      <button type="button" className="demo-btn">
                        <span className="link-icon"><FaExternalLinkAlt /></span>
                        <span className="link-text">{t("projects.demo")}</span>
                      </button>
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <button
          type="button"
          className={`arrow-btn ${!canGoNext ? "disabled" : ""}`}
          onClick={() => canGoNext && setStartIndex(startIndex + 3)}
          disabled={!canGoNext}
          aria-label={t("projects.next")}
        >
          {rtl ? <FaArrowLeft /> : <FaArrowRight />}
        </button>
      </div>

      {/* Mobile scroll hint dots (clickable) */}
      {projectsToShow.length > 1 && (
        <div
          className="scroll-hint-dots"
          role="tablist"
          aria-label={t("projects.slides")}
          onKeyDown={(e) => {
            if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return;
            e.preventDefault();
            const back = rtl ? "ArrowRight" : "ArrowLeft";
            const fwd = rtl ? "ArrowLeft" : "ArrowRight";
            let next = activeDot;
            if (e.key === back) next = Math.max(0, activeDot - 1);
            if (e.key === fwd) next = Math.min(projectsToShow.length - 1, activeDot + 1);
            if (e.key === "Home") next = 0;
            if (e.key === "End") next = projectsToShow.length - 1;
            scrollToIndex(next);
            e.currentTarget.querySelectorAll("button")[next]?.focus();
          }}
        >
          {projectsToShow.map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              className={`scroll-dot ${activeDot === i ? "active" : ""}`}
              aria-label={t("projects.goto", { n: i + 1 })}
              aria-selected={activeDot === i}
              tabIndex={activeDot === i ? 0 : -1}
              onClick={() => scrollToIndex(i)}
            />
          ))}
        </div>
      )}
    </section>
  );
}
