import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import {
  ArrowDownRight,
  ArrowRight,
  Bell,
  Check,
  ChevronDown,
  CircleUserRound,
  Code2,
  Egg,
  Eye,
  Heart,
  ImagePlus,
  LayoutGrid,
  Lightbulb,
  MessageCircle,
  Plus,
  Search,
  Sparkles,
  UserRoundPlus,
  X,
} from "lucide-react";
import { ActivityCard } from "./activity-card";
import {
  matches as sampleMatches,
  posts as samplePosts,
  postTypes,
  requests as sampleRequests,
  type DashboardPost,
  type Match,
  type PostType,
} from "./data";
import "./dashboard.css";

type Account = { id: number; name: string };
type Panel =
  | { kind: "compose" }
  | { kind: "post"; post: DashboardPost }
  | { kind: "message"; match: Match }
  | null;

export function DashboardPage() {
  const [account, setAccount] = useState<Account | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch("/api/auth/session", {
          signal: controller.signal,
        });
        if (controller.signal.aborted) return;
        if (response.status === 401) {
          window.location.replace("/login");
          return;
        }
        if (!response.ok) throw new Error("Session unavailable");
        const session = await response.json();
        if (!controller.signal.aborted) setAccount(session);
      } catch {
        if (!controller.signal.aborted) setFailed(true);
      }
    }
    void load();
    return () => controller.abort();
  }, [attempt]);

  if (account) return <Dashboard account={account} />;
  return (
    <main className="dash-page" id="main-content" tabIndex={-1}>
      <div className="dash-shell">
        {failed ? (
          <div className="dash-empty" role="alert">
            <h1>Couldn’t load your dashboard</h1>
            <p>Check your connection and try again.</p>
            <button
              className="dash-primary"
              onClick={() => {
                setFailed(false);
                setAttempt(attempt + 1);
              }}
            >
              Try again
            </button>
          </div>
        ) : (
          <>
            <p className="sr-only" role="status">
              Loading dashboard…
            </p>
            <div className="dash-skeletons" aria-hidden="true">
              <div className="dash-skeleton" />
              <div className="dash-skeleton" />
              <div className="dash-skeleton" />
            </div>
          </>
        )}
      </div>
    </main>
  );
}

