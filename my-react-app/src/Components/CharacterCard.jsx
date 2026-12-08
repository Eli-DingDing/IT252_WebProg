function CharacterCard({ character, onSelectCharacter }) {
    const { name, role, magic, image } = character;

    return (
        <div
            onClick={() => onSelectCharacter(character)}
            className="bg-[#111] border border-[#222] hover:border-[#ff3333] rounded overflow-hidden transition duration-300 hover:-translate-y-2 hover:shadow-[0_10px_25px_rgba(255,51,51,0.15)] cursor-pointer group"
        >
            <div className="h-72 bg-[#1a1a1a] overflow-hidden">
                <img
                    src={image}
                    alt={name}
                    className="w-full h-full object-cover object-top transition duration-300 group-hover:scale-105"
                />
            </div>
            <div className="p-5 text-center">
                <h4 className="text-lg font-bold text-white">{name}</h4>
                <p className="text-xs text-[#888] uppercase mt-1">
                    {magic} • <strong className="text-white">{role}</strong>
                </p>
            </div>
        </div>
    );
}

export default CharacterCard;