import { motion } from 'framer-motion';
import { Award, Heart, Users, Target, Sparkles } from 'lucide-react';
import SectionWrapper from '../components/SectionWrapper';

const About = () => {
  const team = [
    {
      name: 'Sarah Mitchell',
      role: 'Founder & Master Stylist',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400',
      bio: '15+ years of experience in hair styling and salon management.'
    },
    {
      name: 'Emily Roberts',
      role: 'Makeup Artist',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400',
      bio: 'Specialist in bridal and special occasion makeup.'
    },
    {
      name: 'Jessica Taylor',
      role: 'Skin Care Specialist',
      image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400',
      bio: 'Licensed esthetician with expertise in advanced facial treatments.'
    },
    {
      name: 'Amanda Clark',
      role: 'Hair Colorist',
      image: 'https://images.unsplash.com/photo-1598550874175-4d0ef436c909?w=400',
      bio: 'Certified color specialist with a passion for creative transformations.'
    },
  ];

  const values = [
    {
      icon: Award,
      title: 'Excellence',
      description: 'We strive for perfection in every service we provide.'
    },
    {
      icon: Heart,
      title: 'Care',
      description: 'Your comfort and satisfaction are our top priorities.'
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Building lasting relationships with our valued clients.'
    },
    {
      icon: Target,
      title: 'Innovation',
      description: 'Staying ahead with the latest beauty trends and techniques.'
    },
  ];

  const stats = [
    { number: '15+', label: 'Years in Business' },
    { number: '10,000+', label: 'Happy Clients' },
    { number: '50+', label: 'Expert Team Members' },
    { number: '100+', label: 'Services Offered' },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 gradient-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
              <span className="bg-gradient-to-r from-rose-500 to-lavender-500 bg-clip-text text-transparent">
                About Bella Beauty
              </span>
            </h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Where passion meets expertise to create unforgettable beauty experiences.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <SectionWrapper className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center mb-4">
                <Sparkles className="w-8 h-8 text-rose-500 mr-3" />
                <h2 className="text-3xl font-display font-bold text-gray-800">Our Story</h2>
              </div>
              <div className="space-y-4 text-gray-600">
                <p>
                  Founded in 2009, Bella Beauty Salon has been a beacon of beauty and elegance 
                  in our community for over 15 years. What started as a small neighborhood salon 
                  has blossomed into a premier beauty destination.
                </p>
                <p>
                  Our founder, Sarah Mitchell, had a vision to create a space where women could 
                  not only look beautiful but feel empowered and confident. This vision continues 
                  to guide us every day.
                </p>
                <p>
                  Today, we're proud to serve thousands of clients annually, offering a comprehensive 
                  range of services delivered by our team of highly skilled professionals.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800"
                alt="Salon"
                className="rounded-2xl shadow-2xl"
                loading="lazy"
              />
            </motion.div>
          </div>
        </div>
      </SectionWrapper>

      {/* Mission & Values */}
      <SectionWrapper className="py-20 gradient-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Our Values</h2>
            <p className="section-subtitle">
              The principles that guide everything we do.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-rose-500" />
                </div>
                <h3 className="text-xl font-display font-semibold text-gray-800 mb-2">
                  {value.title}
                </h3>
                <p className="text-gray-600">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Team Section */}
      <SectionWrapper className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Meet Our Team</h2>
            <p className="section-subtitle">
              Our talented professionals are dedicated to making you look and feel amazing.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="card text-center">
                  <div className="relative mb-4 overflow-hidden rounded-xl">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <h3 className="text-xl font-display font-semibold text-gray-800 mb-1">
                    {member.name}
                  </h3>
                  <p className="text-rose-500 font-medium mb-2">{member.role}</p>
                  <p className="text-sm text-gray-600">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Stats Section */}
      <SectionWrapper className="py-20 bg-gradient-to-r from-rose-500 to-lavender-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-5xl font-display font-bold text-white mb-2">
                  {stat.number}
                </div>
                <div className="text-white/90 font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
};

export default About;
