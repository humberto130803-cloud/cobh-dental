import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

const symptoms = [
  'Dolor de mandíbula al despertar',
  'Rechinar o crujir los dientes',
  'Dolor de cabeza frecuente',
  'Dolor de oídos sin infección',
  'Desgaste visible en los dientes',
  'Tensión en los músculos faciales',
]

export default function Bruxismo() {
  return (
    <section id="bruxismo" className="py-24 bg-[#F5F0E8] overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="font-accent text-[#C97B5A] text-2xl mb-2">¿Rechinas los dientes?</div>
            <h2 className="font-heading text-4xl md:text-5xl text-[#2E2A26] mb-6 leading-tight">
              Todo sobre el<br />
              <span className="text-[#4A7C59]">Bruxismo</span>
            </h2>
            <p className="text-[#5C4F42] text-base leading-relaxed mb-6">
              El <strong className="text-[#2E2A26]">bruxismo</strong> es un trastorno en el que rechinas, crujes o aprietas los dientes de forma inconsciente — ya sea mientras duermes (bruxismo nocturno) o durante el día (bruxismo diurno). Afecta a millones de personas y puede causar daños severos si no se trata a tiempo.
            </p>

            <h3 className="font-heading text-xl text-[#2E2A26] mb-4">¿Tienes alguno de estos síntomas?</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-8">
              {symptoms.map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="flex items-center gap-2.5 bg-[#EDE4D3] rounded-xl px-4 py-2.5"
                >
                  <span className="w-2 h-2 bg-[#C97B5A] rounded-full shrink-0" />
                  <span className="text-[#5C4F42] text-sm">{s}</span>
                </motion.div>
              ))}
            </div>

            <div className="bg-[#2B3A2E] rounded-2xl p-6 mb-6">
              <h3 className="font-heading text-xl text-white mb-2">Tratamiento: Férula Oclusal</h3>
              <p className="text-white/70 text-sm leading-relaxed">
                La <strong className="text-[#7AAF8A]">férula oclusal o de descarga</strong> es una protección dental hecha de resina o plástico que el Dr. Sasson receta en casos de bruxismo. Puede usarse de día, de noche o ambos. Desde el primer uso, alivia el dolor de mandíbula, cabeza y oídos, además de proteger tus dientes del desgaste.
              </p>
            </div>

            <a
              href={siteConfig.business.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#C97B5A] hover:bg-[#b86a49] text-white font-semibold px-7 py-3.5 rounded-full transition-all duration-300 hover:shadow-lg"
            >
              Cita de Cortesía para Bruxismo
            </a>
          </motion.div>

          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden h-[28rem] md:h-[36rem] shadow-2xl shadow-[#2B3A2E]/20">
              <img
                src="/post_7.jpg"
                alt="Bruxismo infografía"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2B3A2E]/60 to-transparent" />
            </div>

            {/* Floating card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="absolute bottom-6 left-6 right-6 bg-[#F5F0E8]/95 backdrop-blur-sm rounded-2xl p-5 shadow-lg"
            >
              <div className="font-heading text-[#2E2A26] text-lg mb-1">Evaluación Gratuita</div>
              <p className="text-[#5C4F42] text-sm">
                Si tienes síntomas de bruxismo, el Dr. Sasson te ofrece una <strong>cita de cortesía</strong> para evaluarte y brindarte un diagnóstico personalizado.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
