import { Sparkles } from "lucide-react";
import "./signup-hive.css";

type HiveProfile = {
  name: string;
  role?: string;
  skill?: string;
  match?: boolean;
};

const columns: HiveProfile[][] = [
  [{ name: "Luca" }, { name: "Zuri" }, { name: "Thiago" }],
  [
    { name: "Inés" },
    { name: "Amara", role: "Developer", skill: "React", match: true },
    { name: "Aarav" },
  ],
  [
    { name: "Mei", role: "Founder" },
    { name: "Noor", role: "Designer", match: true },
    { name: "Kofi" },
  ],
  [{ name: "Leila" }, { name: "Ravi" }, { name: "Eli" }],
];

export function SignupHive() {
  return (
    <aside className="signup-hive" aria-label="Find your hive">
      <div className="signup-hive-grid" aria-hidden="true">
        <div className="signup-hive-columns">
          {columns.map((column, index) => (
            <div
              className="signup-hive-column"
              key={column[0].name}
              data-drift={
                index === 0
                  ? "up"
                  : index === columns.length - 1
                    ? "down"
                    : undefined
              }
            >
              {column.map((profile) => (
                <div
                  className="signup-hive-cell"
                  data-featured={profile.role ? "" : undefined}
                  data-match={profile.match ? "" : undefined}
                  key={profile.name}
                >
                  {profile.role && <span className="signup-hive-shadow" />}
                  <div className="signup-hive-hex" />
                  <svg
                    className="signup-hive-outline"
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <polygon
                      points="25,0.5 75,0.5 99.5,50 75,99.5 25,99.5 0.5,50"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                  <div className="signup-hive-profile">
                    <span className="signup-hive-avatar">
                      {profile.name.slice(0, 1)}
                    </span>
                    {profile.role && (
                      <>
                        <strong>{profile.name}</strong>
                        <span className="signup-hive-role">{profile.role}</span>
                      </>
                    )}
                    {profile.skill && (
                      <span className="signup-hive-skill">
                        <span
                          className="signup-hive-available"
                          title="Open to cofounding"
                        />
                        {profile.skill}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ))}
          <span className="signup-hive-match">
            <Sparkles size={15} /> It’s a match
          </span>
        </div>
      </div>
      <div className="signup-hive-caption">
        <p className="signup-hive-title">
          Find your <em>hive</em>.
        </p>
        <p>Builders, designers, and founders, all in one place.</p>
      </div>
    </aside>
  );
}