function Dashboard({ account }: { account: Account }) {
  const sample =
    new URLSearchParams(window.location.search).get("view") !== "empty";
  const storageKey = `hatch-posts-${account.id}`;
  const [localPosts, setLocalPosts] = useState<DashboardPost[]>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });
  const [query, setQuery] = useState("");
  const [showPosts, setShowPosts] = useState(false);
  const [showMatches, setShowMatches] = useState(false);
  const [requests, setRequests] = useState(sample ? sampleRequests : []);
  const [panel, setPanel] = useState<Panel>(null);
  const [notice, setNotice] = useState("");
  const [messageSent, setMessageSent] = useState(false);
  const [read, setRead] = useState(false);
  const posts = [...localPosts, ...(sample ? samplePosts : [])];
  const matches = sample ? sampleMatches : [];
  const search = query.trim().toLowerCase();
  const matchingPosts = search
    ? posts
        .filter((post) =>
          [post.title, post.type, post.body].some((text) =>
            text.toLowerCase().includes(search),
          ),
        )
        .slice(0, 4)
    : [];
  const matchingPeople = search
    ? matches
        .filter((match) =>
          [match.name, match.role, ...match.interests].some((text) =>
            text.toLowerCase().includes(search),
          ),
        )
        .slice(0, 4)
    : [];

  function publish(post: DashboardPost) {
    const updated = [post, ...localPosts];
    setLocalPosts(updated);
    setPanel(null);
    try {
      localStorage.setItem(storageKey, JSON.stringify(updated));
      setNotice("Post saved on this device.");
    } catch {
      setNotice("Post added for this visit. Browser storage is unavailable.");
    }
  }

  function startMessage(match: Match) {
    setMessageSent(false);
    setPanel({ kind: "message", match });
  }

  async function signOut() {
    try {
      const response = await fetch("/api/auth/logout", { method: "POST" });
      if (!response.ok) throw new Error("Could not log out");
      window.location.assign("/login");
    } catch {
      setNotice("Couldn’t log out. Try again.");
    }
  }

  return (
    <div className="dash-page">
      <header className="dash-nav">
        <div className="dash-nav-inner">
          <a
            className="dash-logo"
            href="/dashboard"
            aria-label="Hatch dashboard"
          >
            <span>
              <Egg size={20} aria-hidden="true" />
            </span>
            Hatch
          </a>
          <div className="dash-search" role="search">
            <Search size={18} aria-hidden="true" />
            <input
              aria-label="Search builders, posts, skills"
              placeholder="Search builders, posts, skills..."
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Escape") setQuery("");
              }}
            />
            {search && (
              <div className="dash-popover dash-search-results">
                {matchingPeople.map((match) => (
                  <button
                    key={match.name}
                    onClick={() => {
                      setQuery("");
                      startMessage(match);
                    }}
                  >
                    <CircleUserRound size={16} aria-hidden="true" />{" "}
                    {match.name}
                    <small>{match.role}</small>
                  </button>
                ))}
                {matchingPosts.map((post) => (
                  <button
                    key={post.id}
                    onClick={() => {
                      setQuery("");
                      setPanel({ kind: "post", post });
                    }}
                  >
                    <LayoutGrid size={16} aria-hidden="true" /> {post.title}
                  </button>
                ))}
                {!matchingPosts.length && !matchingPeople.length && (
                  <p>No results found.</p>
                )}
              </div>
            )}
          </div>
          <div className="dash-nav-actions">
            <details
              className="dash-menu"
              onToggle={(event) => {
                if (event.currentTarget.open) setRead(true);
              }}
            >
              <summary className="dash-icon-button" aria-label="Notifications">
                <Bell size={19} aria-hidden="true" />
                {sample && !read && <span className="dash-notification-dot" />}
              </summary>
              <div className="dash-popover">
                <strong>Notifications</strong>
                <p>
                  {sample
                    ? "3 new matches since yesterday."
                    : "You’re all caught up."}
                </p>
              </div>
            </details>
            <details className="dash-menu">
              <summary className="dash-account" aria-label="Account menu">
                <Avatar name={account.name} tone="lilac" />
                <ChevronDown size={14} aria-hidden="true" />
              </summary>
              <div className="dash-popover">
                <strong>{account.name}</strong>
                <a href={sample ? "/dashboard?view=empty" : "/dashboard"}>
                  {sample ? "Preview empty dashboard" : "Show sample data"}
                </a>
                <button onClick={() => void signOut()}>Log out</button>
              </div>
            </details>
          </div>
        </div>
      </header>

      <main id="main-content" className="dash-shell" tabIndex={-1}>
        <div className="dash-greeting">
          <h1>Good morning, {account.name.trim().split(/\s+/)[0]}</h1>
          <p>
            {sample
              ? "3 new matches since yesterday."
              : "Your activity will show here as you build connections."}
          </p>
          {sample && <span className="dash-sample">Sample data</span>}
        </div>
        <div className="dash-grid">
          <ActivityCard sample={sample} />
          <aside className="dash-side" aria-label="Connections">
            <section
              className="dash-card dash-matches"
              aria-labelledby="dash-matches-title"
            >
              <div className="dash-card-heading">
                <h2 id="dash-matches-title">
                  <Sparkles size={19} aria-hidden="true" /> Top matches
                </h2>
              </div>
              {matches.length ? (
                <>
                  <ul className="dash-match-list" role="list">
                    {matches
                      .slice(0, showMatches ? matches.length : 4)
                      .map((match) => (
                        <li key={match.name}>
                          <div className="dash-match-identity">
                            <Avatar name={match.name} tone={match.tone} />
                            <div>
                              <strong>{match.name}</strong>
                              <p>{match.role}</p>
                            </div>
                            <strong className="dash-score">
                              {match.score}%
                            </strong>
                          </div>
                          <progress
                            aria-label={`Match with ${match.name}`}
                            value={match.score}
                            max="100"
                          />
                          <div className="dash-match-actions">
                            <div>
                              {match.interests.map((interest) => (
                                <span key={interest}>{interest}</span>
                              ))}
                            </div>
                            <button
                              className="dash-message"
                              onClick={() => startMessage(match)}
                            >
                              Message
                              <span className="sr-only"> {match.name}</span>
                            </button>
                          </div>
                        </li>
                      ))}
                  </ul>
                  <button
                    className="dash-text-button dash-matches-more"
                    aria-expanded={showMatches}
                    onClick={() => setShowMatches(!showMatches)}
                  >
                    {showMatches ? "Show fewer matches" : "View all matches"}{" "}
                    <ArrowRight size={15} aria-hidden="true" />
                  </button>
                </>
              ) : (
                <Empty
                  icon={<Sparkles size={21} />}
                  title="Your matches will appear here"
                  body="As you connect with builders, you’ll see who shares your interests."
                />
              )}
            </section>

            <section
              className="dash-card dash-requests"
              aria-labelledby="dash-requests-title"
            >
              <div className="dash-card-heading">
                <h2 id="dash-requests-title">
                  <UserRoundPlus size={19} aria-hidden="true" /> Connection
                  requests
                </h2>
              </div>
              {requests.length ? (
                <ul role="list">
                  {requests.map((request) => (
                    <li key={request.name}>
                      <Avatar name={request.name} tone={request.tone} />
                      <div>
                        <strong>{request.name}</strong>
                        <p>{request.role}</p>
                      </div>
                      <button
                        className="dash-icon-button dash-accept"
                        aria-label={`Accept ${request.name}`}
                        onClick={() => {
                          setRequests(
                            requests.filter((item) => item !== request),
                          );
                          setNotice(
                            `Accepted ${request.name}’s sample request.`,
                          );
                        }}
                      >
                        <Check size={17} aria-hidden="true" />
                      </button>
                      <button
                        className="dash-icon-button"
                        aria-label={`Decline ${request.name}`}
                        onClick={() => {
                          setRequests(
                            requests.filter((item) => item !== request),
                          );
                          setNotice(
                            `Declined ${request.name}’s sample request.`,
                          );
                        }}
                      >
                        <X size={17} aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="dash-request-empty">You’re all caught up.</p>
              )}
            </section>
          </aside>

          <section
            className="dash-card dash-posts"
            aria-labelledby="dash-posts-title"
          >
            <div className="dash-card-heading">
              <h2 id="dash-posts-title">
                <LayoutGrid size={19} aria-hidden="true" /> Your posts
              </h2>
              {!!posts.length && (
                <button
                  className="dash-text-button"
                  aria-expanded={showPosts}
                  onClick={() => setShowPosts(!showPosts)}
                >
                  {showPosts ? "Show less" : "View all"}{" "}
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              )}
            </div>
            {posts.length ? (
              <div className="dash-post-grid">
                <button
                  className="dash-new-tile"
                  onClick={() => setPanel({ kind: "compose" })}
                >
                  <span>
                    <Plus size={22} aria-hidden="true" />
                  </span>{" "}
                  New post
                </button>
                {posts.slice(0, showPosts ? posts.length : 7).map((post) => (
                  <button
                    className="dash-post"
                    key={post.id}
                    onClick={() => setPanel({ kind: "post", post })}
                  >
                    <PostCover post={post} />
                    <span className="dash-post-info">
                      <span className="dash-post-type" data-type={post.type}>
                        {post.type}
                      </span>
                      <strong>{post.title}</strong>
                      <PostStats post={post} />
                    </span>
                  </button>
                ))}
              </div>
            ) : (
              <Empty
                icon={<Lightbulb size={22} />}
                title="Share your first project"
                body="Post what you’re building or who you’d like to build with."
              >
                <button
                  className="dash-primary"
                  onClick={() => setPanel({ kind: "compose" })}
                >
                  <Plus size={17} aria-hidden="true" /> New post
                </button>
              </Empty>
            )}
          </section>
        </div>
      </main>
      <button
        className="dash-primary dash-mobile-new"
        onClick={() => setPanel({ kind: "compose" })}
      >
        <Plus size={20} aria-hidden="true" /> New post
      </button>
      <div className="dash-status" role="status">
        {notice && (
          <span>
            {notice}
            <button
              aria-label="Dismiss notification"
              onClick={() => setNotice("")}
            >
              <X size={15} aria-hidden="true" />
            </button>
          </span>
        )}
      </div>
      {panel && (
        <Drawer
          title={
            panel.kind === "post"
              ? panel.post.title
              : panel.kind === "message"
                ? `Message ${panel.match.name}`
                : "New post"
          }
          onClose={() => setPanel(null)}
        >
          {panel.kind === "compose" && <Composer publish={publish} />}
          {panel.kind === "post" && (
            <div className="dash-post-detail">
              <PostCover post={panel.post} />
              <span className="dash-post-type" data-type={panel.post.type}>
                {panel.post.type}
              </span>
              <p>{panel.post.body}</p>
              <PostStats post={panel.post} />
            </div>
          )}
          {panel.kind === "message" &&
            (messageSent ? (
              <p role="status">
                Message preview complete. Sample profiles can’t receive
                messages.
              </p>
            ) : (
              <form
                className="dash-compose"
                onSubmit={(event) => {
                  event.preventDefault();
                  setMessageSent(true);
                }}
              >
                <p>Try the message composer with this sample profile.</p>
                <label>
                  Your message
                  <textarea name="message" rows={5} maxLength={2000} required />
                </label>
                <button className="dash-primary" type="submit">
                  <MessageCircle size={17} aria-hidden="true" /> Preview message
                </button>
              </form>
            ))}
        </Drawer>
      )}
    </div>
  );
}

function Avatar({ name, tone }: { name: string; tone: string }) {
  return (
    <span
      className="dash-avatar"
      data-tone={tone}
      role="img"
      aria-label={`${name} avatar`}
    >
      {name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0])
        .join("")
        .toUpperCase()}
    </span>
  );
}

