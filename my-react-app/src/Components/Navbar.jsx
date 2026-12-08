function Navbar ({ activePage, onNavigate, searchQuery, onSearchChange, onSearchSubmit }) {
    const navItems = [
        { id: "home", label: "Home" },
        { id: "about", label: "About" },
        { id: "characters", label: "Characters" },
        { id: "story-arcs", label: "Story Arcs" },
        { id: "world-lore", label: "World & Lore" },
        { id: "media-archive", label: "Media Archive" },
    ];

    return (
        <header className="bg-[#111] px-6 py-6 border-b-2 border-[#8b0000] shadow-lg flex flex-col items-center">
            <div className="text-center mb-4">
                <h1 className="text-3xl md:text-4xl font-bold tracking-widest text-white">
                    BLACK CLOVER
                </h1>
                <span className="text-xs uppercase tracking-[4px] text-[#888] block mt-1">
                    Digital Archive
                </span>
            </div>

            <form onSubmit={onSearchSubmit} className="w-full max-w-xl flex mb-5">
                <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Search characters, lore, magic, or arcs..."
                    className="flex-1 px-4 py-2.5 bg-[#222] border border-[#444] text-white text-sm focus:outline-none focus:border-[#ff3333]"
                />
                <button
                    type="submit"
                    className="px-5 py-2.5 bg-[#8b0000] hover:bg-[#ff3333] text-white text-sm transition cursor-pointer"
                    style={{ fontFamily: "var(--font-heading)" }}
                >
                    Search
                </button>
            </form>

            <nav>
                <ul className="flex flex-wrap justify-center gap-6">
                    {navItems.map((item) => (
                        <li key={item.id}>
                            <button
                                onClick={() => onNavigate(item.id)}
                                style={{ fontFamily: "var(--font-heading)" }}
                                className={`text-sm md:text-base py-1 transition cursor-pointer ${
                                    activePage === item.id
                                        ? "text-[#ff3333] drop-shadow-[0_0_8px_rgba(255,51,51,0.6)] -translate-y-0.5"
                                        : "text-white hover:text-[#ff3333]"
                                }`}
                            >
                                {item.label}
                            </button>
                        </li>
                    ))}
                </ul>
            </nav>
        </header>
    );
}

export default Navbar;