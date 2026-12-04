import {
  BarChart3,
  Bot,
  Box,
  Brain,
  BriefcaseBusiness,
  Cloud,
  Code2,
  Compass,
  Cpu,
  Database,
  FlaskConical,
  Globe,
  Handshake,
  Kanban,
  Layers,
  Megaphone,
  Mic,
  Microscope,
  MousePointer2,
  Network,
  Palette,
  PenTool,
  Search,
  Server,
  Shield,
  Smartphone,
  TrendingUp,
  Users,
  Video,
  Waypoints,
  Workflow,
  Zap,
} from "lucide-react";

const professionRows = [
  [
    { label: "Frontend Engineer", icon: Code2 },
    { label: "Product Designer", icon: PenTool },
    { label: "Product Manager", icon: Compass },
    { label: "Growth Marketer", icon: TrendingUp },
    { label: "Research Scientist", icon: FlaskConical },
    { label: "Data Engineer", icon: Database },
    { label: "Business Analyst", icon: BriefcaseBusiness },
    { label: "Robotics Engineer", icon: Bot },
    { label: "Brand Designer", icon: Palette },
    { label: "Backend Engineer", icon: Server },
    { label: "Content Strategist", icon: Mic },
    { label: "Security Engineer", icon: Shield },
    { label: "UX Researcher", icon: Users },
    { label: "AI Engineer", icon: Brain },
    { label: "Design Engineer", icon: Workflow },
    { label: "Cloud Architect", icon: Cloud },
  ],
  [
    { label: "Full-Stack Engineer", icon: Layers },
    { label: "Interaction Designer", icon: MousePointer2 },
    { label: "Product Ops Manager", icon: Kanban },
    { label: "Brand Strategist", icon: Megaphone },
    { label: "Research Engineer", icon: Microscope },
    { label: "Data Scientist", icon: BarChart3 },
    { label: "Partnerships Lead", icon: Handshake },
    { label: "ML Engineer", icon: Cpu },
    { label: "Motion Designer", icon: Video },
    { label: "Mobile Engineer", icon: Smartphone },
    { label: "SEO Specialist", icon: Search },
    { label: "Solutions Architect", icon: Network },
    { label: "Market Researcher", icon: Globe },
    { label: "Spatial Designer", icon: Box },
    { label: "Hardware Engineer", icon: Zap },
    { label: "Blockchain Engineer", icon: Waypoints },
  ],
];

export function FeaturesSection() {
  return (
    <section
      id="community"
      className="community section-pad"
      aria-labelledby="community-title"
    >
      <div className="container discovery">
        <h2 id="community-title">Find your kind of ambitious</h2>
        <div className="profession-marquee">
          {professionRows.map((professions) => (
            <div className="profession-track" key={professions[0].label}>
              {[false, true].map((duplicate) => (
                <ul
                  key={String(duplicate)}
                  className="profession-sequence"
                  role="list"
                  aria-hidden={duplicate || undefined}
                >
                  {professions.map(({ label, icon: Icon }) => (
                    <li className="profession-card" key={label}>
                      <Icon size={17} strokeWidth={1.7} aria-hidden="true" />
                      {label}
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
