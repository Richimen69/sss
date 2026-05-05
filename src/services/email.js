import emailjs from '@emailjs/browser'

const SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

export const sendContactEmail = (formData) => {
  return emailjs.send(
    SERVICE_ID,
    TEMPLATE_ID,
    {
      nombre:   formData.nombre,
      email:    formData.email,
      telefono: formData.telefono,
      servicio: formData.servicio,
      mensaje:  formData.mensaje,
    },
    PUBLIC_KEY
  )
}