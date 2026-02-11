import { motion } from 'framer-motion';
import { Scissors, Palette, Sparkles, Crown, Heart, Zap } from 'lucide-react';
import SectionWrapper from '../components/SectionWrapper';
import { Link } from 'react-router-dom';

const Services = () => {
  const serviceCategories = [
    {
      title: 'Hair Services',
      icon: Scissors,
      color: 'rose',
      services: [
        { name: 'Hair Cut & Styling', price: '$50 - $100', duration: '1 hour' },
        { name: 'Hair Coloring', price: '$80 - $200', duration: '2-3 hours' },
        { name: 'Hair Treatment', price: '$60 - $120', duration: '1.5 hours' },
        { name: 'Keratin Treatment', price: '$150 - $300', duration: '3 hours' },
        { name: 'Hair Extensions', price: '$200+', duration: '3-4 hours' },
      ]
    },
    {
      title: 'Makeup Services',
      icon: Palette,
      color: 'lavender',
      services: [
        { name: 'Bridal Makeup', price: '$150 - $300', duration: '2 hours' },
        { name: 'Party Makeup', price: '$80 - $150', duration: '1.5 hours' },
        { name: 'Engagement Makeup', price: '$100 - $200', duration: '1.5 hours' },
        { name: 'Natural Makeup', price: '$50 - $100', duration: '1 hour' },
        { name: 'Airbrush Makeup', price: '$120 - $250', duration: '1.5 hours' },
      ]
    },
    {
      title: 'Facial & Skin Care',
      icon: Heart,
      color: 'cream',
      services: [
        { name: 'Classic Facial', price: '$60 - $100', duration: '1 hour' },
        { name: 'Anti-Aging Facial', price: '$100 - $180', duration: '1.5 hours' },
        { name: 'Acne Treatment', price: '$80 - $150', duration: '1 hour' },
        { name: 'Hydra Facial', price: '$120 - $200', duration: '1.5 hours' },
        { name: 'Gold Facial', price: '$150 - $250', duration: '1.5 hours' },
      ]
    },
    {
      title: 'Bridal Packages',
      icon: Crown,
      color: 'rose',
      services: [
        { name: 'Basic Bridal Package', price: '$500', duration: 'Full Day' },
        { name: 'Premium Bridal Package', price: '$800', duration: 'Full Day' },
        { name: 'Luxury Bridal Package', price: '$1200', duration: '2 Days' },
        { name: 'Pre-Bridal Package', price: '$600', duration: 'Multiple Sessions' },
      ]
    },
    {
      title: 'Nail Services',
      icon: Sparkles,
      color: 'lavender',
      services: [
        { name: 'Manicure', price: '$30 - $50', duration: '45 min' },
        { name: 'Pedicure', price: '$40 - $60', duration: '1 hour' },
        { name: 'Gel Nails', price: '$50 - $80', duration: '1 hour' },
        { name: 'Nail Art', price: '$60 - $100', duration: '1.5 hours' },
      ]
    },
    {
      title: 'Special Treatments',
      icon: Zap,
      color: 'cream',
      services: [
        { name: 'Body Massage', price: '$80 - $150', duration: '1 hour' },
        { name: 'Waxing Services', price: '$20 - $100', duration: 'Varies' },
        { name: 'Threading', price: '$10 - $30', duration: '30 min' },
        { name: 'Eyelash Extensions', price: '$100 - $200', duration: '2 hours' },
      ]
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 gradient-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
              <span className="bg-gradient-to-r from-rose-500 to-lavender-500 bg-clip-text text-transparent">
                Our Services
              </span>
            </h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Explore our comprehensive range of premium beauty services, tailored to enhance your natural beauty and confidence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {serviceCategories.map((category, index) => (
              <SectionWrapper key={category.title}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="card"
                >
                  <div className="flex items-center mb-6">
                    <div className={`w-14 h-14 bg-${category.color}-100 rounded-full flex items-center justify-center mr-4`}>
                      <category.icon className={`w-8 h-8 text-${category.color}-500`} />
                    </div>
                    <h2 className="text-2xl font-display font-bold text-gray-800">
                      {category.title}
                    </h2>
                  </div>
                  
                  <div className="space-y-4">
                    {category.services.map((service, idx) => (
                      <motion.div
                        key={service.name}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.05 }}
                        className="flex justify-between items-start p-4 bg-gray-50 rounded-lg hover:bg-rose-50 transition-colors duration-300"
                      >
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-800">{service.name}</h3>
                          <p className="text-sm text-gray-600">{service.duration}</p>
                        </div>
                        <span className="font-bold text-rose-500">{service.price}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </SectionWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <SectionWrapper className="py-20 gradient-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-display font-bold text-gray-800 mb-6">
              Ready to Book Your Service?
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Choose from our wide range of services and let our experts pamper you.
            </p>
            <Link to="/book" className="btn-primary text-lg px-10 py-4">
              Book Appointment Now
            </Link>
          </motion.div>
        </div>
      </SectionWrapper>
    </div>
  );
};

export default Services;
