import { useState } from "react";

function ArcAccordionItem({ title, summary, defaultOpen = false }) {
    const [isOpen, setIsOpen] = useState(defaultOpen);

    return (
        <div className="bg-[#151515] border border-[#333] hover:border-[#ff3333] transition relative">
            <button
                onClick={() => setIsOpen(!isOpen)}
                style={{ fontFamily: "var(--font-heading)" }}
                className="w-full text-left p-6 flex justify-between items-center text-lg md:text-xl font-bold text-white cursor-pointer"
            >
                <span className={isOpen ? "text-[#ff3333]" : "text-white"}>{title}</span>
                <span className="text-[#ff3333] text-2xl">{isOpen ? "−" : "+"}</span>
            </button>

            {isOpen && (
                <div className="px-6 pb-6 pt-2 border-t border-[#333] text-[#ccc] leading-relaxed">
                    {summary}
                </div>
            )}
        </div>
    );
}

export default ArcAccordionItem;