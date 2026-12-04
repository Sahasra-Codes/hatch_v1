import portraits from "./founder-portraits.jpg";

const founders = [
  {
    name: "Alex Rivera",
    role: "Design cofounder",
    bio: [
      "Turns early ideas into prototypes.",
      "Seeking a technical cofounder.",
    ],
    availability: "Open to cofounding",
    skills: ["Product design", "Prototyping"],
    portraitPosition: "left",
  },
  {
    name: "Sam Chen",
    role: "Technical cofounder",
    bio: ["Builds tools for small teams.", "Seeking a design cofounder."],
    availability: "Open to cofounding",
    skills: ["Full-stack", "Product strategy"],
    portraitPosition: "right",
  },
] as const;

export function SwipePreview() {
  return (
    <figure
      className="swipe-preview grid justify-items-center"
      aria-label="Founder profiles"
    >
      <div className="grid w-full max-w-[278px] pb-2">
        {founders.map((founder) => (
          <article
            key={founder.name}
            className="swipe-card col-start-1 row-start-1 grid min-h-56 content-start gap-4 rounded-[20px] px-4 py-5 text-left"
          >
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="swipe-avatar size-10 shrink-0 rounded-full"
                style={{
                  backgroundImage: `url(${portraits})`,
                  backgroundPosition: founder.portraitPosition,
                }}
              />
              <div>
                <strong className="block text-sm leading-tight font-semibold">
                  {founder.name}
                </strong>
                <span className="block text-xs leading-5 text-(--text-secondary)">
                  {founder.role}
                </span>
              </div>
            </div>
            <div className="text-xs leading-[1.45] text-(--text-secondary)">
              {founder.bio.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-(--text-secondary)">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-[#457d64]"
              />
              {founder.availability}
            </div>
            <ul className="flex flex-wrap gap-1.5" aria-label="Skills">
              {founder.skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-[#7953b2]/20 bg-[#895dc9]/10 px-2 py-0.5 text-[11px] leading-4 text-accent"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </figure>
  );
}
