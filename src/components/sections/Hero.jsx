import React from 'react'
import { ArrowRight, MessageCircle, MapPin, Clock, Wrench, ShieldCheck } from "lucide-react"

const responseData = [
    { label: "Lun", value: 75 },
    { label: "Mar", value: 60 },
    { label: "Mié", value: 85 },
    { label: "Jue", value: 70 },
    { label: "Vie", value: 92 },
    { label: "Sáb", value: 55 },
]
const Hero = () => {
    return (
        <section className="relative overflow-hidden bg-brand-navy text-white">
            <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-28">
                {/* Left column */}
                <div className="flex flex-col justify-center">
                    <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/85">
                        <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-teal opacity-60" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-teal" />
                        </span>
                        Acapulco, Guerrero · México
                    </div>

                    <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.1] tracking-tight text-balance sm:text-5xl lg:text-6xl">
                        Soluciones que se <span className="text-brand-teal">anticipan</span> a tus necesidades
                    </h1>

                    <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
                        Servicios integrales de tecnología para empresas: soporte en sitio, redes, CCTV, electricidad, desarrollo
                        de software y gestión de redes sociales. Un solo aliado, todas las soluciones.
                    </p>

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                        <a
                            href="#servicios"
                            className="inline-flex items-center justify-center gap-2 rounded-md bg-brand-teal px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                        >
                            Ver servicios
                            <ArrowRight className="h-4 w-4" />
                        </a>
                        <a
                            href="https://wa.me/527441594858"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 rounded-md bg-brand-blue px-6 py-3 text-sm font-semibold text-brand-navy-deep transition-opacity hover:opacity-90"
                        >
                            <svg fill="none" viewBox="0 0 360 362" className="w-5 h-5">
                                <path
                                    fill="#25D366"
                                    fillRule="evenodd"
                                    d="M307.546 52.566C273.709 18.684 228.706.017 180.756 0 81.951 0 1.538 80.404 1.504 179.235c-.017 31.594 8.242 62.432 23.928 89.609L0 361.736l95.024-24.925c26.179 14.285 55.659 21.805 85.655 21.814h.077c98.788 0 179.21-80.413 179.244-179.244.017-47.898-18.608-92.926-52.454-126.807v-.008Zm-126.79 275.788h-.06c-26.73-.008-52.952-7.194-75.831-20.765l-5.44-3.231-56.391 14.791 15.05-54.981-3.542-5.638c-14.912-23.721-22.793-51.139-22.776-79.286.035-82.14 66.867-148.973 149.051-148.973 39.793.017 77.198 15.53 105.328 43.695 28.131 28.157 43.61 65.596 43.593 105.398-.035 82.149-66.867 148.982-148.982 148.982v.008Zm81.719-111.577c-4.478-2.243-26.497-13.073-30.606-14.568-4.108-1.496-7.09-2.243-10.073 2.243-2.982 4.487-11.568 14.577-14.181 17.559-2.613 2.991-5.226 3.361-9.704 1.117-4.477-2.243-18.908-6.97-36.02-22.226-13.313-11.878-22.304-26.54-24.916-31.027-2.613-4.486-.275-6.91 1.959-9.136 2.011-2.011 4.478-5.234 6.721-7.847 2.244-2.613 2.983-4.486 4.478-7.469 1.496-2.991.748-5.603-.369-7.847-1.118-2.243-10.073-24.289-13.812-33.253-3.636-8.732-7.331-7.546-10.073-7.692-2.613-.13-5.595-.155-8.586-.155-2.991 0-7.839 1.118-11.947 5.604-4.108 4.486-15.677 15.324-15.677 37.361s16.047 43.344 18.29 46.335c2.243 2.991 31.585 48.225 76.51 67.632 10.684 4.615 19.029 7.374 25.535 9.437 10.727 3.412 20.49 2.931 28.208 1.779 8.604-1.289 26.498-10.838 30.228-21.298 3.73-10.46 3.73-19.433 2.613-21.298-1.117-1.865-4.108-2.991-8.586-5.234l.008-.017Z"
                                    clipRule="evenodd"
                                />
                            </svg>
                            <span>WhatsApp</span>
                        </a>
                    </div>

                    <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-white/65">
                        <div className="flex items-center gap-2">
                            <ShieldCheck className="h-4 w-4 text-teal" />
                            Garantía en cada servicio
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
function StatCard({ label, value }) {
    return (
        <div className="rounded-lg border border-white/10 bg-brand-navy/40 p-4">
            <p className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">{value}</p>
            <p className="mt-1 text-xs text-white/65">{label}</p>
        </div>
    )
}

export default Hero