import Link from "next/link";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";

const education = [
  {
    degree: "Bachelor of Science in Computer Science",
    school: "Royal University of Phnom Penh",
    year: "2023 - 2026",
  },
  {
    degree: "Full-Stack Web Development & Spring Microservices",
    school:
      "Institute of Science and Technology Advanced Development (ISTAD)",
    year: "2025 - 2026",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navigation />

      <section className="px-6 pb-24 pt-32 sm:pt-36">
        <div className="mx-auto max-w-4xl">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 font-mono text-xs text-muted-foreground transition-colors duration-150 hover:text-foreground"
          >
            <svg
              aria-hidden="true"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-transform duration-150 group-hover:-translate-x-0.5"
            >
              <path d="M19 12H5M11 6l-6 6 6 6" />
            </svg>
            Back to home
          </Link>

          <header className="mt-10">
            <p className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rotate-45 bg-accent"
              />
              About
            </p>
            <h1 className="mt-4 text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl">
              About Me
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
              My name is Chao Vanthoung. I am a Computer Science graduate with
              a strong passion for web development and software engineering. I
              enjoy building modern, scalable, and user-friendly applications
              while continuously improving my technical skills.
            </p>
          </header>

          {/* Journey */}
          <div className="mt-16 grid gap-6 border-t border-border/70 pt-12 lg:grid-cols-[200px_1fr] lg:gap-16">
            <h2 className="text-xl font-bold tracking-tight">My journey</h2>
            <div className="space-y-5 text-[15px] leading-relaxed text-muted-foreground sm:text-base">
              <p>
                I graduated from the Department of Computer Science at the
                Royal University of Phnom Penh. In addition, I successfully
                completed my studies at ISTAD, where I gained practical,
                hands-on experience in modern web development and real-world
                software projects.
              </p>
              <p>
                Throughout my academic journey, I worked on various projects
                that strengthened my knowledge in both frontend and backend
                development. I focus on writing clean, maintainable code and
                building applications that solve real problems.
              </p>
              <p>
                My goal is to grow as a professional full-stack developer,
                create scalable systems, and contribute to impactful
                technology solutions.
              </p>
              <p>
                Outside of coding, I continue learning new technologies,
                improving my problem-solving skills, and building personal
                projects to expand my experience.
              </p>
            </div>
          </div>

          {/* Education */}
          <div className="mt-16 grid gap-6 border-t border-border/70 pt-12 lg:grid-cols-[200px_1fr] lg:gap-16">
            <h2 className="text-xl font-bold tracking-tight">Education</h2>
            <ul className="space-y-4">
              {education.map((edu) => (
                <li
                  key={edu.degree}
                  className="rounded-2xl border border-border/80 bg-card p-6"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <h3 className="text-lg font-bold tracking-tight">
                      {edu.degree}
                    </h3>
                    <span className="font-mono text-xs text-muted-foreground">
                      {edu.year}
                    </span>
                  </div>
                  <p className="mt-2 text-sm font-medium text-accent">
                    {edu.school}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-2xl border border-border/80 bg-card p-8 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-2xl font-bold tracking-tight">
                Let&apos;s work together
              </h2>
              <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
                I&apos;m always open to new opportunities and collaborations.
                Feel free to reach out if you&apos;d like to discuss a project
                or just say hello.
              </p>
            </div>
            <Link
              href="/#contact"
              className="inline-flex h-11 shrink-0 items-center justify-center rounded-xl bg-accent px-6 text-sm font-semibold text-accent-foreground transition-colors duration-150 hover:bg-accent/90"
            >
              Get in touch
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
