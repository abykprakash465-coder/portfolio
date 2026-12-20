const { useState, useRef } = React;

const BUBBLES = [
    { left: "45%", size: 30, duration: "22s", color: "rgba(37, 99, 235, 0.3)", delay: "-8s" },
    { left: "80%", size: 40, duration: "34s", color: "rgba(34, 211, 238, 0.2)", delay: "-5s" },
    { left: "15%", size: 20, duration: "18s", color: "rgba(167, 139, 250, 0.3)", delay: "-10s" },
    { left: "5%", size: 100, duration: "30s", color: "rgba(59, 130, 246, 0.2)" },
    { left: "25%", size: 60, duration: "26s", color: "rgba(6, 182, 212, 0.2)", blur: "2px" },
    { left: "65%", size: 80, duration: "38s", color: "rgba(139, 92, 246, 0.15)", blur: "4px" },
    { left: "10%", size: 40, duration: "20s", blur: "0px" },
    { left: "20%", size: 50, duration: "30s", blur: "2px", delay: "-6s" },
    { left: "50%", size: 90, duration: "35s", blur: "6px", delay: "-14s", color: "rgba(59, 130, 246, 0.1)" },
    { left: "85%", size: 30, duration: "25s", blur: "1px", delay: "-9s" },
    { left: "40%", size: 120, duration: "46s", blur: "10px", delay: "-25s", color: "rgba(139, 92, 246, 0.1)" },
    { left: "30%", size: 80, duration: "26s", blur: "4px", color: "rgba(6, 182, 212, 0.2)", delay: "-5s" },
    { left: "70%", size: 150, duration: "40s", blur: "12px", color: "rgba(59, 130, 246, 0.1)", delay: "-8s" },
    { left: "35%", size: 25, duration: "18s", color: "rgba(56, 189, 248, 0.4)", delay: "-4s" },
    { left: "60%", size: 110, duration: "42s", color: "rgba(147, 197, 253, 0.1)", blur: "8px", delay: "-20s" },
    { left: "95%", size: 45, duration: "28s", color: "rgba(103, 232, 249, 0.2)", blur: "3px", delay: "-16s" },
    { left: "2%", size: 70, duration: "36s", color: "rgba(196, 181, 253, 0.15)", blur: "5px", delay: "-12s" },
    { left: "55%", size: 35, duration: "21s", color: "rgba(37, 99, 235, 0.2)", delay: "-7s" },
];

const SPAWN_COLORS = [
    "rgba(37, 99, 235, 0.3)",
    "rgba(6, 182, 212, 0.28)",
    "rgba(139, 92, 246, 0.25)",
    "rgba(56, 189, 248, 0.35)",
];

const PROJECTS = [
    {
        title: "My First Unity Project - Flappy Bird",
        image: "assets/flappy-bird.png",
        description: "My first Unity project - Flappy Bird.",
        tags: ["C#", "Unity"],
    },
    {
        title: "Portfolio",
        image: "assets/portfolio.jpg",
        url: "https://abykprakash465-coder.github.io/portfolio/",
        description: "Updated portfolio by adding react to it.",
        tags: ["React", "HTML", "CSS"]
    },
    {
        title: "Byt-E Recycling",
        image: "assets/byte.png",
        url: "https://abykprakash465-coder.github.io/byte/",
        description: "E-waste management platform built with HTML and CSS.Used to learn html and css.",
        tags: ["HTML", "CSS"],
    },
];

