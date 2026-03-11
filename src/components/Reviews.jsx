import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

function Stars({ count = 5 }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-4 h-4 text-[#C97B5A]" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

export default function Reviews() {
  return (
    <section id="resenas" className="py-24 bg-[#EDE4D3] overflow-hidden isolate relative" style={{ WebkitTransform: 'translateZ(0)' }}>
      {/* Background organic shape */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#C97B5A]/10" />
        <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-[#4A7C59]/10" />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="font-accent text-[#C97B5A] text-2xl mb-2">Testimonios</div>
          <h2 className="font-heading text-4xl md:text-5xl text-[#2E2A26] mb-4">
            Lo que Dicen Nuestros Pacientes
          </h2>
          <div className="flex items-center justify-center gap-3">
            <Stars count={5} />
            <span className="text-[#2E2A26] font-semibold text-lg">{siteConfig.business.googleRating}</span>
            <span className="text-[#5C4F42] text-sm">en Google</span>
          </div>
        </motion.div>

        {/* Reviews grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {siteConfig.reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-[#F5F0E8] rounded-2xl p-7 border border-[#D9CDB8] relative overflow-hidden"
            >
              {/* Big quote mark */}
              <div className="font-accent text-[#C97B5A]/20 text-9xl absolute -top-4 -left-2 leading-none select-none pointer-events-none">
                "
              </div>

              <Stars count={review.rating} />
              <p className="text-[#2E2A26] mt-4 mb-5 text-base leading-relaxed relative z-10">
                "{review.text}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#4A7C59]/15 rounded-full flex items-center justify-center">
                  <span className="font-heading text-[#4A7C59] text-base">{review.name[0]}</span>
                </div>
                <div>
                  <div className="font-semibold text-[#2E2A26] text-sm">{review.name}</div>
                  <div className="text-[#5C4F42] text-xs">{review.source}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Google CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-10"
        >
          <p className="text-[#5C4F42] text-sm">¿Ya visitaste el consultorio? Déjanos tu reseña en Google.</p>
        </motion.div>
      </div>
    </section>
  )
}
