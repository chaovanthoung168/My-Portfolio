interface Skill {
  name: string;
  mono: string;
  role: string;
}

const skills: Skill[] = [
  { name: "HTML", mono: "HT", role: "Markup" },
  { name: "CSS", mono: "CS", role: "Styling" },
  { name: "JavaScript", mono: "JS", role: "Language" },
  { name: "React", mono: "RE", role: "UI library" },
  { name: "Next.js", mono: "NX", role: "Framework" },
  { name: "Tailwind CSS", mono: "TW", role: "CSS framework" },
  { name: "Java", mono: "JA", role: "Language" },
  { name: "Spring", mono: "SP", role: "Backend framework" },
  { name: "Microservices", mono: "MS", role: "Architecture" },
  { name: "PostgreSQL", mono: "PG", role: "Database" },
  { name: "MongoDB", mono: "MO", role: "Database" },
  { name: "Kafka", mono: "KF", role: "Event streaming" },
  { name: "Debezium", mono: "DB", role: "CDC pipeline" },
  { name: "Docker", mono: "DK", role: "Containers" },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="border-y border-border/60 bg-card/40 px-6 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rotate-45 bg-accent"
              />
              Skills
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Tech Stack
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Full-stack development expertise
            </p>
          </div>
          <p className="font-mono text-xs text-muted-foreground">
            {skills.length} technologies
          </p>
        </div>

        <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {skills.map((skill) => (
            <li
              key={skill.name}
              className="group flex items-center gap-3 rounded-2xl border border-border/80 bg-background/60 p-3.5 transition-colors duration-150 hover:border-foreground/20 hover:bg-background"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border/70 bg-card font-mono text-[11px] font-bold tracking-[0.02em] text-foreground transition-colors duration-150 group-hover:border-accent/40 group-hover:text-accent">
                {skill.mono}
              </span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-semibold text-foreground">
                  {skill.name}
                </span>
                <span className="block truncate font-mono text-[11px] text-muted-foreground">
                  {skill.role}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