function PostCover({ post }: { post: DashboardPost }) {
  return (
    <span className="dash-cover" data-tone={post.cover}>
      {post.image ? (
        <img src={post.image} alt={`Cover for ${post.title}`} />
      ) : (
        <span aria-hidden="true">
          {post.type === "Idea" ? (
            <Lightbulb />
          ) : post.type === "Looking for" ? (
            <ArrowDownRight />
          ) : (
            <Code2 />
          )}
        </span>
      )}
    </span>
  );
}

function PostStats({ post }: { post: DashboardPost }) {
  return (
    <span className="dash-post-stats">
      <span>
        <Eye size={13} aria-hidden="true" />
        <span className="sr-only">Views </span>
        {post.views}
      </span>
      <span>
        <Heart size={13} aria-hidden="true" />
        <span className="sr-only">Likes </span>
        {post.likes}
      </span>
    </span>
  );
}

function Empty({
  icon,
  title,
  body,
  children,
}: {
  icon: ReactNode;
  title: string;
  body: string;
  children?: ReactNode;
}) {
  return (
    <div className="dash-empty">
      <span aria-hidden="true">{icon}</span>
      <h3>{title}</h3>
      <p>{body}</p>
      {children}
    </div>
  );
}

function Drawer({
  title,
  children,
  onClose,
}: {
  title: string;
  children: ReactNode;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);
  return (
    <dialog
      ref={ref}
      className="dash-drawer"
      aria-labelledby="dash-drawer-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          const box = event.currentTarget.getBoundingClientRect();
          if (event.clientX < box.left || event.clientY > box.bottom) onClose();
        }
      }}
    >
      <div className="dash-card-heading">
        <h2 id="dash-drawer-title">{title}</h2>
        <button
          className="dash-icon-button"
          aria-label="Close panel"
          onClick={onClose}
        >
          <X size={20} aria-hidden="true" />
        </button>
      </div>
      {children}
    </dialog>
  );
}

