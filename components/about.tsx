import Image from "next/image";
import Link from "next/link";

const facts = [
  { label: "Based in", value: "Phnom Penh, Cambodia" },
  { label: "Education", value: "B.Sc. Computer Science, RUPP" },
  {
    label: "Training",
    value: "Full-Stack & Spring Microservices, ISTAD",
  },
];

export default function AboutMe() {
  return (
    <section id="about" className="px-6 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Profile */}
          <aside className="lg:col-span-4">
            <div className="flex items-center gap-4">
              <Image
                src="/avatar.png"
                alt="Chao Vanthoung"
                width={80}
                height={80}
                className="h-20 w-20 shrink-0 rounded-2xl"
              />
              <div>
                <p className="text-lg font-bold tracking-tight">
                  Chao Vanthoung
                </p>
                <p className="mt-0.5 font-mono text-xs text-muted-foreground">
                  Software Developer
                </p>
              </div>
            </div>

            <dl className="mt-8 space-y-5 border-t border-border/70 pt-6">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="font-mono text-[11.5px] text-muted-foreground">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-sm font-medium leading-relaxed text-foreground">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>

          {/* Story */}
          <div className="lg:col-span-8">
            <p className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rotate-45 bg-accent"
              />
              Who I am
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              About Me
            </h2>

            <p className="mt-6 max-w-2xl text-xl font-semibold leading-snug tracking-[-0.015em] text-foreground sm:text-2xl">
              I&apos;m a passionate Full-Stack Developer who loves turning
              ideas into functional and beautiful digital experiences.
            </p>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              I enjoy solving complex problems and creating applications that
              are intuitive, responsive, and enjoyable for users, always
              learning to improve with every project.
            </p>

            <Link
              href="/about"
              className="group mt-8 inline-flex h-11 items-center gap-2 rounded-xl border border-border bg-card/60 px-5 text-sm font-semibold text-foreground backdrop-blur-md transition-colors duration-150 hover:border-foreground/25 hover:bg-card"
            >
              Read full story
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
                className="transition-[transform,color] duration-150 group-hover:translate-x-0.5 group-hover:text-accent"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
