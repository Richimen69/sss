import { MessageCircle, MapPin, Mail, Clock } from "lucide-react"
import { useContactForm } from "../../hooks/useContactForm"
import { sileo } from "sileo";


export default function Contacto() {
    const { form, status, handleChange, handleSubmit } = useContactForm()
    const onSubmit = async (e) => {
        const success = await handleSubmit(e);
        if (success) {
            sileo.success({
                title: "¡Mensaje enviado!",
                description: "Te contactaremos en breve."
            });
        } else {
            sileo.error({
                title: "Error al enviar",
                description: "Inténtalo de nuevo más tarde."
            });
        }
    };
    return (
        <section id="contacto" className="bg-gray-50 py-16 sm:py-20 lg:py-28">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Encabezado: Centrado en móvil, izquierda en LG */}
                <div className="max-w-2xl text-center lg:text-left mx-auto lg:mx-0">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-blue">
                        Contacto
                    </p>
                    <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-body-text text-balance sm:text-4xl lg:text-5xl">
                        Hablemos sobre tu proyecto
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-secondary-text">
                        Cuéntanos qué necesitas y un especialista te contactará para preparar una propuesta a la medida.
                    </p>
                </div>

                <div className="mt-12 grid gap-8 lg:grid-cols-5">
                    {/* Formulario: Ocupa 3 columnas en desktop, full en móvil */}
                    <div className="lg:col-span-3 order-1 lg:order-1">
                        <form className="rounded-[15px] border border-gray-100 bg-white p-5 sm:p-8 shadow-sm" onSubmit={onSubmit}>
                            <div className="grid gap-5 sm:grid-cols-2">
                                <Field label="Nombre" htmlFor="nombre">
                                    <input
                                        id="nombre"
                                        name="nombre"
                                        type="text"
                                        value={form.nombre}
                                        onChange={handleChange}
                                        required
                                        placeholder="Tu nombre"
                                        className="w-full rounded-md border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-body-text placeholder:text-secondary-text/70 focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20 transition-all"
                                    />
                                </Field>
                                <Field label="Email" htmlFor="email">
                                    <input
                                        id="email"
                                        name="email"
                                        type="email"
                                        value={form.email}
                                        onChange={handleChange}
                                        placeholder="tu@empresa.com"
                                        className="w-full rounded-md border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-body-text placeholder:text-secondary-text/70 focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20 transition-all"
                                    />
                                </Field>
                            </div>

                            <div className="mt-5 grid gap-5 sm:grid-cols-2">
                                <Field label="Teléfono" htmlFor="telefono">
                                    <input
                                        id="telefono"
                                        name="telefono"
                                        type="tel"
                                        inputMode="numeric"
                                        value={form.telefono}
                                        onChange={handleChange}
                                        required
                                        onKeyPress={(e) => {
                                            if (!/[0-9]/.test(e.key)) {
                                                e.preventDefault();
                                            }
                                        }}
                                        placeholder="Tu número de teléfono"
                                        className="w-full rounded-md border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-body-text placeholder:text-secondary-text/70 focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20 transition-all"
                                    />
                                </Field>
                                <Field label="Servicio de interés" htmlFor="servicio">
                                    <select
                                        id="servicio"
                                        name="servicio"
                                        value={form.servicio}
                                        onChange={handleChange}
                                        className="w-full rounded-md border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-body-text focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20 transition-all"
                                        required
                                    >
                                        <option value="" disabled>Selecciona un servicio</option>
                                        <option>Soporte en sitio</option>
                                        <option>Servicios de Electricidad</option>
                                        <option>Instalación de CCTV</option>
                                        <option>Infraestructura de Red</option>
                                        <option>Desarrollo de software</option>
                                        <option>Gestión de Redes Sociales</option>
                                    </select>
                                </Field>
                            </div>

                            <div className="mt-5">
                                <Field label="Mensaje" htmlFor="mensaje">
                                    <textarea
                                        id="mensaje"
                                        name="mensaje"
                                        rows={4}
                                        value={form.mensaje}
                                        onChange={handleChange}
                                        required
                                        placeholder="Cuéntanos sobre tu proyecto o necesidad…"
                                        className="w-full resize-none rounded-md border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-body-text placeholder:text-secondary-text/70 focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20 transition-all"
                                    />
                                </Field>
                            </div>

                            <div className="w-full flex flex-col items-center">
                                <button
                                    type="submit"
                                    disabled={status === 'loading'}
                                    className="mt-6 cursor-pointer w-full rounded-md bg-brand-blue px-6 py-4 text-sm font-bold text-white shadow-md transition-all hover:bg-brand-blue/90 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed sm:w-auto sm:min-w-[200px]"
                                >
                                    {status === 'loading' ? 'Enviando...' : 'Enviar mensaje'}
                                </button>
                                <p className="mt-4 text-[11px] text-secondary-text text-center italic">
                                    Te responderemos en menos de 24 horas hábiles.
                                </p>
                            </div>
                        </form>
                    </div>

                    {/* Info cards: Ocupa 2 columnas en desktop, full en móvil */}
                    <div className="space-y-4 lg:col-span-2 order-2 lg:order-2">
                        <a
                            href="https://wa.me/527441594858"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group block rounded-[15px] border border-gray-100 bg-white p-6 shadow-sm transition-all hover:bg-brand-blue hover:border-brand-blue"
                        >
                            <div className="flex items-center lg:items-start gap-4">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-50 group-hover:bg-white/20 transition-colors">
                                    <svg fill="none" viewBox="0 0 360 362" className="w-6 h-6">
                                        <path
                                            fill="#25D366"
                                            fillRule="evenodd"
                                            d="M307.546 52.566C273.709 18.684 228.706.017 180.756 0 81.951 0 1.538 80.404 1.504 179.235c-.017 31.594 8.242 62.432 23.928 89.609L0 361.736l95.024-24.925c26.179 14.285 55.659 21.805 85.655 21.814h.077c98.788 0 179.21-80.413 179.244-179.244.017-47.898-18.608-92.926-52.454-126.807v-.008Zm-126.79 275.788h-.06c-26.73-.008-52.952-7.194-75.831-20.765l-5.44-3.231-56.391 14.791 15.05-54.981-3.542-5.638c-14.912-23.721-22.793-51.139-22.776-79.286.035-82.14 66.867-148.973 149.051-148.973 39.793.017 77.198 15.53 105.328 43.695 28.131 28.157 43.61 65.596 43.593 105.398-.035 82.149-66.867 148.982-148.982 148.982v.008Zm81.719-111.577c-4.478-2.243-26.497-13.073-30.606-14.568-4.108-1.496-7.09-2.243-10.073 2.243-2.982 4.487-11.568 14.577-14.181 17.559-2.613 2.991-5.226 3.361-9.704 1.117-4.477-2.243-18.908-6.97-36.02-22.226-13.313-11.878-22.304-26.54-24.916-31.027-2.613-4.486-.275-6.91 1.959-9.136 2.011-2.011 4.478-5.234 6.721-7.847 2.244-2.613 2.983-4.486 4.478-7.469 1.496-2.991.748-5.603-.369-7.847-1.118-2.243-10.073-24.289-13.812-33.253-3.636-8.732-7.331-7.546-10.073-7.692-2.613-.13-5.595-.155-8.586-.155-2.991 0-7.839 1.118-11.947 5.604-4.108 4.486-15.677 15.324-15.677 37.361s16.047 43.344 18.29 46.335c2.243 2.991 31.585 48.225 76.51 67.632 10.684 4.615 19.029 7.374 25.535 9.437 10.727 3.412 20.49 2.931 28.208 1.779 8.604-1.289 26.498-10.838 30.228-21.298 3.73-10.46 3.73-19.433 2.613-21.298-1.117-1.865-4.108-2.991-8.586-5.234l.008-.017Z"
                                            className="group-hover:fill-white transition-colors"
                                        />
                                    </svg>
                                </div>
                                <div className="min-w-0">
                                    <p className="text-xs font-bold uppercase tracking-wider text-secondary-text group-hover:text-white/80 transition-colors">WhatsApp directo</p>
                                    <p className="mt-1 font-display text-lg sm:text-xl font-semibold tracking-tight group-hover:text-white transition-colors">744 159 4858</p>
                                    <p className="mt-1 text-sm opacity-80 group-hover:text-white/90 transition-colors">Respuesta inmediata</p>
                                </div>
                            </div>
                        </a>

                        {/* Las InfoCards heredan el estilo responsivo si tienen flex-col o flex-row */}
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                            <InfoCard
                                icon={<MapPin className="h-5 w-5" />}
                                label="Ubicación"
                                value="Acapulco, Guerrero"
                                detail="Cobertura en zona conurbada"
                            />
                            <InfoCard
                                icon={<Mail className="h-5 w-5" />}
                                label="Correo"
                                value="contacto@soluciones..."
                                detail="Atención comercial"
                            />
                            <InfoCard
                                icon={<Clock className="h-5 w-5" />}
                                label="Horario"
                                value="Lun – Dom · 9:00 – 18:00"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

function Field({ label, htmlFor, children }) {
    return (
        <div>
            <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-body-text">
                {label}
            </label>
            {children}
        </div>
    )
}

function InfoCard({ icon, label, value, detail }) {
    return (
        <div className="rounded-[10px] border border-gray-100 bg-white p-6">
            <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue">
                    {icon}
                </div>
                <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-secondary-text">{label}</p>
                    <p className="mt-1 truncate font-display text-base font-semibold text-body-text">{value}</p>
                    <p className="mt-1 text-sm text-secondary-text">{detail}</p>
                </div>
            </div>
        </div>
    )
}