const SKILLS = [
    {
        category: "Learnt",
        headingColor: "text-blue-600",
        items: ["Python", "C Programming","C#", "HTML5 & CSS","React"],
    },
    {
        category: "Developing",
        headingColor: "text-emerald-600",
        items: ["Blender 3D", "Unity"],
    },
    {
        category:"Learning",
        headingColor:"text-emerald-600",
        items:["Rust"]
    }
];

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav className="fixed w-full bg-white/80 backdrop-blur-md z-50 border-b border-slate-200">
            <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
                <a href="#" className="font-bold text-xl tracking-tight">Aby</a>

                <div className="space-x-8 hidden md:flex items-center">
                    <a href="#work" className="hover:text-blue-600 transition">Work</a>
                    <a href="#skills" className="hover:text-blue-600 transition">Skills</a>
                    <a href="#contact" className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm hover:bg-slate-800 transition">
                        Contact
                    </a>
                </div>

                <button
                    type="button"
                    aria-label="Toggle navigation menu"
                    onClick={() => setMenuOpen((prev) => !prev)}
                    className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        {menuOpen ? (
                            <>
                                <line x1="18" y1="6" x2="6" y2="18" />
                                <line x1="6" y1="6" x2="18" y2="18" />
                            </>
                        ) : (
                            <>
                                <line x1="3" y1="6" x2="21" y2="6" />
                                <line x1="3" y1="12" x2="21" y2="12" />
                                <line x1="3" y1="18" x2="21" y2="18" />
                            </>
                        )}
                    </svg>
                </button>
            </div>

            {menuOpen && (
                <div className="md:hidden px-6 pb-4 flex flex-col gap-3 border-t border-slate-100 bg-white/95">
                    <a href="#work" onClick={() => setMenuOpen(false)} className="pt-3 hover:text-blue-600 transition">Work</a>
                    <a href="#skills" onClick={() => setMenuOpen(false)} className="hover:text-blue-600 transition">Skills</a>
                    <a href="#contact" onClick={() => setMenuOpen(false)} className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm text-center">
                        Contact
                    </a>
                </div>
            )}
        </nav>
    );
}

function Hero() {
    return (
        <section className="pt-32 pb-20 px-6 relative z-10 pointer-events-none">
            <div className="max-w-3xl mx-auto text-center">
                <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                    Computer Science &amp; Design Enthusiast.
                </h1>
                <p className="text-lg text-slate-600 mb-10 leading-relaxed">
                    Building efficient systems and immersive visual experiences. Focused on sustainable tech.
                </p>
                <div className="flex justify-center gap-4">
                    <a href="#work" className="pointer-events-auto px-6 py-3 bg-blue-600 text-white rounded-full font-medium hover:shadow-lg transition">
                        View Projects
                    </a>
                </div>
            </div>
        </section>
    );
}

