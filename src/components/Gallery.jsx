import { motion } from 'framer-motion'
import { FiInstagram } from 'react-icons/fi'

const photos = [
  '/post_1.jpg', '/post_2.jpg', '/post_3.jpg',
  '/post_4.jpg', '/post_5.jpg', '/post_6.jpg',
  '/post_9.jpg', '/post_11.jpg', '/post_12.jpg',
]

export default function Gallery() {
  return (
    <section className="py-24 bg-[#2B3A2E] overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="font-accent text-[#E2A07E] text-2xl mb-2">Síguenos</div>
          <h2 className="font-heading text-4xl md:text-5xl text-white mb-3">
            Nuestro Consultorio
          </h2>
          <a
            href="https://instagram.com/cobhdental"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[#7AAF8A] hover:text-white transition-colors duration-200 text-sm font-medium"
          >
            <FiInstagram size={16} />
            @cobhdental en Instagram
          </a>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {photos.map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className={`group relative overflow-hidden rounded-2xl ${
                i === 0 ? 'col-span-2 md:col-span-1 row-span-2' : ''
              }`}
              style={{ aspectRatio: i === 0 ? undefined : '1' }}
            >
              <div style={{ paddingBottom: i === 0 ? '100%' : undefined, position: i === 0 ? 'relative' : undefined }}>
                <img
                  src={src}
                  alt={`Consultorio dental ${i + 1}`}
                  className={`${i === 0 ? 'absolute inset-0' : ''} w-full h-full object-cover transition-transform duration-700 group-hover:scale-110`}
                />
                <div className="absolute inset-0 bg-[#2B3A2E]/0 group-hover:bg-[#2B3A2E]/50 transition-all duration-500 flex items-center justify-center">
                  <FiInstagram className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500" size={28} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-8"
        >
          <a
            href="https://instagram.com/cobhdental"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-[#7AAF8A]/50 hover:border-[#7AAF8A] text-[#7AAF8A] hover:text-white font-medium px-7 py-3 rounded-full transition-all duration-300 text-sm"
          >
            <FiInstagram size={16} />
            Ver más en Instagram
          </a>
        </motion.div>
      </div>
    </section>
  )
}