function Composer({ publish }: { publish: (post: DashboardPost) => void }) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const reading = useRef(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (reading.current) return;
    const form = new FormData(event.currentTarget);
    const title = String(form.get("title")).trim();
    const body = String(form.get("body")).trim();
    const type = form.get("type") as PostType;
    const file = form.get("image");
    if (!title || !body) {
      setError("Enter a title and a description.");
      return;
    }
    if (
      file instanceof File &&
      file.size &&
      (file.size > 750_000 ||
        !["image/jpeg", "image/png", "image/webp"].includes(file.type))
    ) {
      setError("Choose a JPG, PNG, or WebP image under 750 KB.");
      return;
    }
    reading.current = true;
    setBusy(true);
    setError("");
    try {
      const image =
        file instanceof File && file.size
          ? await new Promise<string>((resolve, reject) => {
              const reader = new FileReader();
              reader.onload = () => resolve(String(reader.result));
              reader.onerror = reject;
              reader.readAsDataURL(file);
            })
          : undefined;
      publish({
        id: crypto.randomUUID(),
        title,
        body,
        type,
        cover: "lilac",
        image,
        views: 0,
        likes: 0,
      });
    } catch {
      setError("Couldn’t read that image. Try another file.");
    } finally {
      reading.current = false;
      setBusy(false);
    }
  }

  return (
    <form className="dash-compose" onSubmit={submit}>
      <label>
        Title
        <input name="title" required maxLength={80} />
      </label>
      <label>
        Body
        <textarea name="body" rows={6} required maxLength={4000} />
      </label>
      <label>
        Type
        <select name="type">
          {postTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
      </label>
      <label>
        <span className="dash-upload-label">
          <ImagePlus size={16} aria-hidden="true" /> Cover image{" "}
          <small>(optional)</small>
        </span>
        <input
          name="image"
          type="file"
          accept="image/jpeg,image/png,image/webp"
        />
      </label>
      {error && (
        <p className="dash-form-error" role="alert">
          {error}
        </p>
      )}
      <button className="dash-primary" type="submit" disabled={busy}>
        {busy ? "Saving…" : "Save post"}{" "}
        <ArrowRight size={17} aria-hidden="true" />
      </button>
    </form>
  );
}
