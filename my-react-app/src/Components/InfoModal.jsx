function InfoModal({ modalData, onClose }) {
    if (!modalData) return null;

    return (
        <div
            onClick={onClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-sm z-50 flex items-center justify-center p-5"
        >
            <div
                onClick={(e) => e.stopPropagation()}
                className="bg-[#111] border-2 border-[#8b0000] shadow-[0_0_25px_rgba(255,51,51,0.4)] max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8 relative rounded"
            >
                <button
                    onClick={onClose}
                    className="absolute top-4 right-6 text-3xl text-[#aaa] hover:text-[#ff3333] cursor-pointer"
                >
                    &times;
                </button>

                {modalData.type === "character" ? (
                    <div>
                        <h3 className="text-2xl md:text-3xl font-bold text-white border-b border-[#8b0000] pb-3 mb-2">
                            {modalData.data.name}
                        </h3>
                        <p className="text-[#ff3333] font-semibold mb-4">{modalData.data.role}</p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#1a1a1a] p-5 border border-[#333] my-4 text-sm">
                            <div>
                                <span className="block text-xs font-bold uppercase text-[#ff3333]">Magic Attribute</span>
                                {modalData.data.magic}
                            </div>
                            <div>
                                <span className="block text-xs font-bold uppercase text-[#ff3333]">Grimoire</span>
                                {modalData.data.grimoire}
                            </div>
                            <div>
                                <span className="block text-xs font-bold uppercase text-[#ff3333]">Squad</span>
                                {modalData.data.squad}
                            </div>
                            <div>
                                <span className="block text-xs font-bold uppercase text-[#ff3333]">Age</span>
                                {modalData.data.age}
                            </div>
                            <div>
                                <span className="block text-xs font-bold uppercase text-[#ff3333]">Birthday</span>
                                {modalData.data.birthday}
                            </div>
                        </div>

                        <p className="text-[#ccc] leading-relaxed mt-4">
                            <strong className="text-white block mb-1">Biography:</strong>
                            {modalData.data.bio}
                        </p>
                    </div>
                ) : (
                    <div>
                        <h3 className="text-2xl md:text-3xl font-bold text-white border-b border-[#8b0000] pb-3 mb-4">
                            {modalData.title}
                        </h3>
                        <p className="text-[#ccc] leading-relaxed">{modalData.body}</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default InfoModal;