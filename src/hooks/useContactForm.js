import { useState } from 'react'
import { sendContactEmail } from '../services/email'

const empty = { nombre: '', email: '', telefono: '', servicio: '', mensaje: '' }

export const useContactForm = () => {
  const [form,   setForm]   = useState(empty)
  const [status, setStatus] = useState('idle')

  const handleChange = (e) =>
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    try {
      await sendContactEmail(form)
      setStatus('success')
      setForm(empty)
      return true;
    } catch (err) {
      console.error(err)
      setStatus('error')
      return false;
    }
  }

  return { form, status, handleChange, handleSubmit }
}