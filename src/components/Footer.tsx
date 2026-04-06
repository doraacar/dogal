import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-forest text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full overflow-hidden bg-white flex-shrink-0">
                <img
                  src="/doga_logo.jpg"
                  alt="Doğal Çocuk Anaokulu Logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="font-bold text-lg">Doğal Çocuk</h3>
                <p className="text-lime-light text-sm">Anaokulu</p>
              </div>
            </div>
            <p className="text-lime-light text-sm leading-relaxed">
              Doğasında sevgi, temelinde güven var.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Hızlı Linkler</h4>
            <ul className="space-y-2">
              <li>
                <a href="#anasayfa" className="text-lime-light hover:text-sunshine transition-colors text-sm">
                  Anasayfa
                </a>
              </li>
              <li>
                <a href="#hakkimizda" className="text-lime-light hover:text-sunshine transition-colors text-sm">
                  Hakkımızda
                </a>
              </li>
              <li>
                <a href="#programlar" className="text-lime-light hover:text-sunshine transition-colors text-sm">
                  Programlarımız
                </a>
              </li>
              <li>
                <a href="#kayit" className="text-lime-light hover:text-sunshine transition-colors text-sm">
                  Kayıt
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">İletişim</h4>
            <ul className="space-y-2 text-lime-light text-sm">
              <li>Ordu Merkez</li>
              <li>
                <a href="tel:+905551234567" className="hover:text-sunshine transition-colors">
                  +90 555 123 45 67
                </a>
              </li>
              <li>
                <a href="mailto:info@dogalcocuk.com" className="hover:text-sunshine transition-colors">
                  info@dogalcocuk.com
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Çalışma Saatleri</h4>
            <div className="text-lime-light text-sm space-y-2">
              <p>Pazartesi - Cuma</p>
              <p className="font-semibold text-white">08:00 - 18:00</p>
              <p className="mt-4 pt-4 border-t border-lime/30">
                Hafta sonu randevulu ziyaret
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-lime/30 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-lime-light text-sm text-center sm:text-left">
            © 2024 Doğal Çocuk Anaokulu. Tüm hakları saklıdır.
          </p>
          <div className="flex items-center gap-2 text-lime-light text-sm">
            <span>Sevgiyle yapıldı</span>
            <Heart className="w-4 h-4 text-sunshine fill-sunshine" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
