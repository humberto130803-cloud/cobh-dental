import { motion } from 'framer-motion'
import { FiArrowDown } from 'react-icons/fi'
import { siteConfig } from '../siteConfig'

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background Image Collage */}
      <div className="absolute inset-0 z-0">
        {/* Main BG photo */}
        <img
          src="/post_3.jpg"
          alt="Centro Odontológico Bal Harbour"
          className="w-full h-full object-cover"
        />
        {/* Dark green overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#2B3A2E]/92 via-[#2B3A2E]/80 to-[#1a2b1f]/90" />
        {/* Soft organic texture overlay */}
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'radial-gradient(circle at 20% 80%, #7AAF8A 0%, transparent 50%), radial-gradient(circle at 80% 20%, #C97B5A 0%, transparent 50%)',
          }}
        />
      </div>

      {/* Decorative leaf elements */}
      <div className="absolute top-24 right-10 md:right-20 w-48 md:w-64 opacity-10 pointer-events-none z-0">
        <svg viewBox="0 0 200 300" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M100 10 C150 50, 180 120, 160 200 C140 280, 80 290, 60 240 C40 190, 50 100, 100 10Z" fill="#7AAF8A" />
          <path d="M100 10 L100 240" stroke="#4A7C59" strokeWidth="2" />
          <path d="M100 80 C120 70, 140 80, 155 100" stroke="#4A7C59" strokeWidth="1.5" />
          <path d="M100 130 C80 120, 60 130, 65 150" stroke="#4A7C59" strokeWidth="1.5" />
        </svg>
      </div>
      <div className="absolute bottom-20 left-5 md:left-10 w-32 opacity-10 pointer-events-none z-0 rotate-45">
        <svg viewBox="0 0 200 300" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M100 10 C150 50, 180 120, 160 200 C140 280, 80 290, 60 240 C40 190, 50 100, 100 10Z" fill="#C97B5A" />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 bg-[#4A7C59]/30 border border-[#7AAF8A]/40 text-[#A8CEB0] text-xs font-semibold tracking-widest uppercase px-4 py-2 rounded-full mb-6 backdrop-blur-sm"
        >
          <span className="w-1.5 h-1.5 bg-[#7AAF8A] rounded-full animate-pulse" />
          Vía Italia, Ciudad de Panamá
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="font-heading text-5xl md:text-7xl lg:text-8xl text-white leading-none mb-4"
        >
          Tu sonrisa,
          <br />
          <span className="text-[#7AAF8A] italic">nuestra pasión</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Ortodoncia, alineadores transparentes y odontología general para toda la familia.
          Agenda tu <strong className="text-[#E2A07E]">cita de cortesía gratuita</strong> hoy.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.65 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href={siteConfig.business.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 bg-[#4A7C59] hover:bg-[#5E8C6A] text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:shadow-2xl hover:shadow-[#4A7C59]/40 hover:scale-105 text-base"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Cita de Cortesía Gratis
          </a>
          <a
            href="#servicios"
            className="flex items-center gap-2 text-white/70 hover:text-white border border-white/30 hover:border-white/60 font-medium px-7 py-4 rounded-full transition-all duration-300 text-base"
          >
            Ver Servicios
          </a>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex items-center justify-center gap-8 mt-14 pt-10 border-t border-white/10"
        >
          {[
            { value: '5.0', label: 'Google Rating', suffix: '★' },
            { value: siteConfig.business.happyPatients, label: 'Pacientes Felices', suffix: '' },
            { value: siteConfig.business.yearsExperience, label: 'Años de Experiencia', suffix: '' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="font-heading text-2xl md:text-3xl text-white">
                {stat.value}<span className="text-[#C97B5A] text-lg ml-0.5">{stat.suffix}</span>
              </div>
              <div className="text-white/50 text-xs mt-1 uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <FiArrowDown size={18} />
        </motion.div>
      </motion.div>
    </section>
  )
}
