import { useEffect, useRef, useState } from "react";
import { Plus, Search, PanelLeft, ArrowUp } from "lucide-react";
import { FaReact, FaNodeJs, FaWhatsapp, FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";
import {
    SiJavascript, SiTypescript, SiNextdotjs, SiTailwindcss, SiExpress, SiPrisma, SiMongodb,
    SiFirebase, SiCloudinary, SiKotlin, SiGooglegemini, SiRazorpay, SiPuppeteer, SiVite,
} from "react-icons/si";
import experience from "../data/ExperienceData";
// import photo from "../assets/manish.png";
import photo from "../assets/manish.webp";

const TABS = [
    { id: "overview", label: "Portfolio overview", title: "What would you like to explore?", keys: /overview|home|hello|^hi\b/i },
    { id: "about", label: "About me", title: "About me", keys: /about|who|manish|yourself/i },
    { id: "projects", label: "Projects", title: "Projects", keys: /project|built|portfolio|best/i },
    { id: "work", label: "Experience", title: "Experience", keys: /exp|work(ed)?\b|job|company/i },
    { id: "toolkit", label: "Toolkit", title: "Toolkit", keys: /tool|stack|skill|tech|react|node/i },
    { id: "contact", label: "Contact", title: "Let’s build something useful", keys: /hire|contact|mail|talk|freelance|phone|whatsapp/i },
];
const tab = (id) => TABS.find((t) => t.id === id);

// Two-line summaries, matched by the id in your experience data
const SHORT = {
    1: "Fast, SEO-friendly interfaces in React and Next.js, with better Core Web Vitals.",
    2: "Built and deployed a MERN store with payments, auth and order management.",
    3: "Full stack marketplace on React and Firebase with realtime updates.",
};

const PROJECTS = [
    { name: "devmanish.com", lang: "JavaScript", about: "My personal developer portfolio." },
    { name: "AI_Agent", lang: "JavaScript", about: "WhatsApp AI assistant that replies in Hindi, English and Hinglish." },
    { name: "manishai", lang: "TypeScript", about: "Manish AI: WhatsApp assistants for businesses." },
    { name: "Nudge", lang: "Kotlin", about: "Evening habit check-in app with AI notifications." },
    { name: "resume-tailor", lang: "TypeScript", about: "Rewrites your resume to match a job. Free, no login." },
    { name: "matural.shop", lang: "JavaScript", about: "Live MERN store with Razorpay payments." },
];
const LANG = { JavaScript: "#f1e05a", TypeScript: "#3178c6", Kotlin: "#A97BFF" };

// Icons without a color follow the text color, so they stay visible in dark mode
const TOOLKIT = {
    Frontend: [
        ["JavaScript", SiJavascript, "#F7DF1E"], ["TypeScript", SiTypescript, "#3178C6"], ["React", FaReact, "#61DAFB"],
        ["Next.js", SiNextdotjs], ["Tailwind", SiTailwindcss, "#38BDF8"], ["Vite", SiVite, "#646CFF"],
    ],
    "Backend and data": [
        ["Node.js", FaNodeJs, "#53A848"], ["Express", SiExpress], ["MongoDB", SiMongodb, "#4FAA41"],
        ["Prisma", SiPrisma], ["Firebase", SiFirebase, "#FFA000"],
    ],
    "AI, mobile and services": [
        ["Gemini", SiGooglegemini, "#8E75B2"], ["Kotlin", SiKotlin, "#7F52FF"], ["Puppeteer", SiPuppeteer, "#40B5A4"],
        ["Cloudinary", SiCloudinary, "#3448C5"], ["Razorpay", SiRazorpay, "#3395FF"],
    ],
};

const CONTACTS = [
    { icon: FaWhatsapp, color: "#25D366", label: "WhatsApp", text: "+91 84352 13004", href: "https://wa.me/918435213004" },
    { icon: FaEnvelope, color: "#EA4335", label: "Email", text: "hello@manishai.xyz", href: "mailto:hello@manishai.xyz" },
    { icon: FaLinkedin, color: "#0A66C2", label: "LinkedIn", text: "manish-mandrai", href: "https://www.linkedin.com/in/manish-mandrai/" },
    { icon: FaGithub, label: "GitHub", text: "ManishMandrai", href: "https://github.com/ManishMandrai" },
];

const muted = "text-[var(--text-secondary)]";
const box = "rounded-md border border-[var(--text-primary)]/10 bg-[var(--text-primary)]/5";
const external = { target: "_blank", rel: "noreferrer" };

function Extra({ id }) {
    if (id === "about")
        return (
    <div className="space-y-3 text-xs leading-relaxed">
                <div className="flex gap-3">
                    <div className="min-w-0 flex-1 space-y-2">
                        <div className={muted}>Full Stack Developer, Bhopal, India</div>
                        <p>Currently deep into <b>LLMs, agents</b> and Next.js.</p>
                    </div>
                <img src={photo} alt="Manish Kumar" className="-mt-9 h-34 w-30 shrink-0 rounded-sm object-cover" />
                </div>
                <div>
                    <h3 className="mb-1 text-[13px] font-bold">How I work</h3>
                    <ul className="list-disc space-y-0.5 pl-4">
                        <li>Start from the real problem and its users.</li>
                        <li>Design the whole flow, from database to screen.</li>
                        <li>Handle validation, fallbacks and failures.</li>
                        <li>Ship, watch how it’s used, and improve.</li>
                    </ul>
                </div>
                <div>
                    <h3 className="mb-1 text-[13px] font-bold">Current focus</h3>
                    <p>AI-powered products, WhatsApp assistants and fast web apps.</p>
                </div>
            </div>
        );

    if (id === "work")
        return (
            <div className="divide-y divide-[var(--text-primary)]/10">
                {experience.map((e) => (
                    <div key={e.id} className="py-2.5 first:pt-0">
                        <a href={e.url} {...external} className="text-[13px] font-bold hover:underline">{e.company} · {e.type}</a>
                        <div className={`text-[11px] capitalize ${muted}`}>{e.dates}</div>
                        <p className="mt-1 line-clamp-2 text-xs">{SHORT[e.id] || e.description}</p>
                    </div>
                ))}
            </div>
        );

    if (id === "projects")
        return (
            <div className="grid grid-cols-2 gap-2">
                {PROJECTS.map((p) => (
                    <a key={p.name} href={`https://github.com/ManishMandrai/${p.name}`} {...external}
                        className={`${box} flex flex-col gap-1 p-2.5 hover:border-[var(--accent)]`}>
                        <span className="break-words text-xs font-bold">{p.name}</span>
                        <span className={`text-[11px] leading-snug ${muted}`}>{p.about}</span>
                        <span className={`mt-auto flex items-center gap-1.5 pt-1 text-[10px] ${muted}`}>
                            <span className="h-2 w-2 rounded-full" style={{ background: LANG[p.lang] }} /> {p.lang}
                        </span>
                    </a>
                ))}
            </div>
        );

    if (id === "toolkit")
        return (
            <div className="space-y-3">
                {Object.entries(TOOLKIT).map(([group, items]) => (
                    <div key={group}>
                        <div className={`mb-1.5 text-xs ${muted}`}>{group}</div>
                        <div className="flex flex-wrap gap-1.5">
                            {items.map(([name, Icon, color]) => (
                                <span key={name} className={`${box} flex items-center gap-1.5 px-2.5 py-1.5 text-xs`}>
                                    <Icon size={16} color={color} aria-hidden="true" /> {name}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        );

    return (
        <div>
            <div className={`text-[10px] font-bold uppercase tracking-widest ${muted}`}>Open to good problems</div>
            <p className="mb-3 mt-1 text-xs">
                If you’re working on a web product, an AI assistant or a full stack app, I’d like to hear what you’re building.
            </p>
            <div className="space-y-2">
                {CONTACTS.map(({ icon: Icon, color, label, text, href }) => (
                    <a key={label} href={href} {...external} className={`${box} flex items-center gap-2.5 px-3 py-2 text-xs hover:border-[var(--accent)]`}>
                        <Icon size={18} color={color} aria-hidden="true" />
                        <span className="font-bold">{label}</span>
                        <span className={`ml-auto truncate ${muted}`}>{text} ↗</span>
                    </a>
                ))}
            </div>
        </div>
    );
}

const CLAY = "#D97757";
const hover = "hover:bg-[var(--text-primary)]/5";

function Item({ children, selected, ...props }) {
    return (
        <button type="button" {...props}
            className={`flex w-full shrink-0 items-center gap-2 rounded-md px-2 py-1.5 text-left text-xs ${hover} ${selected ? "bg-[var(--text-primary)]/10 font-bold" : ""}`}>
            {children}
        </button>
    );
}

const Dot = () => <span className={`h-1.5 w-1.5 shrink-0 rounded-full border border-current ${muted}`} />;
const Group = ({ children }) => <div className={`px-2 pb-1 pt-3 text-[10px] ${muted}`}>{children}</div>;

export default function ClaudeCard() {
    const [page, setPage] = useState("overview");
    const [asked, setAsked] = useState("");
    const [sidebar, setSidebar] = useState(true);
    const [run, setRun] = useState(0);
    const [step, setStep] = useState(0); // characters typed
    const [draft, setDraft] = useState("");
    const scroller = useRef(null);
    const input = useRef(null);
    const title = page === "unknown" ? "I only know about Manish’s work." : tab(page).title;
    const done = step >= title.length;

    useEffect(() => {
        if (scroller.current) scroller.current.scrollTop = 0;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setStep(title.length);
            return;
        }
        let n = 0;
        setStep(n);
        const id = setInterval(() => {
            setStep(++n);
            if (n >= title.length) clearInterval(id);
        }, 25);
        return () => clearInterval(id);
    }, [run, title]);

    const open = (id, question = "") => {
        setPage(id);
        setAsked(question);
        setRun((r) => r + 1);
    };

    const send = (e) => {
        e.preventDefault();
        const q = draft.trim();
        if (!q) return;
        open(TABS.find((t) => t.keys.test(q))?.id || "unknown", q);
        setDraft("");
    };

    const nav = (id) => (
        <Item key={id} selected={page === id} onClick={() => open(id)}><Dot /> {tab(id).label}</Item>
    );

    return (
        <div className="hidden relative top-8  md:flex h-[540px]  w-full overflow-hidden rounded-md border border-[var(--text-primary)]/15 bg-[var(--surface)] text-left text-[var(--text-primary)] shadow-[0_20px_40px_rgba(0,0,0,0.25)]">
            {sidebar && (
                <aside className="flex w-[160px] shrink-0 flex-col border-r border-[var(--text-primary)]/10 bg-[var(--bg)]">
                    <div className="flex items-center justify-between px-3 py-2.5">
                        <span className="flex items-center gap-1.5 font-serif text-lg font-bold"><span style={{ color: CLAY }}>✳</span> Claude</span>
                        <button type="button" onClick={() => setSidebar(false)} aria-label="Hide sidebar" className={`rounded p-1 ${hover}`}><PanelLeft size={14} /></button>
                    </div>

                    <nav className="min-h-0 flex-1 overflow-y-auto px-2 pb-2">
                        <Item onClick={() => open("overview")}><Plus size={13} /> New chat</Item>
                        <Item onClick={() => input.current.focus()}><Search size={13} /> Search</Item>
                        <Group>Your work</Group>
                        {["overview", "about"].map(nav)}
                        <Group>Organizations</Group>
                        {experience.map((e) => (
                            <Item key={e.id} onClick={() => open("work")}><Dot /> <span className="truncate">{e.company}</span></Item>
                        ))}
                        <Group>More</Group>
                        {["projects", "work", "toolkit", "contact"].map(nav)}
                    </nav>

                    <div className="flex items-center gap-2 border-t border-[var(--text-primary)]/10 p-2.5">
                        <img src={photo} alt="" className="h-7 w-7 rounded-full object-cover" />
                        <div className="min-w-0">
                            <div className="truncate text-xs">Manish Kumar</div>
                            <div className={`truncate text-[10px] ${muted}`}>Portfolio workspace</div>
                        </div>
                    </div>
                </aside>
            )}

            <div className="flex min-w-0 flex-1 flex-col">
                <header className="flex items-center gap-2 border-b border-[var(--text-primary)]/10 px-3 py-3">
                    {!sidebar && (
                        <button type="button" onClick={() => setSidebar(true)} aria-label="Show sidebar" className={`rounded p-1 ${hover}`}><PanelLeft size={14} /></button>
                    )}
                    <span className="text-sm font-bold">Manish Kumar</span>
                </header>

                <div ref={scroller} className="min-h-0 flex-1 overflow-y-auto px-4 py-4">
                    {asked && (
                        <div className="mb-3 ml-auto w-fit max-w-[85%] break-words rounded-2xl bg-[var(--text-primary)]/10 px-3 py-1.5 text-xs">{asked}</div>
                    )}
                    <div className="text-2xl font-bold" style={{ color: CLAY }} aria-hidden="true">✳</div>
                    <h2 style={{ fontSize: "20px", lineHeight: 1.4, margin: "2px 0 8px" }} className="font-bold">
                        {title.slice(0, step)}{!done && "▍"}
                    </h2>



                    {page === "overview" && (
                        <>
                            <p className={`mb-3 text-xs ${muted}`}>I’m Manish’s portfolio. Pick a topic or browse the workspace.</p>
                            <div className="grid grid-cols-2 gap-2">
                                {["about", "work", "projects", "toolkit", "contact"].map((id) => (
                                    <button key={id} type="button" onClick={() => open(id)}
                                        className={`${box} px-3 py-2.5 text-left text-xs last:col-span-2 hover:border-[var(--text-primary)]/30`}>
                                        {tab(id).label}
                                    </button>
                                ))}
                            </div>
                        </>
                    )}
                    {page !== "overview" && page !== "unknown" && <Extra id={page} />}
                    {page === "unknown" && <p className={`text-xs ${muted}`}>Try one of the topics in the sidebar.</p>}
                </div>

                <form onSubmit={send} className="m-3 mt-0 rounded-md border border-[var(--text-primary)]/15 bg-[var(--text-primary)]/5 p-2.5">
                    <input ref={input} value={draft} onChange={(e) => setDraft(e.target.value)}
                        aria-label="Ask about Manish" placeholder="Ask about Manish’s work…"
                        className="w-full bg-transparent px-1 text-xs outline-none" />
                    <div className="mt-2 flex items-center gap-2">
                        <Plus size={15} className={muted} aria-hidden="true" />
                        {/* <span className={`text-[10px] ${muted}`}>Scripted answers, not live AI</span> */}
                        <span className={`text-[10px] ${muted}`}>Powered by if-else and confidence</span>
                        <button type="submit" aria-label="Send" className="ml-auto rounded-lg p-1.5 text-white" style={{ background: CLAY }}><ArrowUp size={14} /></button>
                    </div>
                </form>
            </div>
        </div>
    );
}