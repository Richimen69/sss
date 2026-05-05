import React from 'react'
import logo from "/Logosss.svg";


const Footer = () => {
    return (
        <footer className="bg-brand-navy text-white" style={{ fontFamily: 'Sentient-Regular' }}>
            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex items-start gap-4">
                        <img src={logo} alt="Logo" className='h-15' />
                        <div>
                            <p className="font-display text-base font-semibold">Soluciones Sexto Sentido</p>
                            <p className="mt-1 text-sm italic text-white/65">
                                &ldquo;Soluciones que se anticipan a tus necesidades&rdquo;
                            </p>
                        </div>
                    </div>

                    <nav className="flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-white/65">
                        <a href="#contacto" className="transition-colors hover:text-white">
                            Contacto
                        </a>
                    </nav>
                </div>

                <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
                    <p>© 2026 Soluciones Sexto Sentido. Todos los derechos reservados.</p>
                    <p>Acapulco, Guerrero · México</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer