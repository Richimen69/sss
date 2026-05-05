import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import WhatsappFloat from "./components/WhatsappFloat";
import Servicios from "./components/sections/Servicios";
import Nosotros from "./components/sections/Nosotros";
import Contacto from "./components/sections/Contacto";
import { Toaster } from "sileo";

function App() {
  return (
    <div className="min-h-screen">
      <Toaster position="top-center" />
      <Navbar />
      <main className="flex-1" style={{ fontFamily: 'Sentient-Regular' }}>
        <Hero />
        <Servicios />
        <Nosotros />
        <Contacto />
      </main>
      <Footer />
      <WhatsappFloat />
    </div>
  )
}

export default App
