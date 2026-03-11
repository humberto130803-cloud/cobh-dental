import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

export default function Promo() {
  return (
    <section className="py-20 bg-[#2B3A2E] overflow-hidden isolate relative" style={{ WebkitTransform: 'translateZ(0)' }}>
      {/* Decorative dots */}
      <div className="absolute top-0 right-0 w-64 h-64 opacity-5 pointer-events-none">
        <svg viewBox="0 0 200 200" fill="none">
          {Array.from({ length: 6 }).map((_, row) =>
            Array.from({ length: 6 }).map((_, col) => (
              <circle key={`${row}-${col}`} cx={15 + col * 34} cy={15 + row * 34} r="3" fill="#7AAF8A" />
            ))
          )}
        </svg>
      </div>
      <div className="absolute bottom-0 left-0 w-64 h-64 opacity-5 pointer-events-none rotate-180">
        <svg viewBox="0 0 200 200" fill="none">
          {Array.from({ length: 6 }).map((_, row) =>
            Array.from({ length: 6 }).map((_, col) => (
              <circle key={`${row}-${col}`} cx={15 + col * 34} cy={15 + row * 34} r="3" fill="#C97B5A" />
            ))
          )}
        </svg>
      </div>

      <div className="max-w-5xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative shrink-0"
          >
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-[50%_40%_60%_40%] overflow-hidden border-4 border-[#7AAF8A]/30">
              <img src="/post_5.jpg" alt="Cita de cortesía" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -top-4 -right-4 bg-[#C97B5A] text-white rounded-full w-20 h-20 flex flex-col items-center justify-center text-center shadow-xl">
              <span className="font-heading text-lg leading-none">100%</span>
              <span className="text-xs leading-tight mt-0.5">Gratis</span>
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="font-accent text-[#E2A07E] text-2xl mb-2">Promoción especial</div>
            <h2 className="font-heading text-4xl md:text-5xl text-white mb-5 leading-tight">
              Cita de Cortesía<br />
              <span className="text-[#7AAF8A]">Completamente Gratis</span>
            </h2>
            <p className="text-white/70 text-base leading-relaxed mb-4">
              Agenda una evaluación inicial sin costo donde el <strong className="text-white">Dr. Moises Sasson</strong> revisará tu caso personalmente, te explicará el diagnóstico y te recomendará el mejor tratamiento para ti.
            </p>
            <ul className="space-y-2 mb-8">
              {[
                'Diagnóstico profesional personalizado',
                'Sin compromiso de tratamiento',
                'Para bruxismo, ortodoncia y más',
                'Atención inmediata vía WhatsApp',
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-white/80 text-sm">
                  <span className="w-1.5 h-1.5 bg-[#7AAF8A] rounded-full shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <a
              href={siteConfig.business.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#C97B5A] hover:bg-[#b86a49] text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:shadow-xl hover:shadow-[#C97B5A]/30 hover:scale-105 text-base"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Agendar Mi Cita Gratis
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
