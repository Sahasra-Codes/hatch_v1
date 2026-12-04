import { ArrowDown, ArrowRight, Github, Heart, Sparkles } from "lucide-react";
import { accountLinks } from "@/lib/site-content";
import portraits from "./founder-portraits.jpg";
import "./hero.css";

const profiles = [
  {
    name: "Mateo Chen",
    role: "Product designer · Open to co-founding",
    goal: "Making campus clubs easier to find.",
    skills: ["Figma", "Framer", "Design systems"],
    repos: 12,
    portrait: "right",
  },
  {
    name: "Alex Rivera",
    role: "Full-stack developer · Seeking a co-founder",
    goal: "Building an AI study tool for college students.",
    skills: ["React", "Python", "ML"],
    repos: 24,
    portrait: "left",
  },
];

const communityCopy = "For builders from UT Dallas, UT Austin, and beyond.";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container landing-hero-layout">
        <div className="hero-copy">
          <h1 id="hero-title">
            <span className="hero-line">
              <span className="hero-word">Big</span>{" "}
              <span className="hero-word">Ideas</span>
            </span>{" "}
            <span className="hero-line hero-line-accent">
              <span className="hero-word hero-underlined">
                Hatch
                <svg
                  className="hero-stroke"
                  viewBox="0 0 200 14"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path pathLength="1" d="M3 11 Q88 -2 197 7" />
                </svg>
              </span>{" "}
              <span className="hero-word">Together</span>
            </span>
          </h1>
          {/* Alternate: Find your next co-founder or collaborator by matching on skills, projects, and what you want to build. */}
          {/* Alternate: Connect GitHub, show what you’re building, and meet developers, designers, and founders who want to build with you. */}
          <p className="hero-description">
            Meet co-founders and collaborators in tech. Connect GitHub and match
            with people who want to build what you do.
          </p>
          <div className="hero-links">
            <a className="button hero-primary" href={accountLinks.signup}>
              Sign up <ArrowRight size={19} aria-hidden="true" />
            </a>
            <a className="hero-secondary" href="#why-hatch">
              See how it works <ArrowDown size={17} aria-hidden="true" />
            </a>
          </div>
          <p className="hero-reassurance">Free to join · Connect GitHub</p>
          <div className="hero-community">
            <div className="hero-avatars" aria-hidden="true">
              <span
                className="hero-portrait"
                style={{
                  backgroundImage: `url(${portraits})`,
                  backgroundPosition: "left",
                }}
              />
              <span>SK</span>
              <span
                className="hero-portrait"
                style={{
                  backgroundImage: `url(${portraits})`,
                  backgroundPosition: "right",
                }}
              />
              <span>JP</span>
            </div>
            <p>{communityCopy}</p>
          </div>
        </div>

        <figure
          className="hero-demo"
          aria-label="Hatch profile and match preview with fictional examples"
        >
          <div className="hero-demo-stage">
            <div className="hero-demo-stack">
              {profiles.map((profile) => (
                <article className="hero-profile" key={profile.name}>
                  <div className="hero-profile-heading">
                    <span
                      className="hero-portrait"
                      aria-hidden="true"
                      style={{
                        backgroundImage: `url(${portraits})`,
                        backgroundPosition: profile.portrait,
                      }}
                    />
                    <div>
                      <h2>{profile.name}</h2>
                      <p>{profile.role}</p>
                    </div>
                  </div>
                  <p className="hero-profile-goal">{profile.goal}</p>
                  <ul className="hero-skills" role="list" aria-label="Skills">
                    {profile.skills.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                  <div className="hero-repos">
                    <Github size={16} aria-hidden="true" /> {profile.repos}{" "}
                    public repos
                  </div>
                </article>
              ))}
            </div>
            <div className="hero-demo-badge hero-demo-github">
              <Github size={16} aria-hidden="true" /> GitHub connected
            </div>
            <div className="hero-demo-badge hero-demo-match">
              <Heart size={16} aria-hidden="true" /> It’s a match!
            </div>
            <div className="hero-demo-badge hero-demo-interest">
              <Sparkles size={16} aria-hidden="true" /> 3 people want to build
              with you
            </div>
          </div>
        </figure>
      </div>
    </section>
  );
}
