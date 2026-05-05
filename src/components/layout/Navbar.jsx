import React from 'react'
import logo from "/Logosss.png";
const navLinks = [
    { href: "#servicios", label: "Servicios" },
    { href: "#contacto", label: "Contacto" },
]
const Navbar = () => {
    return (
        <header className="sticky top-0 z-40 w-full bg-brand-navy text-white">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                <a href="#" className="flex items-center gap-2">
                    <img src={logo} alt="Logo" className='h-15 p-1' />
                    <span className="font-display text-base font-semibold tracking-tight sm:text-lg" style={{ fontFamily: 'Sentient-Bold' }}>
                        Soluciones Sexto Sentido
                    </span>
                </a>
                <nav className="hidden items-center gap-8 md:flex" style={{ fontFamily: 'Sentient-Regular' }}>
                    {navLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="text-sm text-white/80 transition-colors hover:text-white"
                        >
                            {link.label}
                        </a>
                    ))}
                    <a
                        href="#contacto"
                        className="rounded-full bg-brand-teal px-5 py-2 text-sm font-semibold text-brand-navy transition-opacity hover:opacity-90"
                    >
                        Agendar visita
                    </a>
                </nav>
            </div>
        </header>
    )
}

export default Navbar