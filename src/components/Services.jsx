import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'
import {
  FaTooth, FaRegSmile, FaUserMd, FaSpa, FaShieldAlt,
} from 'react-icons/fa'
import { MdChildCare } from 'react-icons/md'

const iconMap = {
  FaTooth: <FaTooth size={26} />,
  FaRegSmile: <FaRegSmile size={26} />,
  FaUserMd: <FaUserMd size={26} />,
  FaBabyCarriage: <MdChildCare size={26} />,
  FaSpa: <FaSpa size={26} />,
  FaShieldAlt: <FaShieldAlt size={26} />,
}

export default function Services() {
  return (
    <section id="servicios" className="py-24 bg-[#EDE4D3] overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="font-accent text-[#C97B5A] text-2xl mb-2">Lo que ofrecemos</div>
          <h2 className="font-heading text-4xl md:text-5xl text-[#2E2A26] mb-4">
            Nuestros Servicios
          </h2>
          <p className="text-[#5C4F42] max-w-xl mx-auto text-base leading-relaxed">
            Atención integral para toda la familia — desde la primera infancia hasta la edad adulta, con el respaldo de un especialista.
          </p>
        </motion.div>

        {/* Service grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group bg-[#F5F0E8] hover:bg-[#2B3A2E] rounded-2xl p-7 transition-all duration-500 hover:shadow-xl hover:shadow-[#2B3A2E]/20 cursor-default border border-[#D9CDB8] hover:border-transparent"
            >
              <div className="w-12 h-12 bg-[#4A7C59]/15 group-hover:bg-[#4A7C59]/30 rounded-xl flex items-center justify-center text-[#4A7C59] group-hover:text-[#7AAF8A] transition-all duration-500 mb-5">
                {iconMap[service.icon]}
              </div>
              <h3 className="font-heading text-xl text-[#2E2A26] group-hover:text-white mb-3 transition-colors duration-500">
                {service.title}
              </h3>
              <p className="text-[#5C4F42] group-hover:text-white/70 text-sm leading-relaxed transition-colors duration-500">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-[#5C4F42] mb-4 text-sm">¿No ves lo que buscas? Contáctanos, podemos ayudarte.</p>
          <a
            href={siteConfig.business.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border-2 border-[#4A7C59] text-[#4A7C59] hover:bg-[#4A7C59] hover:text-white font-semibold px-7 py-3 rounded-full transition-all duration-300"
          >
            Consultar por WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  )
}