function BubblyArea({ children }) {
    const [bubbles, setBubbles] = useState(() =>
        BUBBLES.map((b, idx) => ({ ...b, id: `init-${idx}`, clicks: 0, popping: false }))
    );
    const [evadeOffsets, setEvadeOffsets] = useState({});
    const [poppedCount, setPoppedCount] = useState(0);
    const bubbleRefs = useRef({});

    function handleMouseMove(e) {
        const evadeRadius = 140;
        const maxPush = 34;
        const nextOffsets = {};

        for (const b of bubbles) {
            if (b.popping) continue;
            const el = bubbleRefs.current[b.id];
            if (!el) continue;

            const rect = el.getBoundingClientRect();
            const cx = rect.left + rect.width / 2;
            const cy = rect.top + rect.height / 2;
            const dx = cx - e.clientX;
            const dy = cy - e.clientY;
            const dist = Math.hypot(dx, dy);

            if (dist > 0 && dist < evadeRadius) {
                const strength = (1 - dist / evadeRadius) * maxPush;
                nextOffsets[b.id] = {
                    x: Number(((dx / dist) * strength).toFixed(1)),
                    y: Number(((dy / dist) * strength).toFixed(1)),
                };
            }
        }

        setEvadeOffsets(nextOffsets);
    }

    function handleMouseLeave() {
        setEvadeOffsets({});
    }

    function handleBubbleClick(e, id) {
        e.stopPropagation();
        const target = bubbles.find((b) => b.id === id);
        if (!target || target.popping) return;

        if (target.clicks + 1 >= 2) {
            setBubbles((prev) =>
                prev.map((b) => (b.id === id ? { ...b, clicks: 2, popping: true } : b))
            );
            setPoppedCount((c) => c + 1);

            setTimeout(() => {
                setBubbles((prev) => prev.filter((b) => b.id !== id));
                delete bubbleRefs.current[id];
            }, 280);
        } else {
            setBubbles((prev) =>
                prev.map((b) => (b.id === id ? { ...b, clicks: b.clicks + 1 } : b))
            );
        }
    }

    function handleSpawnBubble(e) {
        if (e.target.closest("a, button")) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const leftPct = `${(((e.clientX - rect.left) / rect.width) * 100).toFixed(1)}%`;
        const size = Math.floor(Math.random() * 65) + 30;
        const color = SPAWN_COLORS[Math.floor(Math.random() * SPAWN_COLORS.length)];
        const duration = `${Math.floor(Math.random() * 12) + 22}s`;

        setBubbles((prev) => [
            ...prev,
            {
                id: `spawn-${Date.now()}-${Math.random()}`,
                left: leftPct,
                bottom: `-${size}px`,
                size,
                duration,
                color,
                blur: "1px",
                delay: "0s",
                clicks: 0,
                popping: false,
            },
        ]);
    }

    function handleResetBubbles(e) {
        e.stopPropagation();
        setBubbles(BUBBLES.map((b, idx) => ({ ...b, id: `init-${idx}`, clicks: 0, popping: false })));
        setEvadeOffsets({});
        setPoppedCount(0);
    }

    return (
        <div
            className="bubbly-wrapper select-none"
            style={{ backgroundColor: "#f0f9f9" }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onClick={handleSpawnBubble}
        >
            {bubbles.map((b) => {
                const offset = evadeOffsets[b.id] || { x: 0, y: 0 };

                return (
                    <div
                        key={b.id}
                        className="bubble-layer"
                        style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }}
                    >
                        <div
                            ref={(el) => {
                                if (el) bubbleRefs.current[b.id] = el;
                                else delete bubbleRefs.current[b.id];
                            }}
                            onClick={(e) => handleBubbleClick(e, b.id)}
                            title={b.clicks === 1 ? "Click once more to pop!" : "Click twice to pop"}
                            className={`bubble ${b.clicks === 1 ? "bubble-hit" : ""} ${b.popping ? "bubble-pop" : ""}`}
                            style={{
                                left: b.left,
                                ...(b.bottom ? { bottom: b.bottom } : {}),
                                width: `${b.size}px`,
                                height: `${b.size}px`,
                                "--duration": b.duration,
                                ...(b.color ? { "--bubble-color": b.color } : {}),
                                ...(b.blur ? { "--blur": b.blur } : {}),
                                ...(b.delay ? { animationDelay: b.delay } : {}),
                            }}
                        />
                    </div>
                );
            })}

            {children}

            {poppedCount > 0 && (
                <div className="relative z-10 pb-8 flex justify-center">
                    <div className="inline-flex items-center gap-3 px-3 py-1.5 rounded-full bg-white/80 backdrop-blur-sm border border-slate-200 text-xs text-slate-600 shadow-sm">
                        <span>Popped: <strong className="text-slate-900">{poppedCount}</strong></span>
                        <button
                            type="button"
                            onClick={handleResetBubbles}
                            className="text-blue-600 hover:underline font-medium"
                        >
                            Reset
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

function Projects() {
    const [selectedTag, setSelectedTag] = useState("All");
    const allTags = ["All", ...new Set(PROJECTS.flatMap((p) => p.tags))];

    const visibleProjects = selectedTag === "All"
        ? PROJECTS
        : PROJECTS.filter((p) => p.tags.includes(selectedTag));

    return (
        <section id="work" className="py-20 px-6 relative z-10 pointer-events-none">
            <div className="max-w-5xl mx-auto">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-12">
                    <h2 className="text-3xl font-bold">Projects</h2>

                    {allTags.length > 2 && (
                        <div className="flex flex-wrap gap-2 pointer-events-auto">
                            {allTags.map((tag) => (
                                <button
                                    key={tag}
                                    type="button"
                                    onClick={() => setSelectedTag(tag)}
                                    className={`px-3 py-1 rounded-full text-xs font-medium transition ${selectedTag === tag
                                        ? "bg-blue-600 text-white"
                                        : "bg-white text-slate-600 border border-slate-200 hover:border-blue-400"
                                        }`}
                                >
                                    {tag}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                <div className="flex flex-wrap gap-6 pointer-events-auto">
                    {visibleProjects.map((project) => (
                        <div
                            key={project.title}
                            className="group p-5 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-300 w-full sm:w-[290px]"
                        >
                            {project.image && (
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-40 object-cover rounded-xl mb-4 border border-slate-100"
                                />
                            )}
                            <h3 className="text-lg font-bold group-hover:text-blue-600 transition">
                                {project.url ? (
                                    <a href={project.url} target="_blank" rel="noreferrer">
                                        {project.title}
                                    </a>
                                ) : (
                                    project.title
                                )}
                            </h3>
                            <p className="text-slate-500 text-xs mt-2">
                                {project.description}
                            </p>
                            <div className="mt-3 flex flex-wrap gap-2">
                                {project.tags.map((tag) => (
                                    <span key={tag} className="text-[10px] font-mono bg-slate-100 px-2 py-0.5 rounded">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

function Skills() {
    return (
        <section id="skills" className="py-20 px-6 relative z-10 pointer-events-none">
            <div className="max-w-5xl mx-auto">
                <h2 className="text-3xl font-bold mb-12">What I Know</h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {SKILLS.map((group) => (
                        <div key={group.category}>
                            <h3 className={`text-sm font-bold uppercase tracking-widest ${group.headingColor} mb-4`}>
                                {group.category}
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {group.items.map((skill) => (
                                    <span key={skill} className="px-3 py-1 bg-white border border-slate-200 rounded-md text-sm font-medium">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

function Contact() {
    return (
        <section id="contact" className="py-24 px-6 bg-slate-900 text-white">
            <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-4xl md:text-5xl font-bold mb-6">
                    Let&apos;s build something <span className="text-blue-400 italic">remarkable</span>.
                </h2>
                <p className="text-slate-400 text-lg mb-10 max-w-xl mx-auto">
                    Currently looking for new opportunities and interesting projects and Collabs.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <a
                        href="https://github.com/abykprakash465-coder?tab=repositories"
                        target="_blank"
                        rel="noreferrer"
                        className="group p-6 bg-slate-800/50 border border-slate-700 rounded-2xl hover:border-emerald-500 transition-all duration-300"
                    >
                        <div className="text-emerald-400 mb-4 flex justify-center">
                            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:scale-110 transition-transform duration-300">
                                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                                <path d="M9 18c-4.51 2-5-2-7-2" />
                            </svg>
                        </div>
                        <h3 className="font-semibold text-lg text-white">GitHub</h3>
                    </a>

                    <a
                        href="https://linkedin.com/in/yourprofile"
                        target="_blank"
                        rel="noreferrer"
                        className="group p-6 bg-slate-800/50 border border-slate-700 rounded-2xl hover:border-blue-400 transition-all duration-300"
                    >
                        <div className="text-blue-400 mb-4 flex justify-center">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:scale-110 transition-transform duration-300">
                                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                                <rect width="4" height="12" x="2" y="9" />
                                <circle cx="4" cy="4" r="2" />
                            </svg>
                        </div>
                        <h3 className="font-semibold text-lg">LinkedIn</h3>
                    </a>

                    <a
                        href="https://instagram.com/aby_0562"
                        target="_blank"
                        rel="noreferrer"
                        className="group p-6 bg-slate-800/50 border border-slate-700 rounded-2xl hover:border-pink-500 transition-all duration-300"
                    >
                        <div className="text-pink-500 mb-4 flex justify-center">
                            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:scale-110 transition-transform duration-300">
                                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                            </svg>
                        </div>
                        <h3 className="font-semibold text-lg text-white">Instagram</h3>
                    </a>
                </div>

                <p className="mt-20 text-slate-600 text-sm font-mono uppercase tracking-widest">
                    Built with curiosity.
                </p>
            </div>
        </section>
    );
}

function App() {
    return (
        <>
            <Navbar />
            <BubblyArea>
                <Hero />
                <Projects />
                <Skills />
            </BubblyArea>
            <Contact />
        </>
    );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
