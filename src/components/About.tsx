import { motion } from 'framer-motion';
import { Sprout, Sun, Users } from 'lucide-react';

const About = () => {
  return (
    <section id="hakkimizda" className="relative py-16 sm:py-20 lg:py-12 bg-gradient-to-br from-lime-pale/40 to-sunshine-pale/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6 sm:space-y-8"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-forest">
              Doğal Çocuk Anaokulu'na Hoş Geldiniz
            </h2>

            <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
              Ordu'nun güzel doğasında, çocuklarınızın mutlu, güvenli ve sağlıklı bir şekilde büyümesi için
              kurulmuş özel bir eğitim yuvasıyız. Doğa temelli eğitim anlayışımızla, her çocuğun kendini
              özgürce ifade edebileceği, keşfedebileceği ve gelişebileceği bir alan yaratıyoruz.
            </p>

            <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
              2-6 yaş arası çocuklarınız için özel olarak tasarlanmış programlarımızda, doğanın içinde
              öğrenmenin tadını çıkarıyoruz. Deneyimli eğitim kadromuz, her çocuğa bireysel ilgi göstererek
              onların duygusal, sosyal ve bilişsel gelişimlerini destekliyor.
            </p>

            <div className="grid sm:grid-cols-3 gap-4 pt-4">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-white rounded-2xl p-4 shadow-md text-center"
              >
                <Sprout className="w-10 h-10 text-lime mx-auto mb-2" />
                <p className="text-2xl font-bold text-forest">2-6</p>
                <p className="text-sm text-gray-600">Yaş Grubu</p>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-white rounded-2xl p-4 shadow-md text-center"
              >
                <Sun className="w-10 h-10 text-sunshine mx-auto mb-2" />
                <p className="text-2xl font-bold text-forest">100%</p>
                <p className="text-sm text-gray-600">Doğa Temelli</p>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-white rounded-2xl p-4 shadow-md text-center"
              >
                <Users className="w-10 h-10 text-forest mx-auto mb-2" />
                <p className="text-2xl font-bold text-forest">Uzman</p>
                <p className="text-sm text-gray-600">Eğitim Kadrosu</p>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-3xl overflow-hidden shadow-lg">
                  <img
                    src="https://images.pexels.com/photos/8364026/pexels-photo-8364026.jpeg?auto=compress&cs=tinysrgb&w=600"
                    alt="Doğada öğrenen çocuklar"
                    className="w-full h-48 sm:h-56 object-cover"
                  />
                </div>
                <div className="rounded-3xl overflow-hidden shadow-lg">
                  <img
                    src="https://images.pexels.com/photos/8613314/pexels-photo-8613314.jpeg?auto=compress&cs=tinysrgb&w=600"
                    alt="Oyun zamanı"
                    className="w-full h-32 sm:h-40 object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="rounded-3xl overflow-hidden shadow-lg">
                  <img
                    src="https://images.pexels.com/photos/8535230/pexels-photo-8535230.jpeg?auto=compress&cs=tinysrgb&w=600"
                    alt="Yaratıcı aktiviteler"
                    className="w-full h-32 sm:h-40 object-cover"
                  />
                </div>
                <div className="rounded-3xl overflow-hidden shadow-lg">
                  <img
                    src="https://images.pexels.com/photos/8363026/pexels-photo-8363026.jpeg?auto=compress&cs=tinysrgb&w=600"
                    alt="Mutlu çocuklar"
                    className="w-full h-48 sm:h-56 object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full">
              <div className="w-64 h-64 bg-lime rounded-full opacity-20 blur-3xl" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
