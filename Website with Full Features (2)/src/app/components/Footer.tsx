import {
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-2xl font-serif mb-4">SALUNA</h3>
            <p className="text-white/70 mb-4">
              Trải nghiệm sự sang trọng và tiện nghi ngay tại trung tâm thành
              phố. Kỳ nghỉ hoàn hảo của bạn bắt đầu từ đây.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="text-white/70 hover:text-amber-500 transition"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-white/70 hover:text-amber-500 transition"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-white/70 hover:text-amber-500 transition"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-white/70 hover:text-amber-500 transition"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg mb-4">Liên kết nhanh
</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  className="text-white/70 hover:text-amber-500 transition"
                >
                  Trang Chủ
                </Link>
              </li>
              <li>
                <Link
                  to="/rooms"
                  className="text-white/70 hover:text-amber-500 transition"
                >
                  Thông Tin Phòng
                </Link>
              </li>
              <li>
                <Link
                  to="/news"
                  className="text-white/70 hover:text-amber-500 transition"
                >
                  Tin tức & Sự kiện
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-white/70 hover:text-amber-500 transition"
                >
                  Liên hệ với chúng tôi
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg mb-4">Dịch vụ</h4>
            <ul className="space-y-2 text-white/70">
              <li>Nhà hàng & Quán bar</li>
              <li>Spa & Chăm sóc sức khỏe</li>
              <li>Hồ bơi</li>
              <li>Trung tâm thể dục</li>
              <li>Phòng hội nghị</li>
              <li>Dịch vụ phòng</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg mb-4">Thông tin liên hệ
</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-white/70">
                <MapPin className="w-5 h-5 mt-1 flex-shrink-0" />
                <span>48 Luxury Hotel St, Bà Rịa Vũng Tàu</span>
              </li>
              <li className="flex items-center gap-3 text-white/70">
                <Phone className="w-5 h-5 flex-shrink-0" />
                <a
                  href="tel:+84123456789"
                  className="hover:text-amber-500 transition"
                >
                  +84 123 456 789
                </a>
              </li>
              <li className="flex items-center gap-3 text-white/70">
                <Mail className="w-5 h-5 flex-shrink-0" />
                <a
                  href="mailto:contact@hoteler.com"
                  className="hover:text-amber-500 transition"
                >
                  contact@saluna.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-6">
          <p className="text-center text-white/50 text-sm">
            © 2026 Saluna. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
