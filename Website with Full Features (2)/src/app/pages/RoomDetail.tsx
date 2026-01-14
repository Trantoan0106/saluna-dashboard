import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Calendar, Users, Check, ArrowLeft, Tag } from 'lucide-react';
import { toast } from 'sonner';

const specialOffers = [
  {
    id: 1,
    name: 'Family Discount Package',
    slug: 'family-discount',
    image: 'https://images.unsplash.com/photo-1731336478850-6bce7235e320?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMGJlZHJvb218ZW58MXx8fHwxNzY3MzcwMDQ1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    originalPrice: 450,
    price: 299,
    discount: 30,
    promoCode: 'FAMILY30',
    size: '45 m²',
    guests: 4,
    description: 'Gói ưu đãi đặc biệt dành cho gia đình với giảm giá 30%. Bao gồm phòng rộng rãi, bữa sáng miễn phí cho cả gia đình và nhiều tiện ích giải trí cho trẻ em.',
    features: [
      'Miễn phí bữa sáng buffet cho 4 người',
      'Giường phụ miễn phí cho trẻ em',
      'Khu vui chơi trẻ em miễn phí',
      'Giảm 20% dịch vụ spa',
      'Welcome drink khi check-in',
      'Late check-out đến 2PM',
    ],
    images: [
      'https://images.unsplash.com/photo-1731336478850-6bce7235e320?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMGJlZHJvb218ZW58MXx8fHwxNzY3MzcwMDQ1fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1661016631778-d9f53113d04f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvdXRkb29yJTIwaG90ZWwlMjBwb29sfGVufDF8fHx8MTc2NzM3MDA0Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    ],
  },
  {
    id: 2,
    name: 'Couple Suite Romance',
    slug: 'couple-suite',
    image: 'https://images.unsplash.com/photo-1648960456182-00643d5d20eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMHJlY2VwdGlvbiUyMGxvYmJ5fGVufDF8fHx8MTc2NzM3MDA0Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    originalPrice: 599,
    price: 399,
    discount: 35,
    promoCode: 'ROMANCE35',
    size: '55 m²',
    guests: 2,
    description: 'Gói lãng mạn hoàn hảo cho các cặp đôi với giảm giá 35%. Phòng suite sang trọng với tầm nhìn tuyệt đẹp và các dịch vụ đặc biệt cho kỷ niệm của bạn.',
    features: [
      'Trang trí phòng lãng mạn với hoa hồng',
      'Rượu champagne và chocolate cao cấp',
      'Bữa tối lãng mạn cho 2 người',
      'Massage đôi 60 phút miễn phí',
      'Bữa sáng phục vụ tại phòng',
      'Tầm nhìn ra biển/thành phố',
    ],
    images: [
      'https://images.unsplash.com/photo-1648960456182-00643d5d20eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMHJlY2VwdGlvbiUyMGxvYmJ5fGVufDF8fHx8MTc2NzM3MDA0Nnww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1604161926875-bb58f9a0d81b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMHNwYSUyMHdlbGxuZXNzfGVufDF8fHx8MTc2NzI4NDI1OXww&ixlib=rb-4.1.0&q=80&w=1080',
    ],
  },
  {
    id: 3,
    name: 'Buy One Get One Free',
    slug: 'bogo-special',
    image: 'https://images.unsplash.com/photo-1604161926875-bb58f9a0d81b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMHNwYSUyMHdlbGxuZXNzfGVufDF8fHx8MTc2NzI4NDI1OXww&ixlib=rb-4.1.0&q=80&w=1080',
    originalPrice: 1198,
    price: 599,
    discount: 50,
    promoCode: 'BOGO50',
    size: '65 m²',
    guests: 3,
    description: 'Ưu đãi đặc biệt: Đặt 2 đêm chỉ trả tiền 1 đêm! Tiết kiệm 50% cho kỳ nghỉ của bạn với suite cao cấp và đầy đủ tiện nghi.',
    features: [
      'Tặng 1 đêm miễn phí khi đặt 2 đêm',
      'Phòng suite cao cấp',
      'Bữa sáng buffet miễn phí',
      'Sử dụng hồ bơi và gym miễn phí',
      'Miễn phí đưa đón sân bay',
      'Minibar miễn phí',
    ],
    images: [
      'https://images.unsplash.com/photo-1604161926875-bb58f9a0d81b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMHNwYSUyMHdlbGxuZXNzfGVufDF8fHx8MTc2NzI4NDI1OXww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1740711165973-7989bc31f0d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMHJlc3RhdXJhbnQlMjBkaW5pbmd8ZW58MXx8fHwxNzY3Mjg0MzMxfDA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
  },
];

export function RoomDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const room = specialOffers.find((r) => r.slug === slug);

  const [selectedImage, setSelectedImage] = useState(0);
  const [bookingData, setBookingData] = useState({
    checkIn: '',
    checkOut: '',
    guests: '2',
    promoCode: '',
    appliedDiscount: 0,
  });

  if (!room) {
    return (
      <div className="min-h-screen pt-32 pb-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl mb-4">Không tìm thấy phòng</h1>
          <button
            onClick={() => navigate('/')}
            className="bg-amber-600 text-white px-6 py-3 rounded-md hover:bg-amber-700"
          >
            Về trang chủ
          </button>
        </div>
      </div>
    );
  }

  const applyPromoCode = () => {
    if (bookingData.promoCode.toUpperCase() === room.promoCode) {
      setBookingData({ ...bookingData, appliedDiscount: room.discount });
      toast.success(`Áp dụng mã giảm giá thành công! Giảm ${room.discount}%`);
    } else {
      toast.error('Mã giảm giá không hợp lệ');
    }
  };

  const calculateTotal = () => {
    if (!bookingData.checkIn || !bookingData.checkOut) return 0;

    const start = new Date(bookingData.checkIn);
    const end = new Date(bookingData.checkOut);
    const nights = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));

    if (nights <= 0) return 0;

    const basePrice = room.price * nights;
    const discount = bookingData.appliedDiscount > 0 
      ? (basePrice * bookingData.appliedDiscount) / 100 
      : 0;

    return basePrice - discount;
  };

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();

    if (!bookingData.checkIn || !bookingData.checkOut) {
      toast.error('Vui lòng chọn ngày check-in và check-out');
      return;
    }

    const total = calculateTotal();
    toast.success(
      `Đặt phòng thành công! ${room.name} - ${calculateTotal() > 0 ? Math.ceil((new Date(bookingData.checkOut).getTime() - new Date(bookingData.checkIn).getTime()) / (1000 * 60 * 60 * 24)) : 0} đêm. Tổng: $${total}`
    );
  };

  const nights = bookingData.checkIn && bookingData.checkOut
    ? Math.ceil((new Date(bookingData.checkOut).getTime() - new Date(bookingData.checkIn).getTime()) / (1000 * 60 * 60 * 24))
    : 0;

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-4">
        {/* Back Button */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          Quay lại trang chủ
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Images & Info */}
          <div className="lg:col-span-2">
            {/* Main Image */}
            <div className="mb-4">
              <img
                src={room.images[selectedImage]}
                alt={room.name}
                className="w-full h-[500px] object-cover rounded-lg shadow-xl"
              />
            </div>

            {/* Thumbnail Images */}
            <div className="grid grid-cols-4 gap-4 mb-8">
              {room.images.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt={`View ${index + 1}`}
                  onClick={() => setSelectedImage(index)}
                  className={`h-24 object-cover rounded-lg cursor-pointer ${
                    selectedImage === index ? 'ring-4 ring-amber-500' : ''
                  }`}
                />
              ))}
            </div>

            {/* Room Info */}
            <div className="bg-white p-8 rounded-lg shadow-lg mb-8">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h1 className="text-4xl font-serif mb-2">{room.name}</h1>
                  <div className="flex items-center gap-4 text-gray-600">
                    <span>{room.size}</span>
                    <span>•</span>
                    <span>Tối đa {room.guests} khách</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-gray-400 line-through text-lg">${room.originalPrice}</div>
                  <div className="text-4xl text-amber-600">${room.price}</div>
                  <div className="text-sm text-gray-600">/đêm</div>
                  <div className="bg-red-500 text-white px-3 py-1 rounded-full text-sm mt-2 inline-block">
                    Giảm {room.discount}%
                  </div>
                </div>
              </div>

              <p className="text-gray-700 mb-6">{room.description}</p>

              {/* Promo Code Display */}
              <div className="bg-amber-50 border-2 border-dashed border-amber-400 p-4 rounded-lg mb-6">
                <div className="flex items-center gap-2 mb-2">
                  <Tag className="w-5 h-5 text-amber-600" />
                  <span className="font-semibold">Mã giảm giá đặc biệt:</span>
                </div>
                <div className="text-2xl font-mono text-amber-700 font-bold">
                  {room.promoCode}
                </div>
                <p className="text-sm text-gray-600 mt-2">
                  Sử dụng mã này khi đặt phòng để nhận thêm ưu đãi
                </p>
              </div>

              {/* Features */}
              <div>
                <h3 className="text-xl mb-4">Tiện ích bao gồm:</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {room.features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Booking Form */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-lg shadow-xl sticky top-32">
              <h2 className="text-2xl font-serif mb-6">Đặt Phòng Ngay</h2>

              <form onSubmit={handleBooking} className="space-y-4">
                {/* Check-in */}
                <div>
                  <label className="block text-sm mb-2">Check-In</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="date"
                      value={bookingData.checkIn}
                      onChange={(e) => setBookingData({ ...bookingData, checkIn: e.target.value })}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
                      required
                    />
                  </div>
                </div>

                {/* Check-out */}
                <div>
                  <label className="block text-sm mb-2">Check-Out</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="date"
                      value={bookingData.checkOut}
                      onChange={(e) => setBookingData({ ...bookingData, checkOut: e.target.value })}
                      min={bookingData.checkIn || new Date().toISOString().split('T')[0]}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
                      required
                    />
                  </div>
                </div>

                {/* Guests */}
                <div>
                  <label className="block text-sm mb-2">Số khách</label>
                  <div className="relative">
                    <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <select
                      value={bookingData.guests}
                      onChange={(e) => setBookingData({ ...bookingData, guests: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 appearance-none"
                    >
                      {Array.from({ length: room.guests }, (_, i) => i + 1).map((num) => (
                        <option key={num} value={num}>
                          {num} {num === 1 ? 'khách' : 'khách'}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Promo Code */}
                <div>
                  <label className="block text-sm mb-2">Mã giảm giá</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={bookingData.promoCode}
                      onChange={(e) => setBookingData({ ...bookingData, promoCode: e.target.value })}
                      placeholder="Nhập mã giảm giá"
                      className="flex-1 px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                    <button
                      type="button"
                      onClick={applyPromoCode}
                      className="bg-gray-200 px-4 py-3 rounded-md hover:bg-gray-300 transition"
                    >
                      Áp dụng
                    </button>
                  </div>
                  {bookingData.appliedDiscount > 0 && (
                    <p className="text-green-600 text-sm mt-2">
                      ✓ Giảm giá {bookingData.appliedDiscount}% đã được áp dụng
                    </p>
                  )}
                </div>

                {/* Price Summary */}
                {nights > 0 && (
                  <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>${room.price} x {nights} đêm</span>
                      <span>${room.price * nights}</span>
                    </div>
                    {bookingData.appliedDiscount > 0 && (
                      <div className="flex justify-between text-sm text-green-600">
                        <span>Giảm giá {bookingData.appliedDiscount}%</span>
                        <span>-${((room.price * nights * bookingData.appliedDiscount) / 100).toFixed(2)}</span>
                      </div>
                    )}
                    <div className="border-t pt-2 flex justify-between">
                      <span>Tổng cộng</span>
                      <span className="text-xl text-amber-600">${calculateTotal()}</span>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full bg-amber-600 text-white py-4 px-6 rounded-md hover:bg-amber-700 transition"
                >
                  ĐẶT PHÒNG NGAY
                </button>
              </form>

              <p className="text-xs text-gray-500 text-center mt-4">
                Miễn phí hủy phòng trong vòng 24 giờ
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
