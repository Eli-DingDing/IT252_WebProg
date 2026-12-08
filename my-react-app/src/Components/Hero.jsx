function Hero({ title, subtitle, buttonText, onBeginStory }) {
    return (
        <section className="text-center py-20 px-5 bg-[#151515] border-b border-[#222]">
            <div className="max-w-3xl mx-auto">
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-5">{title}</h2>
                <p className="text-base md:text-lg text-[#ccc] mb-8 max-w-2xl mx-auto">
                    {subtitle}
                </p>
                <button
                    onClick={onBeginStory}
                    style={{ fontFamily: "var(--font-heading)" }}
                    className="px-8 py-3 bg-transparent border-2 border-[#8b0000] hover:bg-[#ff3333] hover:border-[#ff3333] text-white text-lg transition cursor-pointer hover:shadow-[0_0_15px_rgba(255,51,51,0.6)]"
                >
                    {buttonText}
                </button>
            </div>
        </section>
    );
}

export default Hero;