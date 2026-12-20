import { ArrowRight } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import { useTranslations } from "@/i18n/useTranslations";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

type Project = {
  title: string;
  subtitle: string;
  year: string;
  description: string;
  skills: string[];
  image: string;
  problem: string;
  solution: string[];
  quality?: string;
  architecture?: string;
  estimatedSaving: string;
  measuredResult: string;
};

type ProjectLabels = {
  viewDetails: string;
  problem: string;
  solution: string;
  quality: string;
  architecture: string;
  estimatedSaving: string;
  measuredResult: string;
};

const nodeClass = "fill-primary-foreground/10 stroke-primary-foreground/30";
const lineClass = "stroke-accent";

const ProjectDiagram = ({ type }: { type: string }) => (
  <div className="flex h-full min-h-52 w-full items-center justify-center bg-primary p-6">
    <svg
      viewBox="0 0 360 220"
      className="h-full max-h-56 w-full"
      aria-hidden="true"
      focusable="false"
    >
      {type === "project-quotes" && (
        <g>
          {[18, 108, 198, 288].map((x) => (
            <rect key={x} x={x} y="68" width="54" height="70" rx="10" className={nodeClass} strokeWidth="1.5" />
          ))}
          {[78, 168, 258].map((x) => (
            <g key={x}>
              <path d={`M${x} 103h20`} className={lineClass} strokeWidth="2" />
              <path d={`m${x + 14} 97 6 6-6 6`} fill="none" className={lineClass} strokeWidth="2" />
            </g>
          ))}
          <rect x="30" y="82" width="30" height="5" rx="2.5" className="fill-primary-foreground/50" />
          <rect x="30" y="94" width="24" height="5" rx="2.5" className="fill-primary-foreground/30" />
          <rect x="30" y="106" width="30" height="5" rx="2.5" className="fill-primary-foreground/30" />
          <circle cx="120" cy="102" r="5" className="fill-accent" />
          <circle cx="135" cy="102" r="5" className="fill-primary-foreground/40" />
          <circle cx="150" cy="102" r="5" className="fill-primary-foreground/40" />
          <path d="M211 88h16l10 10v22h-26z" fill="none" className="stroke-primary-foreground/60" strokeWidth="2" />
          <path d="M227 88v11h10" fill="none" className="stroke-primary-foreground/60" strokeWidth="2" />
          <path d="M299 82h31v45h-31z" className="fill-primary-foreground/10 stroke-accent" strokeWidth="2" />
          <path d="M306 93h17M306 103h17M306 113h11" className="stroke-primary-foreground/50" strokeWidth="3" strokeLinecap="round" />
          <path d="M45 156v20h270v-20" fill="none" className="stroke-primary-foreground/20" strokeWidth="1.5" strokeDasharray="4 5" />
          <circle cx="180" cy="176" r="7" className="fill-accent" />
        </g>
      )}

      {type === "project-field-service" && (
        <g>
          <rect x="28" y="28" width="86" height="156" rx="16" className={nodeClass} strokeWidth="1.5" />
          <rect x="39" y="48" width="64" height="104" rx="6" className="fill-primary-foreground/5 stroke-primary-foreground/20" />
          <circle cx="71" cy="167" r="5" className="fill-primary-foreground/40" />
          <rect x="49" y="62" width="43" height="5" rx="2.5" className="fill-primary-foreground/40" />
          <rect x="49" y="76" width="34" height="5" rx="2.5" className="fill-primary-foreground/25" />
          <path d="m49 111 8 7 13-18 17 16" fill="none" className="stroke-accent" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M49 135c9-13 15 11 25-3 7-10 11 4 18-4" fill="none" className="stroke-primary-foreground/50" strokeWidth="1.5" />
          <path d="M124 105h38m-7-7 7 7-7 7" fill="none" className={lineClass} strokeWidth="2" />
          <ellipse cx="197" cy="64" rx="36" ry="13" className="fill-primary-foreground/10 stroke-primary-foreground/40" strokeWidth="1.5" />
          <path d="M161 64v67c0 7 16 13 36 13s36-6 36-13V64" className="fill-primary-foreground/5 stroke-primary-foreground/40" strokeWidth="1.5" />
          <path d="M161 98c0 7 16 13 36 13s36-6 36-13M161 126c0 7 16 13 36 13s36-6 36-13" fill="none" className="stroke-primary-foreground/25" strokeWidth="1.5" />
          <path d="M243 105h38m-7-7 7 7-7 7" fill="none" className={lineClass} strokeWidth="2" />
          <rect x="292" y="55" width="50" height="100" rx="10" className={nodeClass} strokeWidth="1.5" />
          <rect x="303" y="70" width="28" height="8" rx="3" className="fill-accent" />
          <rect x="303" y="88" width="28" height="6" rx="3" className="fill-primary-foreground/30" />
          <rect x="303" y="103" width="28" height="6" rx="3" className="fill-primary-foreground/30" />
          <rect x="303" y="118" width="28" height="6" rx="3" className="fill-primary-foreground/30" />
          <path d="m303 140 6 5 10-12" fill="none" className="stroke-accent" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}

      {type === "project-gantt" && (
        <g>
          <path d="M24 44h58l20 20v100H24z" className={nodeClass} strokeWidth="1.5" />
          <path d="M82 44v21h20" fill="none" className="stroke-primary-foreground/30" strokeWidth="1.5" />
          <rect x="38" y="83" width="48" height="6" rx="3" className="fill-primary-foreground/35" />
          <rect x="38" y="100" width="38" height="6" rx="3" className="fill-primary-foreground/25" />
          <rect x="38" y="117" width="45" height="6" rx="3" className="fill-primary-foreground/25" />
          <path d="M38 144h48" className="stroke-accent" strokeWidth="3" strokeLinecap="round" />
          <path d="M114 105h38m-7-7 7 7-7 7" fill="none" className={lineClass} strokeWidth="2" />
          <rect x="164" y="40" width="172" height="140" rx="12" className={nodeClass} strokeWidth="1.5" />
          <path d="M164 70h172M204 70v110" className="stroke-primary-foreground/20" strokeWidth="1.5" />
          {[88, 111, 134, 157].map((y) => (
            <path key={y} d={`M204 ${y + 9}h132`} className="stroke-primary-foreground/10" strokeWidth="1" />
          ))}
          <circle cx="184" cy="55" r="5" className="fill-accent" />
          <rect x="216" y="81" width="62" height="12" rx="6" className="fill-accent/80" />
          <rect x="246" y="104" width="74" height="12" rx="6" className="fill-primary-foreground/35" />
          <rect x="216" y="127" width="91" height="12" rx="6" className="fill-primary-foreground/25" />
          <rect x="280" y="150" width="40" height="12" rx="6" className="fill-accent/60" />
          <path d="M184 88v70" className="stroke-primary-foreground/20" strokeWidth="1.5" strokeDasharray="3 4" />
        </g>
      )}
    </svg>
  </div>
);

const ProjectCard = ({ project, index, labels }: { project: Project; index: number; labels: ProjectLabels }) => (
  <AnimatedSection delay={0.15 * index}>
    <article className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
      <div className="md:flex">
        <div className="relative h-52 overflow-hidden md:h-auto md:w-2/5">
          <ProjectDiagram type={project.image} />
        </div>
        <div className="p-6 md:w-3/5 md:p-8">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-xl font-bold text-foreground md:text-2xl">
              {project.title}
            </h3>
            <span className="mt-1 shrink-0 rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-muted-foreground">
              {project.year}
            </span>
          </div>
          <p className="mt-1 text-sm font-medium text-accent">{project.subtitle}</p>
          <p className="mt-4 text-justify text-sm leading-relaxed text-muted-foreground">
            {project.description}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.skills.map((skill) => (
              <span key={skill} className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
                {skill}
              </span>
            ))}
          </div>

          <Dialog>
            <DialogTrigger asChild>
              <button type="button" className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-all hover:brightness-110">
                {labels.viewDetails}
                <ArrowRight size={16} />
              </button>
            </DialogTrigger>
            <DialogContent className="max-h-[85vh] max-w-2xl overflow-y-auto p-6 md:p-8">
              <DialogHeader className="pr-8">
                <DialogTitle className="font-display text-2xl leading-tight text-foreground">
                  {project.title}
                </DialogTitle>
                <DialogDescription className="pt-1">
                  {project.year} · {project.subtitle}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-6 pt-2">
                <section>
                  <h4 className="mb-2 font-display text-sm font-semibold text-foreground">{labels.problem}</h4>
                  <p className="text-justify text-sm leading-relaxed text-muted-foreground">{project.problem}</p>
                </section>

                <section>
                  <h4 className="mb-2 font-display text-sm font-semibold text-foreground">{labels.solution}</h4>
                  <ul className="list-none space-y-2 pl-0">
                    {project.solution.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-left text-sm leading-relaxed text-muted-foreground">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                {project.quality && (
                  <section>
                    <h4 className="mb-2 font-display text-sm font-semibold text-foreground">{labels.quality}</h4>
                    <p className="text-justify text-sm leading-relaxed text-muted-foreground">{project.quality}</p>
                  </section>
                )}

                {project.architecture && (
                  <section>
                    <h4 className="mb-2 font-display text-sm font-semibold text-foreground">{labels.architecture}</h4>
                    <p className="text-justify text-sm leading-relaxed text-muted-foreground">{project.architecture}</p>
                  </section>
                )}
              </div>

              <dl className="mt-2 border-t border-border">
                <div className="grid gap-1 border-b border-border bg-secondary/40 px-3 py-4 sm:grid-cols-[150px_1fr] sm:gap-4">
                  <dt className="text-sm font-medium text-foreground">{labels.estimatedSaving}</dt>
                  <dd className="text-sm leading-relaxed text-muted-foreground">{project.estimatedSaving}</dd>
                </div>
                <div className="grid gap-1 px-3 py-4 sm:grid-cols-[150px_1fr] sm:gap-4">
                  <dt className="text-sm font-medium text-foreground">{labels.measuredResult}</dt>
                  <dd className="text-sm leading-relaxed text-muted-foreground">{project.measuredResult}</dd>
                </div>
              </dl>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </article>
  </AnimatedSection>
);

const ProjectsSection = () => {
  const t = useTranslations();

  return (
    <section id="projects" className="section-padding bg-background">
      <div className="mx-auto max-w-5xl">
        <AnimatedSection>
          <h2 className="gold-underline mb-2 pb-3 font-display text-3xl font-bold text-foreground md:text-4xl">
            {t.projects.heading}
          </h2>
        </AnimatedSection>

        <div className="mt-12 space-y-8">
          {t.projects.entries.map((project, i) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={i}
              labels={{
                viewDetails: t.projects.viewDetails,
                problem: t.projects.problem,
                solution: t.projects.solution,
                quality: t.projects.quality,
                architecture: t.projects.architecture,
                estimatedSaving: t.projects.estimatedSaving,
                measuredResult: t.projects.measuredResult,
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
