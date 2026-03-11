import { motion } from 'framer-motion'
import { FiMapPin, FiPhone, FiClock, FiInstagram } from 'react-icons/fi'
import { siteConfig } from '../siteConfig'

export default function Location() {
  return (
    <section id="contacto" className="py-24 bg-[#2B3A2E] overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="font-accent text-[#E2A07E] text-2xl mb-2">Encuéntranos</div>
          <h2 className="font-heading text-4xl md:text-5xl text-white">
            Visítanos en Bal Harbour
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Info cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            {/* Address */}
            <div className="bg-[#3d5241] rounded-2xl p-6 flex items-start gap-4">
              <div className="w-10 h-10 bg-[#4A7C59]/40 rounded-xl flex items-center justify-center shrink-0">
                <FiMapPin className="text-[#7AAF8A]" size={18} />
              </div>
              <div>
                <div className="text-white font-semibold mb-1">Dirección</div>
                <div className="text-white/70 text-sm leading-relaxed">{siteConfig.business.address}</div>
              </div>
            </div>

            {/* Phone */}
            <div className="bg-[#3d5241] rounded-2xl p-6 flex items-start gap-4">
              <div className="w-10 h-10 bg-[#4A7C59]/40 rounded-xl flex items-center justify-center shrink-0">
                <FiPhone className="text-[#7AAF8A]" size={18} />
              </div>
              <div>
                <div className="text-white font-semibold mb-1">Teléfono / WhatsApp</div>
                <a
                  href={siteConfig.business.whatsappLink}
                  className="text-[#7AAF8A] hover:text-white transition-colors text-sm"
                >
                  {siteConfig.business.phone}
                </a>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-[#3d5241] rounded-2xl p-6 flex items-start gap-4">
              <div className="w-10 h-10 bg-[#4A7C59]/40 rounded-xl flex items-center justify-center shrink-0">
                <FiClock className="text-[#7AAF8A]" size={18} />
              </div>
              <div className="w-full">
                <div className="text-white font-semibold mb-3">Horario de Atención</div>
                <div className="space-y-1.5">
                  {siteConfig.hours.map((h, i) => (
                    <div key={i} className="flex justify-between text-sm">
                      <span className="text-white/70">{h.day}</span>
                      <span className="text-[#A8CEB0]">{h.time}</span>
                    </div>
                  ))}
                  <p className="text-white/40 text-xs mt-2 italic">
                    * Horarios en proceso de confirmación. Contáctanos para confirmar disponibilidad.
                  </p>
                </div>
              </div>
            </div>

            {/* Instagram */}
            <div className="bg-[#3d5241] rounded-2xl p-6 flex items-center gap-4">
              <div className="w-10 h-10 bg-[#4A7C59]/40 rounded-xl flex items-center justify-center shrink-0">
                <FiInstagram className="text-[#7AAF8A]" size={18} />
              </div>
              <div>
                <div className="text-white font-semibold mb-0.5">Instagram</div>
                <a
                  href={siteConfig.business.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#7AAF8A] hover:text-white transition-colors text-sm"
                >
                  {siteConfig.business.instagramHandle}
                </a>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href={siteConfig.business.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-[#C97B5A] hover:bg-[#b86a49] text-white font-semibold w-full py-4 rounded-2xl transition-all duration-300 hover:shadow-lg hover:shadow-[#C97B5A]/30"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Escríbenos por WhatsApp
            </a>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-3xl overflow-hidden h-[400px] md:h-[540px] shadow-xl border-2 border-[#4A7C59]/30"
          >
            <iframe
              title="Centro Odontológico Bal Harbour"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.1!2d-79.5182!3d8.9936!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8faca8fd17b5db11%3A0x3c6e9b8e0b2ca5b0!2sCentro%20Comercial%20Bal%20Harbour%2C%20V%C3%ADa%20Italia%2C%20Panama%20City%2C%20Panama!5e0!3m2!1ses!2s!4v1700000000000"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
