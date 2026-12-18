import Link from "next/link";

interface Project {
  title: string;
  category: string;
  description: string;
  tags: string[];
  link: string;
}

const projectsData: Project[] = [
  {
    title: "AuthGate Platform",
    category: "SaaS platform",
    description:
      "AuthGate Platform is a SaaS platform for OAuth authentication and API Gateway management. It combines scalable microservices and RESTful APIs for efficient routing and secure authentication with gateway routes, plugins, and consumers managed to optimize system performance and observability.",
    tags: [
      "Next.js",
      "RTK Query",
      "Spring Boot",
      "Microservices",
      "Docker",
      "PostgreSQL",
      "MongoDB",
      "API Gateway",
    ],
    link: "#",
  },
  {
    title: "RestLab Application",
    category: "API testing",
    description:
      "RestLab is an API testing platform similar to Postman that helps developers send requests, test endpoints, and analyze responses efficiently. It supports team collaboration and provides mock JSON data to simulate requests and streamline API development.",
    tags: ["Next.js", "WebSockets", "PostgreSQL", "Spring Boot", "RabbitMQ"],
    link: "#",
  },
  {
    title: "Todo List Application",
    category: "Productivity",
    description:
      "Todo List Application is a simple and intuitive task management app that helps users organize, track, and manage daily activities efficiently. It allows users to create, update, delete, and mark tasks as completed, improving productivity and time management.",
    tags: ["React.js", "RTK Query", "Spring Boot", "PostgreSQL", "Docker"],
    link: "#",
  },
  {
    title: "Rean Data Application",
    category: "Data learning",
    description:
      "Rean Data Application is a data learning and analysis platform designed to help users understand different types of data and visualize insights through interactive charts. It allows users to explore datasets, analyze patterns, and present information in a clear and meaningful way.",
    tags: ["React.js", "RTK Query", "TanStack"],
    link: "#",
  },
  {
    title: "School Register API (Backend System)",
    category: "Backend API",
    description:
      "A backend system for managing school registration, including student enrollment and departments. Provides secure authentication and user access control. Supports payment processing and transactions. Built with a scalable and maintainable architecture.",
    tags: ["Spring Boot", "PostgreSQL", "Docker", "Bakong"],
    link: "#",
  },
];

export default function Projects() {
  const total = String(projectsData.length).padStart(2, "0");

  return (
    <section id="projects" className="px-6 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rotate-45 bg-accent"
              />
              Portfolio
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Selected Projects
            </h2>
          </div>
          <p className="font-mono text-xs text-muted-foreground">
            {total} projects
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {projectsData.map((project, idx) => (
            <Link
              key={project.title}
              href={project.link}
              className="group block h-full rounded-2xl"
            >
              <article className="flex h-full flex-col rounded-2xl border border-border/80 bg-card p-6 transition-[border-color,box-shadow,transform] duration-200 group-hover:-translate-y-0.5 group-hover:border-foreground/20 group-hover:shadow-[0_20px_50px_-30px_rgba(2,6,23,0.45)] sm:p-7">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs text-muted-foreground">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-muted-foreground transition-[color,transform] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                  >
                    <path d="M7 17 17 7M8 7h9v9" />
                  </svg>
                </div>

                <p className="mt-5 font-mono text-[11px] text-accent">
                  {project.category}
                </p>
                <h3 className="mt-2 text-xl font-bold tracking-tight sm:text-2xl">
                  {project.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                  {project.description}
                </p>

                <div className="mt-auto flex flex-wrap gap-2 pt-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-border/80 bg-background/60 px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
