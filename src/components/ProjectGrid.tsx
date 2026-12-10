import { projects, SECTIONS } from "@/data/projects";
import ProjectCard from "./ProjectCard";

export default function ProjectGrid() {
  return (
    <section id="projects" className="bg-warm-white py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-dark-text/10 bg-dark-text/[0.03] mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-terminal-green" />
            <span className="font-mono text-xs text-dark-text/50 uppercase tracking-wider">Portfolio</span>
          </div>
          <h2 className="font-mono text-3xl md:text-4xl font-bold text-dark-text">Projects</h2>
          <p className="mt-3 font-sans text-sm text-dark-text/40 max-w-md mx-auto">
            Real, working products built with Claude Code, most of them in an evening or two. Cards marked ▶ play a short
            preview.
          </p>
        </div>

        {SECTIONS.map((section, sectionIndex) => {
          const items = projects.filter((p) => section.status.includes(p.status));
          if (items.length === 0) return null;
          return (
            <section
              key={section.id}
              aria-labelledby={`projects-${section.id}`}
              className={sectionIndex > 0 ? "mt-20" : ""}
            >
              <div className="flex items-baseline gap-3 mb-8 border-b border-dark-text/10 pb-3">
                <h3 id={`projects-${section.id}`} className="font-mono text-xl font-bold text-dark-text">
                  {section.title}
                </h3>
                <span className="font-mono text-xs text-dark-text/30">{items.length}</span>
                <span className="hidden sm:inline font-sans text-sm text-dark-text/40">· {section.intro}</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {items.map((project, index) => (
                  <ProjectCard key={project.slug} project={project} priority={sectionIndex === 0 && index < 3} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </section>
  );
}
