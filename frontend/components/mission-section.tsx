import { ArrowRight, Compass, Link2, Sparkles } from "lucide-react";
import { accountLinks } from "@/lib/site-content";
import "./how-it-works.css";

const steps = [
  {
    title: "Connect",
    description:
      "Link your GitHub and portfolio. Your projects, skills, and ambition become your profile.",
    icon: Link2,
  },
  {
    title: "Discover",
    description:
      "Browse builders by skills, goals, and what they're working on. Swipe to show interest.",
    icon: Compass,
  },
  {
    title: "Build",
    description:
      "When it's mutual, start a conversation and turn the idea into something real.",
    icon: Sparkles,
  },
];

export function MissionSection() {
  return (
    <section
      id="why-hatch"
      className="how-it-works"
      aria-labelledby="how-it-works-title"
    >
      <div className="container">
        <div className="how-it-works-heading">
          <p className="eyebrow">How it works</p>
          <h2 id="how-it-works-title">
            From first hello to <em>first commit.</em>
          </h2>
        </div>

        <ol className="how-it-works-steps" role="list">
          {steps.map(({ title, description, icon: Icon }, index) => (
            <li className="how-it-works-step" key={title}>
              <div className="how-it-works-card">
                <div className="how-it-works-card-top">
                  <span className="how-it-works-icon" aria-hidden="true">
                    <Icon size={23} strokeWidth={1.75} />
                  </span>
                  <span className="how-it-works-number" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </li>
          ))}
        </ol>

        <p className="how-it-works-cta">
          Ready to hatch something?{" "}
          <a href={accountLinks.signup}>
            Sign up <ArrowRight size={15} aria-hidden="true" />
          </a>
        </p>
      </div>
    </section>
  );
}
