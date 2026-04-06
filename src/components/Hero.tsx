import { motion } from 'framer-motion';
import { Calendar, Compass, MapPin } from 'lucide-react';

const Hero = () => {
  return (
    <section id="anasayfa" className="relative min-h-screen pt-20 sm:pt-24 pb-16 sm:pb-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-lime-pale via-white to-sunshine-pale -z-10" />

      <div
        className="absolute inset-0 opacity-10 -z-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 30c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10-10-4.477-10-10zm-20 0c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10-10-4.477-10-10z' fill='%231a6e38' fill-opacity='0.2' fill-rule='evenodd'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left space-y-6 sm:space-y-8 py-8 sm:py-12 lg:py-0"
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-forest leading-tight"
            >
              Doğanın Kucağında
              <br />
              <span className="text-lime">Sevgi ve Güven</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-base sm:text-lg lg:text-xl text-gray-700 leading-relaxed max-w-2xl mx-auto lg:mx-0"
            >
              Doğasında sevgi, temelinde güven var.
              <br className="hidden sm:block" />
              <span className="font-medium text-forest">
                Ordu Doğal Çocuk Anaokulu / 2-6 Yaş / Doğa Temelli
              </span>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4"
            >
              <motion.a
                href="#kayit"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-forest text-white rounded-full font-medium text-base sm:text-lg shadow-lg hover:bg-forest-dark transition-all duration-300"
              >
                <Calendar className="w-5 h-5" />
                Kayıt Ön Randevusu Al
              </motion.a>

              <motion.a
                href="#hakkimizda"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 border-2 border-forest text-forest rounded-full font-medium text-base sm:text-lg hover:bg-forest hover:text-white transition-all duration-300"
              >
                <Compass className="w-5 h-5" />
                Bizi Keşfet
              </motion.a>
            </motion.div>

            <motion.a
              href="https://maps.app.goo.gl/example"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              whileHover={{ scale: 1.05 }}
              className="inline-flex items-center gap-2 text-forest hover:text-lime transition-colors duration-300 text-sm sm:text-base font-medium"
            >
              <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />
              Haritada Gör
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <div className="aspect-[4/3] bg-gradient-to-br from-lime-pale to-sunshine-pale">
                <img
                  src="https://images.pexels.com/photos/8613089/pexels-photo-8613089.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                  alt="Doğada oynayan çocuklar"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="absolute -bottom-4 -right-4 w-32 h-32 sm:w-40 sm:h-40 bg-sunshine rounded-full opacity-60 blur-3xl" />
              <div className="absolute -top-4 -left-4 w-32 h-32 sm:w-40 sm:h-40 bg-lime rounded-full opacity-60 blur-3xl" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-white rounded-2xl shadow-xl px-6 py-4 flex items-center gap-4 max-w-xs sm:max-w-sm"
            >
              <div className="w-12 h-12 rounded-full bg-lime flex items-center justify-center flex-shrink-0">
                <span className="text-2xl">🌱</span>
              </div>
              <div>
                <p className="text-forest font-bold text-sm sm:text-base">2-6 Yaş Arası</p>
                <p className="text-gray-600 text-xs sm:text-sm">Doğa temelli eğitim</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 sm:h-32">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0,64 C320,100 420,20 720,64 C1020,108 1120,28 1440,64 L1440,120 L0,120 Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
