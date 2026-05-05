import React from 'react'


function CardServices({
    title,
    description,
    imageUrl,
    tags = [],
    onQuoteClick,
    icon,
}) {
    return (
        <a href="#contacto" className="w-[340px] rounded-3xl overflow-hidden shadow-2xl font-sans bg-[#1a2233] flex flex-col h-full transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl cursor-pointer" style={{ fontFamily: 'Sentient-Regular' }}>
            {/* Sección de la imagen */}
            <div className="relative h-52 shrink-0">
                <img
                    src={imageUrl}
                    alt={`Imagen ilustrativa de ${title}`}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#1a2233] to-transparent opacity-90" />
                <button
                    className="absolute top-4 right-4 bg-white/20 p-2 rounded-full backdrop-blur-sm transition hover:bg-white/30 text-white z-10"

                >
                    {icon}
                </button>
            </div>

            {/* Sección de contenido oscuro */}
            <div className="p-6 text-white flex flex-col grow -mt-4 relative z-10">
                <h3 className="text-2xl font-bold text-white mb-3 leading-tight">{title}</h3>

                {/* flex-grow empuja las etiquetas y el botón hacia abajo si el texto es corto */}
                <p className="text-sm text-gray-300 leading-relaxed mb-6 grow">
                    {description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                    {tags.map((tag, index) => (
                        <span key={index} className="bg-white/10 border border-white/5 text-xs text-white px-3 py-1.5 rounded-full font-medium">
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
        </a>
    )
}

export default CardServices