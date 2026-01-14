import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { toast } from "sonner";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Vui lòng điền đầy đủ thông tin bắt buộc");
      return;
    }

    toast.success(
      "Tin nhắn của bạn đã được gửi! Chúng tôi sẽ liên hệ lại sớm nhất."
    );

    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-serif mb-4">Liên Hệ</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Chúng tôi rất mong nhận được phản hồi từ bạn. Hãy liên hệ với chúng
            tôi để đặt chỗ, hỏi đáp hoặc cần bất kỳ sự hỗ trợ nào.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-amber-500/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <h3 className="mb-2">Địa Chỉ</h3>
                  <p className="text-gray-600 text-sm">
                    48 Luxury Hotel Street
                    <br />
                    Bà Rịa Vũng Tàu
                    <br />
                    Vietnam
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-lg">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-amber-500/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <h3 className="mb-2">Điện Thoại</h3>
                  <p className="text-gray-600 text-sm">
                    Đặt Phòng: +84 123 456 789
                    <br />
                    Lễ Tân: +84 123 456 790
                    <br />
                    Nhà Hàng: +84 123 456 791
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-lg">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-amber-500/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <h3 className="mb-2">Email</h3>
                  <p className="text-gray-600 text-sm">
                    Thông tin chung: lienhe@hoteler.com
                    <br />
                    Đặt phòng: booking@hoteler.com
                    <br />
                    Sự kiện: events@hoteler.com
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-lg">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-amber-500/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <h3 className="mb-2">Giờ Làm Việc</h3>
                  <p className="text-gray-600 text-sm">
                    Lễ Tân: 24/7
                    <br />
                    Nhà Hàng: 6:00 AM - 11:00 PM
                    <br />
                    Spa: 8:00 AM - 10:00 PM
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h2 className="text-2xl font-serif mb-6">Liên Hệ Chúng Tôi</h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm mb-2">
                      Họ và Tên <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
                      placeholder="John Doe"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm mb-2">
                      Địa chỉ Email<span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
                      placeholder="john@example.com"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm mb-2">Điện Thoại</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
                      placeholder="+84 123 456 789"
                    />
                  </div>

                  <div>
                    <label className="block text-sm mb-2">Nội Dung</label>
                    <select
                      value={formData.subject}
                      onChange={(e) =>
                        setFormData({ ...formData, subject: e.target.value })
                      }
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
                    >
                      <option value="">Chọn</option>
                      <option value="reservation">Yêu cầu đặt chỗ</option>
                      <option value="event">Tổ chức sự kiện</option>
                      <option value="feedback">Cảm nhận khách hàng</option>
                      <option value="other">Khác</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm mb-2">
                    Ghi Chú <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
                    placeholder="Write your message here..."
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-amber-600 text-white py-4 px-6 rounded-md hover:bg-amber-700 transition flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  Gửi
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="bg-white p-4 rounded-lg shadow-lg">
          <div className="w-full h-96 bg-gray-200 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">Interactive Map</p>
              <p className="text-sm text-gray-500">
                48 Luxury Hotel St, Bà Rịa Vũng Tàu
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
