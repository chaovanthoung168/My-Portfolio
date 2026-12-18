const rows = [
  {
    words: ["NEXT.JS", "SPRING BOOT", "POSTGRESQL"],
    variant: "filled",
    reverse: false,
    duration: 82,
  },
  {
    words: ["MICROSERVICES", "DOCKER", "KAFKA"],
    variant: "outline",
    reverse: true,
    duration: 96,
  },
  {
    words: ["REACT", "TAILWIND CSS", "JAVA"],
    variant: "filled",
    reverse: false,
    duration: 104,
  },
  {
    words: ["POSTGRESQL", "WEBSOCKETS", "NEXT.JS"],
    variant: "outline",
    reverse: true,
    duration: 88,
  },
  {
    words: ["JAVASCRIPT", "SPRING BOOT", "MONGODB"],
    variant: "filled",
    reverse: false,
    duration: 112,
  },
  {
    words: ["DOCKER", "MICROSERVICES", "DEBEZIUM"],
    variant: "outline",
    reverse: true,
    duration: 90,
  },
  {
    words: ["KAFKA", "REACT", "POSTGRESQL"],
    variant: "filled",
    reverse: false,
    duration: 98,
  },
  {
    words: ["NEXT.JS", "RABBITMQ", "SPRING BOOT"],
    variant: "outline",
    reverse: true,
    duration: 106,
  },
  {
    words: ["JAVA", "TAILWIND CSS", "MICROSERVICES"],
    variant: "filled",
    reverse: false,
    duration: 86,
  },
] as const;

function WordList({
  words,
  hidden,
}: {
  words: readonly string[];
  hidden?: boolean;
}) {
  return (
    <ul
      aria-hidden={hidden ? "true" : undefined}
      className="flex shrink-0 items-center"
    >
      {words.map((word, index) => (
        <li key={`${word}-${index}`} className="flex shrink-0 items-center">
          <span className="whitespace-nowrap px-[0.2em]">{word}</span>
          <span
            aria-hidden="true"
            className="h-[0.13em] w-[0.13em] shrink-0 rotate-45 bg-accent/40"
          />
        </li>
      ))}
    </ul>
  );
}

export default function TypeBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden select-none"
    >
      <div className="type-backdrop absolute inset-0" />

      {/* Tilted kinetic word wall */}
      <div className="absolute left-1/2 top-1/2 w-[155vw] -translate-x-1/2 -translate-y-1/2 -rotate-[6deg] text-[clamp(3.75rem,12vh,7.25rem)] font-extrabold leading-none tracking-[-0.03em]">
        {rows.map((row, rowIndex) => (
          <div
            key={rowIndex}
            className={`overflow-hidden py-[0.03em] ${
              row.variant === "filled" ? "type-filled" : "type-outline"
            }`}
          >
            <div
              className="type-row flex w-max items-center"
              style={{
                animationDuration: `${row.duration}s`,
                animationDirection: row.reverse ? "reverse" : "normal",
              }}
            >
              {[0, 1].map((half) => (
                <div
                  key={half}
                  aria-hidden={half === 1 ? "true" : undefined}
                  className="flex shrink-0 items-center"
                >
                  {[0, 1].map((copy) => (
                    <WordList
                      key={copy}
                      words={row.words}
                      hidden={half === 1 || copy === 1}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="type-spotlight absolute inset-0" />
    </div>
  );
}
