import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const Contact = () => {
  return (
    <section id="iletisim" className="relative py-16 sm:py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-forest mb-4">
            Bizimle İletişime Geçin
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            Çocuğunuz için en doğru adımı atmak üzeresiniz. Bize ulaşın, bilgi alalım.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="bg-gradient-to-br from-lime-pale to-sunshine-pale rounded-3xl p-6 sm:p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-forest mb-6">İletişim Bilgileri</h3>

              <div className="space-y-4">
                <motion.a
                  href="tel:+905551234567"
                  whileHover={{ x: 5 }}
                  className="flex items-start gap-4 p-4 bg-white rounded-2xl hover:shadow-md transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-full bg-forest flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Telefon</p>
                    <p className="text-base sm:text-lg font-semibold text-forest">+90 555 123 45 67</p>
                  </div>
                </motion.a>

                <motion.a
                  href="mailto:info@dogalcocuk.com"
                  whileHover={{ x: 5 }}
                  className="flex items-start gap-4 p-4 bg-white rounded-2xl hover:shadow-md transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-full bg-lime flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">E-posta</p>
                    <p className="text-base sm:text-lg font-semibold text-forest">info@dogalcocuk.com</p>
                  </div>
                </motion.a>

                <motion.a
                  href="https://maps.app.goo.gl/example"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ x: 5 }}
                  className="flex items-start gap-4 p-4 bg-white rounded-2xl hover:shadow-md transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-full bg-sunshine flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Adres</p>
                    <p className="text-base sm:text-lg font-semibold text-forest">Ordu Merkez</p>
                  </div>
                </motion.a>

                <motion.div
                  whileHover={{ x: 5 }}
                  className="flex items-start gap-4 p-4 bg-white rounded-2xl"
                >
                  <div className="w-12 h-12 rounded-full bg-forest-light flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Çalışma Saatleri</p>
                    <p className="text-base sm:text-lg font-semibold text-forest">Hafta içi: 08:00 - 18:00</p>
                  </div>
                </motion.div>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="bg-forest text-white rounded-3xl p-6 sm:p-8 shadow-lg"
            >
              <h4 className="text-xl font-bold mb-3">Kayıt Dönemi Başladı!</h4>
              <p className="text-lime-light mb-4">
                2024-2025 eğitim yılı için kayıtlarımız devam ediyor. Yerinizi ayırtmak için hemen iletişime geçin.
              </p>
              <motion.a
                href="#kayit"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block px-6 py-3 bg-sunshine text-forest font-bold rounded-full hover:bg-sunshine-light transition-colors duration-300"
              >
                Hemen Kayıt Ol
              </motion.a>
            </motion.div>
          </motion.div>

          <motion.div
            id="kayit"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-br from-lime-pale to-white rounded-3xl p-6 sm:p-8 shadow-xl"
          >
            <h3 className="text-2xl font-bold text-forest mb-6">Ön Randevu Formu</h3>

            <form className="space-y-4">
              <div>
                <label htmlFor="parent-name" className="block text-sm font-medium text-gray-700 mb-2">
                  Veli Adı Soyadı
                </label>
                <input
                  type="text"
                  id="parent-name"
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-lime focus:ring-0 transition-colors duration-300"
                  placeholder="Adınız ve soyadınız"
                />
              </div>

              <div>
                <label htmlFor="child-name" className="block text-sm font-medium text-gray-700 mb-2">
                  Çocuğun Adı
                </label>
                <input
                  type="text"
                  id="child-name"
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-lime focus:ring-0 transition-colors duration-300"
                  placeholder="Çocuğunuzun adı"
                />
              </div>

              <div>
                <label htmlFor="child-age" className="block text-sm font-medium text-gray-700 mb-2">
                  Çocuğun Yaşı
                </label>
                <select
                  id="child-age"
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-lime focus:ring-0 transition-colors duration-300"
                >
                  <option value="">Seçiniz</option>
                  <option value="2">2 Yaş</option>
                  <option value="3">3 Yaş</option>
                  <option value="4">4 Yaş</option>
                  <option value="5">5 Yaş</option>
                  <option value="6">6 Yaş</option>
                </select>
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                  Telefon
                </label>
                <input
                  type="tel"
                  id="phone"
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-lime focus:ring-0 transition-colors duration-300"
                  placeholder="+90 5XX XXX XX XX"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  E-posta
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-lime focus:ring-0 transition-colors duration-300"
                  placeholder="ornek@email.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Mesajınız (Opsiyonel)
                </label>
                <textarea
                  id="message"
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-lime focus:ring-0 transition-colors duration-300"
                  placeholder="Sorularınız veya notlarınız..."
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full px-6 py-4 bg-forest text-white font-bold rounded-xl hover:bg-forest-dark transition-colors duration-300 shadow-lg"
              >
                Randevu Talebi Gönder
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
