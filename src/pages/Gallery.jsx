import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import SectionWrapper from '../components/SectionWrapper';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const images = [
    { url: 'https://images.unsplash.com/photo-1560066984-138dadb4c035', category: 'Hair' },
    { url: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2', category: 'Makeup' },
    { url: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881', category: 'Facial' },
    { url: 'https://images.unsplash.com/photo-1519741497674-611481863552', category: 'Bridal' },
    { url: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e', category: 'Salon' },
    { url: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937', category: 'Hair' },
    { url: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f', category: 'Makeup' },
    { url: 'https://images.unsplash.com/photo-1562322140-8baeececf3df', category: 'Nails' },
    { url: 'https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6', category: 'Hair' },
    { url: 'https://images.unsplash.com/photo-1605980413788-aa2b87f85203', category: 'Bridal' },
    { url: 'https://images.unsplash.com/photo-1457972729786-0411a3b2b626', category: 'Salon' },
    { url: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796', category: 'Makeup' },
  ];

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-20 gradient-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
              <span className="bg-gradient-to-r from-rose-500 to-lavender-500 bg-clip-text text-transparent">
                Our Gallery
              </span>
            </h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Explore our portfolio of beautiful transformations and stunning work.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery Grid */}
      <SectionWrapper className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {images.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="group relative overflow-hidden rounded-xl cursor-pointer aspect-square"
                onClick={() => setSelectedImage(image)}
              >
                <img
                  src={`${image.url}?w=600`}
                  alt={image.category}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4">
                    <span className="text-white font-semibold">{image.category}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="absolute top-4 right-4 text-white hover:text-rose-500 transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-8 h-8" />
            </button>
            <motion.img
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              src={`${selectedImage.url}?w=1200`}
              alt={selectedImage.category}
              className="max-w-full max-h-full object-contain rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;
