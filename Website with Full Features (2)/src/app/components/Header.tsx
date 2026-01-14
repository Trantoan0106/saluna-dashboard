import { Link } from 'react-router-dom';
import { Menu, X, Phone, Mail, MapPin } from 'lucide-react';
import { useState } from 'react';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 bg-black/90 backdrop-blur-sm z-50">
      {/* Top Bar */}
      <div className="border-b border-white/10">
        <div className="container mx-auto px-4 py-2">
          <div className="flex justify-between items-center text-sm text-white/70">
            <div className="hidden md:flex items-center gap-6">
              <a href="mailto:contact@hoteler.com" className="flex items-center gap-2 hover:text-white transition">
                <Mail className="w-4 h-4" />
                contact@saluna.com
              </a>
              <a href="tel:+84123456789" className="flex items-center gap-2 hover:text-white transition">
                <Phone className="w-4 h-4" />
                +84 123 456 789
              </a>
            </div>
            <div className="flex items-center gap-2 ml-auto">
              <MapPin className="w-4 h-4" />
              <span>48 Luxury Hotel St, Bà Rịa Vũng Tàu</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link to="/" className="text-2xl font-serif text-white">
            SALUNA
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-white hover:text-amber-500 transition">
              Trang Chủ
            </Link>
            <Link to="/rooms" className="text-white hover:text-amber-500 transition">
              Thông Tin Phòng
            </Link>
            <Link to="/news" className="text-white hover:text-amber-500 transition">
              Tin Tức & Sự Kiện
            </Link>
            <Link to="/contact" className="text-white hover:text-amber-500 transition">
              Liên Hệ
            </Link>
            <Link to="/admin" className="text-amber-500 hover:text-amber-400 transition">
              ADMIN
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t border-white/10">
            <div className="flex flex-col gap-4">
              <Link
                to="/"
                className="text-white hover:text-amber-500 transition py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Trang Chủ
              </Link>
              <Link
                to="/rooms"
                className="text-white hover:text-amber-500 transition py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Thông Tin Phòng
              </Link>
              <Link
                to="/news"
                className="text-white hover:text-amber-500 transition py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Tin Tức & Sự Kiện
              </Link>
              <Link
                to="/contact"
                className="text-white hover:text-amber-500 transition py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Liên Hệ
              </Link>
              <Link
                to="/admin"
                className="text-amber-500 hover:text-amber-400 transition py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                ADMIN
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}