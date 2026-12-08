import { useState } from "react";
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import CharacterCard from "./Components/CharacterCard";
import ArcAccordionItem from "./Components/ArcAccordionItem";
import InfoModal from "./Components/InfoModal";
import {
  Featured_Videos as FEATURED_VIDEOS,
  Characters as CHARACTERS,
  Story_Arcs as STORY_ARCS,
  About as ABOUT_CARDS,
  Lore as LORE_ENTRIES,
  Media as MEDIA_GALLERY,
} from "./CharacterData/Data";

function App() {
  const [activePage, setActivePage] = useState("home");
  const [searchInput, setSearchInput] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");
  const [selectedSquad, setSelectedSquad] = useState("All");
  const [modalData, setModalData] = useState(null);
  const [slideIndex, setSlideIndex] = useState(0);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchInput.trim()) return;
    setSubmittedQuery(searchInput.trim().toLowerCase());
    setActivePage("search-results");
  };

  const handleBeginStory = () => {
    setActivePage("story-arcs");
    setModalData({
      type: "info",
      title: STORY_ARCS[0].title,
      body: STORY_ARCS[0].summary,
    });
  };

  const squads = ["Wizard Kings", "Black Bulls", "Golden Dawn"];
  const visibleSquads = selectedSquad === "All" ? squads : [selectedSquad];

  const matchingCharacters = CHARACTERS.filter(
      (c) =>
          c.name.toLowerCase().includes(submittedQuery) ||
          c.magic.toLowerCase().includes(submittedQuery) ||
          c.squad.toLowerCase().includes(submittedQuery)
  );
  const matchingArcs = STORY_ARCS.filter(
      (a) =>
          a.title.toLowerCase().includes(submittedQuery) ||
          a.summary.toLowerCase().includes(submittedQuery)
  );
  const matchingLore = LORE_ENTRIES.filter(
      (l) =>
          l.title.toLowerCase().includes(submittedQuery) ||
          l.details.toLowerCase().includes(submittedQuery)
  );

  return (
      <div className="min-h-screen flex flex-col justify-between bg-[#0a0a0a] text-[#e0e0e0]">
        <div>
          <Navbar
              activePage={activePage}
              onNavigate={setActivePage}
              searchQuery={searchInput}
              onSearchChange={setSearchInput}
              onSearchSubmit={handleSearchSubmit}
          />

          <main>
            {activePage === "home" && (
                <div>
                  <Hero
                      title="Surpass Your Limits"
                      subtitle="A student-built digital archive dedicated to the lore, squad rosters, and story arcs of Black Clover."
                      buttonText="Begin the Story"
                      onBeginStory={handleBeginStory}
                  />

                  <section className="max-w-6xl mx-auto py-14 px-6">
                    <h2 className="text-2xl md:text-3xl font-bold text-center text-white mb-10">
                      Latest Additions & Trailers
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {FEATURED_VIDEOS.map((video) => (
                          <a
                              key={video.id}
                              href={video.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="bg-[#111] border border-[#333] hover:border-[#ff3333] p-5 transition duration-300 hover:-translate-y-2 hover:shadow-[0_10px_25px_rgba(255,51,51,0.15)] block group"
                          >
                            <div className="h-48 bg-[#1a1a1a] mb-4 border border-[#222] overflow-hidden">
                              <img
                                  src={video.image}
                                  alt={video.title}
                                  className="w-full h-full object-cover transition duration-300 group-hover:scale-105"
                              />
                            </div>
                            <span className="inline-block bg-[#8b0000] text-white text-xs font-semibold px-2.5 py-1 mb-2">
                        {video.badge}
                      </span>
                            <h3 className="text-xl font-bold text-white mb-1">{video.title}</h3>
                            <p className="text-sm text-[#aaa]">{video.subtitle}</p>
                          </a>
                      ))}
                    </div>
                  </section>
                </div>
            )}

            {activePage === "about" && (
                <section className="max-w-4xl mx-auto py-14 px-6">
                  <div className="text-center mb-12 pb-6 border-b border-[#333]">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">About the Archive</h2>
                    <p className="text-[#aaa]">Click any card below to view detailed notes.</p>
                  </div>

                  <div className="bg-[#111] border border-[#8b0000] text-white p-4 mb-6 text-sm">
                    <strong>Archive Note:</strong> Click on any section card to open its modal details.
                  </div>

                  <div className="space-y-6">
                    {ABOUT_CARDS.map((card) => (
                        <div
                            key={card.id}
                            onClick={() =>
                                setModalData({ type: "info", title: card.title, body: card.details })
                            }
                            className="bg-[#111] border-l-4 border-[#8b0000] hover:border-[#ff3333] p-6 transition hover:translate-x-1 cursor-pointer"
                        >
                          <h3 className="text-2xl font-bold text-white mb-2">{card.title}</h3>
                          <p className="text-[#ccc]">{card.preview}</p>
                        </div>
                    ))}
                  </div>
                </section>
            )}

            {activePage === "characters" && (
                <section className="max-w-6xl mx-auto py-14 px-6">
                  <div className="text-center mb-10 pb-6 border-b border-[#333]">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
                      The Magic Knights & Leaders
                    </h2>
                    <p className="text-[#aaa] mb-6">
                      Click on any character card to open their stats and bio modal.
                    </p>

                    <div className="flex flex-wrap justify-center gap-3">
                      {["All", "Wizard Kings", "Black Bulls", "Golden Dawn"].map((squad) => (
                          <button
                              key={squad}
                              onClick={() => setSelectedSquad(squad)}
                              className={`px-4 py-1.5 text-sm border transition cursor-pointer ${
                                  selectedSquad === squad
                                      ? "bg-[#8b0000] border-[#ff3333] text-white"
                                      : "bg-[#111] border-[#333] text-[#aaa] hover:border-[#ff3333]"
                              }`}
                          >
                            {squad}
                          </button>
                      ))}
                    </div>
                  </div>

                  {visibleSquads.map((squadName) => (
                      <div key={squadName} className="mb-14">
                        <h3 className="text-2xl font-bold text-[#8b0000] uppercase tracking-wider mb-6">
                          {squadName}
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
                          {CHARACTERS.filter((c) => c.squad === squadName).map((char) => (
                              <CharacterCard
                                  key={char.id}
                                  character={char}
                                  onSelectCharacter={(selected) =>
                                      setModalData({ type: "character", data: selected })
                                  }
                              />
                          ))}
                        </div>
                      </div>
                  ))}
                </section>
            )}

            {activePage === "story-arcs" && (
                <section className="max-w-4xl mx-auto py-14 px-6">
                  <div className="text-center mb-12 pb-6 border-b border-[#333]">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">Story Arcs</h2>
                    <p className="text-[#aaa]">Click an arc below to expand its key events.</p>
                  </div>

                  <div className="space-y-5 border-l-2 border-dashed border-[#444] pl-6 ml-2">
                    {STORY_ARCS.map((arc, index) => (
                        <ArcAccordionItem
                            key={arc.id}
                            title={arc.title}
                            summary={arc.summary}
                            defaultOpen={index === 0}
                        />
                    ))}
                  </div>
                </section>
            )}

            {activePage === "world-lore" && (
                <section className="max-w-4xl mx-auto py-14 px-6">
                  <div className="text-center mb-12 pb-6 border-b border-[#333]">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
                      World & Lore Wiki
                    </h2>
                    <p className="text-[#aaa]">Click below to explore magic rules and kingdom lore.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {LORE_ENTRIES.map((lore) => (
                        <div
                            key={lore.id}
                            onClick={() =>
                                setModalData({ type: "info", title: lore.title, body: lore.details })
                            }
                            className="bg-[#111] hover:bg-[#151515] border-t-4 border-[#8b0000] hover:border-[#ff3333] p-8 text-center transition cursor-pointer"
                        >
                    <span className="inline-block bg-[#8b0000] text-white text-xs px-2.5 py-1 mb-4">
                      {lore.badge}
                    </span>
                          <h3 className="text-2xl font-bold text-white mb-3">{lore.title}</h3>
                          <p className="text-[#ccc]">{lore.preview}</p>
                        </div>
                    ))}
                  </div>
                </section>
            )}

            {activePage === "media-archive" && (
                <section className="max-w-6xl mx-auto py-14 px-6">
                  <div className="text-center mb-12 pb-6 border-b border-[#333]">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">Media Archive</h2>
                    <p className="text-[#aaa]">Gallery collection of Black Clover visuals and art.</p>
                  </div>

                  <div className="relative mb-12 border border-[#8b0000] bg-[#111]">
                    <img
                        src={MEDIA_GALLERY[slideIndex].src}
                        alt={MEDIA_GALLERY[slideIndex].alt}
                        className="w-full h-72 md:h-[450px] object-cover"
                    />
                    <button
                        onClick={() => setSlideIndex((prev) => (prev === 0 ? 3 : prev - 1))}
                        className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/70 hover:bg-[#8b0000] text-white px-3 py-2 cursor-pointer"
                    >
                      &#10094;
                    </button>
                    <button
                        onClick={() => setSlideIndex((prev) => (prev === 3 ? 0 : prev + 1))}
                        className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/70 hover:bg-[#8b0000] text-white px-3 py-2 cursor-pointer"
                    >
                      &#10095;
                    </button>
                  </div>

                  <h3 className="text-2xl font-bold text-[#8b0000] border-b border-[#333] pb-2 mb-6">
                    Gallery
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                    {MEDIA_GALLERY.map((item) => (
                        <div
                            key={item.id}
                            className="h-52 bg-[#1a1a1a] border border-[#333] hover:border-[#ff3333] overflow-hidden transition group"
                        >
                          <img
                              src={item.src}
                              alt={item.alt}
                              className="w-full h-full object-cover transition duration-300 group-hover:scale-105"
                          />
                        </div>
                    ))}
                  </div>
                </section>
            )}

            {activePage === "search-results" && (
                <section className="max-w-5xl mx-auto py-14 px-6">
                  <div className="text-center mb-10 pb-6 border-b border-[#333]">
                    <h2 className="text-3xl font-bold text-white mb-2">Search Results</h2>
                    <p className="text-[#aaa]">Showing matches for "{submittedQuery}"</p>
                  </div>

                  {matchingCharacters.length === 0 &&
                  matchingArcs.length === 0 &&
                  matchingLore.length === 0 ? (
                      <p className="text-center text-[#aaa]">
                        No archive records match your search query.
                      </p>
                  ) : (
                      <div className="space-y-10">
                        {matchingCharacters.length > 0 && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                              {matchingCharacters.map((char) => (
                                  <CharacterCard
                                      key={char.id}
                                      character={char}
                                      onSelectCharacter={(selected) =>
                                          setModalData({ type: "character", data: selected })
                                      }
                                  />
                              ))}
                            </div>
                        )}

                        {matchingArcs.map((arc) => (
                            <ArcAccordionItem
                                key={arc.id}
                                title={arc.title}
                                summary={arc.summary}
                                defaultOpen={true}
                            />
                        ))}

                        {matchingLore.map((lore) => (
                            <div
                                key={lore.id}
                                onClick={() =>
                                    setModalData({ type: "info", title: lore.title, body: lore.details })
                                }
                                className="bg-[#111] border-t-4 border-[#8b0000] p-6 cursor-pointer"
                            >
                              <h3 className="text-xl font-bold text-white mb-2">{lore.title}</h3>
                              <p className="text-[#ccc]">{lore.preview}</p>
                            </div>
                        ))}
                      </div>
                  )}
                </section>
            )}
          </main>
        </div>

        <InfoModal modalData={modalData} onClose={() => setModalData(null)} />

        <footer className="text-center py-8 bg-[#050505] text-xs text-[#888] border-t border-[#222] mt-14">
          <p>&copy; 2026 Black Clover Digital Archive. All rights reserved.</p>
        </footer>
      </div>
  );
}

export default App;