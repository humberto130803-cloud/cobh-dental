import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiPlus, FiMinus } from 'react-icons/fi'
import { siteConfig } from '../siteConfig'

function FAQItem({ item, index }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="border-b border-[#D9CDB8] last:border-0"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 py-5 text-left group"
      >
        <span className="font-heading text-[#2E2A26] text-lg group-hover:text-[#4A7C59] transition-colors duration-200">
          {item.q}
        </span>
        <span className="shrink-0 w-8 h-8 rounded-full bg-[#EDE4D3] group-hover:bg-[#4A7C59]/10 flex items-center justify-center text-[#4A7C59] transition-all duration-200">
          {open ? <FiMinus size={16} /> : <FiPlus size={16} />}
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="text-[#5C4F42] text-base leading-relaxed pb-5 pr-12">
              {item.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  return (
    <section className="py-24 bg-[#F5F0E8] overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div className="max-w-3xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="font-accent text-[#C97B5A] text-2xl mb-2">Preguntas frecuentes</div>
          <h2 className="font-heading text-4xl md:text-5xl text-[#2E2A26]">
            ¿Tienes dudas?
          </h2>
        </motion.div>

        <div className="bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-[#EDE4D3]">
          {siteConfig.faq.map((item, i) => (
            <FAQItem key={i} item={item} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-8"
        >
          <p className="text-[#5C4F42] text-sm mb-4">¿Tienes otra pregunta?</p>
          <a
            href={siteConfig.business.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#4A7C59] hover:bg-[#3d6649] text-white font-semibold px-7 py-3 rounded-full transition-all duration-300 text-sm"
          >
            Pregúntanos por WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  )
}
