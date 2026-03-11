import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

export default function About() {
  return (
    <section id="nosotros" className="py-24 bg-[#F5F0E8] overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Images mosaic */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            {/* Blob background shape */}
            <div
              className="absolute -inset-4 bg-[#7AAF8A]/20 rounded-[60%_40%_30%_70%_/_60%_30%_70%_40%]"
              style={{ zIndex: 0 }}
            />

            <div className="relative z-10 grid grid-cols-2 gap-3">
              <div className="col-span-2 rounded-2xl overflow-hidden h-56 md:h-72">
                <img src="/post_2.jpg" alt="Consultorio dental" className="w-full h-full object-cover" />
              </div>
              <div className="rounded-2xl overflow-hidden h-36 md:h-44">
                <img src="/post_8.jpg" alt="Tratamiento dental" className="w-full h-full object-cover" />
              </div>
              <div className="rounded-2xl overflow-hidden h-36 md:h-44">
                <img src="/post_10.jpg" alt="Paciente dental" className="w-full h-full object-cover" />
              </div>
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="absolute -bottom-4 -right-4 md:-bottom-6 md:-right-6 bg-[#2B3A2E] text-white rounded-2xl p-4 shadow-xl z-20"
            >
              <div className="font-heading text-3xl text-[#7AAF8A]">{siteConfig.business.yearsExperience}</div>
              <div className="text-xs text-white/70 mt-0.5 leading-tight">Años de<br/>experiencia</div>
            </motion.div>
          </motion.div>

          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <div className="font-accent text-[#C97B5A] text-2xl mb-2">Sobre nosotros</div>
            <h2 className="font-heading text-4xl md:text-5xl text-[#2E2A26] mb-6 leading-tight">
              Cuidamos tu sonrisa<br />
              <span className="text-[#4A7C59]">con dedicación</span>
            </h2>
            <p className="text-[#5C4F42] text-base leading-relaxed mb-5">
              El <strong className="text-[#2E2A26]">Centro Odontológico Bal Harbour</strong> es una clínica dental de especialidad ubicada en el corazón de Vía Italia, Ciudad de Panamá. Bajo la dirección del <strong className="text-[#2E2A26]">Dr. Moises Sasson</strong>, ofrecemos atención odontológica completa con un enfoque personalizado y humano.
            </p>
            <p className="text-[#5C4F42] text-base leading-relaxed mb-8">
              Desde tratamientos de ortodoncia con brackets y alineadores transparentes, hasta odontología preventiva para niños y adultos — nuestro objetivo es ayudarte a lucir y sentir tu mejor sonrisa, con la confianza de un especialista comprometido con tu bienestar.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { value: siteConfig.business.happyPatients, label: 'Pacientes Satisfechos' },
                { value: siteConfig.business.googleRating + ' ★', label: 'Calificación Google' },
                { value: '256+', label: 'Publicaciones en Instagram' },
                { value: '5,353', label: 'Seguidores Digitales' },
              ].map((s, i) => (
                <div key={i} className="bg-[#EDE4D3] rounded-xl p-4">
                  <div className="font-heading text-2xl text-[#4A7C59]">{s.value}</div>
                  <div className="text-[#5C4F42] text-xs mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>

            <a
              href={siteConfig.business.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#4A7C59] hover:bg-[#3d6649] text-white font-semibold px-7 py-3.5 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-[#4A7C59]/30"
            >
              Agenda tu Cita de Cortesía
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
