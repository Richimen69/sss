import React from 'react'
import CardServices from '../CardServices'
import { Cctv, Cog, EthernetPort, Code, LayoutTemplate, HousePlug  } from 'lucide-react'

const servicesData = [
    {
        id: 1,
        title: 'Instalación de CCTV',
        description: 'Sistemas de videovigilancia profesionales con monitoreo remoto y respaldo en la nube.',
        imageUrl: 'https://images.unsplash.com/photo-1681894051911-14669ec20089?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzV8fGNjdHZ8ZW58MHx8MHx8fDA%3D', // Imagen de ejemplo
        tags: ['Atención Local'],
        icon: <Cctv />
    },
    {
        id: 2,
        title: 'Soporte en sitio',
        description: 'Mantenimiento preventivo y correctivo para equipos de cómputo, impresoras y dispositivos de oficina.',
        imageUrl: 'https://images.unsplash.com/photo-1604754742629-3e5728249d73?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cmVwYXJhJTIwY29tcHV0YWRvcmF8ZW58MHx8MHx8fDA%3D', // Imagen de ejemplo
        tags: ['Hardware', 'Diagnóstico Express'],
        icon: <Cog />
    },
    {
        id: 3,
        title: 'Desarrollo de software',
        description: 'Aplicaciones web y sistemas a la medida que automatizan procesos clave de tu empresa.',
        imageUrl: 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHNpdGlvJTIwd2VifGVufDB8fDB8fHww', // Imagen de ejemplo
        tags: ['Sitios Web', 'Aplicaciones móviles'],
        icon: <Code />
    },

    {
        id: 4,
        title: 'Gestión de Redes Sociales',
        description: 'Estrategia digital, contenido y administración de campañas para hacer crecer tu marca.',
        imageUrl: 'https://images.unsplash.com/photo-1683721003111-070bcc053d8b?q=80&w=1700&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', // Imagen de ejemplo
        tags: ['Marketing Digital', 'Publicidad'],
        icon: <LayoutTemplate  />
    },
    {
        id: 5,
        title: 'Servicios de Electricidad',
        description: 'Instalación y mantenimiento de sistemas eléctricos residenciales.',
        imageUrl: 'https://images.unsplash.com/photo-1610056494052-6a4f83a8368c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTExfHxlbGVjdHJpY2l0eXxlbnwwfHwwfHx8MA%3D%3D', // Imagen de ejemplo
        tags: ['Atención Local'],
        icon: <HousePlug  />
    },
    {
        id: 6,
        title: 'Infraestructura de Red',
        description: 'Diseño, instalación y mantenimiento de redes empresariales cableadas e inalámbricas.',
        imageUrl: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=600&auto=format&fit=crop', // Imagen de ejemplo
        tags: ['Cableado Estructurado', 'Wi-Fi 6'],
        icon: <EthernetPort />
    }
];
function Servicios() {
    return (
        <section id="servicios" className="py-12 bg-gray-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-10 text-center sm:text-left">
                    <span className="text-brand-blue font-semibold tracking-wider uppercase text-sm">Lo que hacemos</span>
                    <h2 className="text-4xl font-extrabold text-gray-900 mt-2">Nuestros servicios</h2>
                    <p className="mt-4 text-lg text-gray-500 max-w-2xl">
                        Cubrimos las necesidades tecnológicas de tu negocio bajo un mismo techo, con técnicos especializados y atención local en Acapulco.
                    </p>
                </div>

                {/* Grid para las tarjetas */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 justify-items-center cursor-pointer">
                    {servicesData.map((service) => (
                        <CardServices
                            key={service.id}
                            title={service.title}
                            description={service.description}
                            imageUrl={service.imageUrl}
                            tags={service.tags}
                            icon={service.icon}
                            rating={service.rating}
                        />
                    ))}
                </div>

            </div>
        </section>
    )
}

export default Servicios