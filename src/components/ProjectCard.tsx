import { Project, posterSrc, videoSrc } from "@/data/projects";
import ProjectMedia from "./ProjectMedia";

const BADGES: Record<Project["status"], { label: string; className: string } | null> = {
  live: null,
  private: { label: "Private", className: "bg-charcoal/[0.06] text-dark-text/60" },
  testing: { label: "In testing", className: "bg-terminal-green/15 text-emerald-700" },
  soon: { label: "Soon", className: "bg-clay/10 text-clay" },
};

export default function ProjectCard({ project, priority = false }: { project: Project; priority?: boolean }) {
  const badge = BADGES[project.status];
  const media = (
    <ProjectMedia
      poster={posterSrc(project)}
      video={videoSrc(project)}
      alt={`Screenshot of ${project.name}`}
      priority={priority}
      dim={project.status === "soon"}
    />
  );

  return (
    <article
      className={`group bg-white rounded-2xl border border-dark-text/5 overflow-hidden flex flex-col ${
        project.status === "soon" ? "opacity-70" : "transition-transform duration-200 hover:-translate-y-1"
      }`}
    >
      {project.url ? (
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={-1}
          aria-hidden="true"
          className="relative aspect-[16/10] bg-charcoal/5 block cursor-pointer overflow-hidden"
        >
          {media}
        </a>
      ) : (
        <div className="relative aspect-[16/10] bg-charcoal/5 overflow-hidden">{media}</div>
      )}
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-3 flex-wrap">
          <h4 className="font-mono text-lg font-semibold text-dark-text">{project.name}</h4>
          {badge && (
            <span
              className={`font-mono text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider ${badge.className}`}
            >
              {badge.label}
            </span>
          )}
        </div>
        {project.buildTime && (
          <p className="mt-1 font-mono text-[11px] text-clay">
            <span className="text-terminal-green">$</span> {project.buildTime}
          </p>
        )}
        <p className="mt-2 font-sans text-sm text-dark-text/60 leading-relaxed">{project.description}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="font-mono text-[11px] bg-charcoal/[0.04] text-dark-text/60 px-2.5 py-1 rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>
        <div className="mt-auto pt-5">
          {project.url ? (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono text-xs text-clay hover:text-clay/70 transition-colors cursor-pointer"
            >
              <span>View project</span>
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
              </svg>
            </a>
          ) : (
            <span className="inline-block font-mono text-xs text-dark-text/25">
              {project.status === "soon" ? "In development" : "Not public"}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
