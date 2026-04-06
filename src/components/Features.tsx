import { motion } from 'framer-motion';
import { Trees, Shield, Heart, Palette } from 'lucide-react';

const features = [
  {
    icon: Trees,
    title: 'Doğa Temelli Eğitim',
    description: 'Orman okulu prensipleriyle açık hava öğrenimi. Doğanın içinde keşfederek öğrenen çocuklar.',
    color: 'from-lime to-lime-light',
  },
  {
    icon: Shield,
    title: 'Güvenli Oyun Alanları',
    description: 'Doğal malzemelerle tasarlanmış, güvenli ve eğlenceli oyun alanları. Her detay çocuklarınız için.',
    color: 'from-forest to-forest-light',
  },
  {
    icon: Heart,
    title: 'Uzman Kadro',
    description: 'Deneyimli ve sevgi dolu eğitimciler. Her çocuğa özel ilgi ve bireysel gelişim programı.',
    color: 'from-sunshine to-sunshine-light',
  },
  {
    icon: Palette,
    title: 'Yaratıcı Atölyeler',
    description: 'Sanat, müzik ve doğa keşfi atölyeleri. Yaratıcılığı destekleyen, hayal gücünü geliştiren etkinlikler.',
    color: 'from-lime-light to-sunshine-pale',
  },
];

const Features = () => {
  return (
    <section id="programlar" className="relative py-16 sm:py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-forest mb-4">
            Neden Bizi Seçmelisiniz?
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            Çocuğunuzun mutlu, güvenli ve doğayla iç içe büyümesi için her şeyi düşündük
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="group relative"
              >
                <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 h-full border-2 border-transparent hover:border-lime">
                  <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-8 h-8 sm:w-10 sm:h-10 text-white" strokeWidth={2} />
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-forest mb-3 group-hover:text-lime transition-colors duration-300">
                    {feature.title}
                  </h3>

                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>

                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-lime to-sunshine rounded-b-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 sm:h-32 -mb-1">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0,40 C240,80 360,20 720,60 C1080,100 1200,40 1440,80 L1440,120 L0,120 Z"
            fill="#d4e89d"
            opacity="0.3"
          />
          <path
            d="M0,64 C320,100 420,20 720,64 C1020,108 1120,28 1440,64 L1440,120 L0,120 Z"
            fill="#f5f5dc"
          />
        </svg>
      </div>
    </section>
  );
};

export default Features;
