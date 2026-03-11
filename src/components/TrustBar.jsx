import { motion } from 'framer-motion'
import { FiCheckCircle } from 'react-icons/fi'

const trusts = [
  'Evaluación Inicial Gratuita',
  'Especialista en Ortodoncia',
  'Atención para Toda la Familia',
  'Tecnología de Vanguardia',
  'Ubicados en Bal Harbour',
]

export default function TrustBar() {
  return (
    <section className="bg-[#4A7C59] py-4 overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="flex items-center"
      >
        {/* Duplicate for seamless scroll on mobile */}
        <div className="flex items-center gap-6 md:gap-10 whitespace-nowrap animate-[marquee_25s_linear_infinite] md:animate-none md:flex-wrap md:justify-center px-6 w-full">
          {[...trusts, ...trusts].map((t, i) => (
            <div key={i} className="flex items-center gap-2 shrink-0 md:shrink">
              <FiCheckCircle className="text-[#A8CEB0] shrink-0" size={15} />
              <span className="text-white/90 text-sm font-medium">{t}</span>
            </div>
          ))}
        </div>
      </motion.div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  )
}
