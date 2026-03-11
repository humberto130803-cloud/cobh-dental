import { FiInstagram, FiMapPin, FiPhone } from 'react-icons/fi'
import { siteConfig } from '../siteConfig'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[#1a2b1f] py-14 border-t border-[#4A7C59]/20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="font-heading text-white text-2xl mb-1">Centro Odontológico</div>
            <div className="font-accent text-[#7AAF8A] text-xl mb-4">Bal Harbour</div>
            <p className="text-white/50 text-sm leading-relaxed mb-4">
              Ortodoncia, alineadores y odontología general para toda tu familia en Vía Italia, Ciudad de Panamá.
            </p>
            <div className="flex items-center gap-3">
              <a
                href={siteConfig.business.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-[#4A7C59]/20 hover:bg-[#4A7C59] rounded-xl flex items-center justify-center text-[#7AAF8A] hover:text-white transition-all duration-300"
              >
                <FiInstagram size={16} />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-widest">Navegación</h4>
            <ul className="space-y-2">
              {[
                ['Inicio', '#inicio'],
                ['Servicios', '#servicios'],
                ['Sobre Nosotros', '#nosotros'],
                ['Bruxismo', '#bruxismo'],
                ['Reseñas', '#resenas'],
                ['Contacto', '#contacto'],
              ].map(([label, href]) => (
                <li key={href}>
                  <a href={href} className="text-white/50 hover:text-[#7AAF8A] transition-colors text-sm">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-widest">Contacto</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <FiMapPin className="text-[#7AAF8A] shrink-0 mt-0.5" size={15} />
                <span className="text-white/50 text-sm leading-relaxed">{siteConfig.business.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <FiPhone className="text-[#7AAF8A] shrink-0" size={15} />
                <a href={`tel:${siteConfig.business.phone}`} className="text-white/50 hover:text-white transition-colors text-sm">
                  {siteConfig.business.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <FiInstagram className="text-[#7AAF8A] shrink-0" size={15} />
                <a href={siteConfig.business.instagram} target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-white transition-colors text-sm">
                  {siteConfig.business.instagramHandle}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-white/30 text-xs">
            © {currentYear} Centro Odontológico Bal Harbour. Todos los derechos reservados.
          </p>
          <p className="text-white/30 text-xs">
            Desarrollado por{' '}
            <a
              href="https://axiomsais.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#7AAF8A]/60 hover:text-[#7AAF8A] transition-colors"
            >
              Axiom Software &amp; AI Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
