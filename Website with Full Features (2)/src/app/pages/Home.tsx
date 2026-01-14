import { BookingForm } from "../components/BookingForm";
import {
  Star,
  Wifi,
  Car,
  Coffee,
  Utensils,
  Dumbbell,
  Waves,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const roomTypes = [
  {
    id: 1,
    name: "Family Discount",
    slug: "family-discount",
    image:
      "https://images.unsplash.com/photo-1731336478850-6bce7235e320?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMGJlZHJvb218ZW58MXx8fHwxNzY3MzcwMDQ1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    price: "$299",
  },
  {
    id: 2,
    name: "Couple Suite",
    slug: "couple-suite",
    image:
      "https://images.unsplash.com/photo-1648960456182-00643d5d20eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMHJlY2VwdGlvbiUyMGxvYmJ5fGVufDF8fHx8MTc2NzM3MDA0Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    price: "$399",
  },
  {
    id: 3,
    name: "For One Get One Free",
    slug: "bogo-special",
    image:
      "https://images.unsplash.com/photo-1604161926875-bb58f9a0d81b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMHNwYSUyMHdlbGxuZXNzfGVufDF8fHx8MTc2NzI4NDI1OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    price: "$599",
  },
];

const activities = [
  {
    id: 1,
    title: "The Best Lighting",
    description:
      "A luxurious hotel with world views, the coast, excellent food & top facilities. Ideal to stay relaxed and disconnected for a few days.",
    image:
      "https://images.unsplash.com/photo-1661016631778-d9f53113d04f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvdXRkb29yJTIwaG90ZWwlMjBwb29sfGVufDF8fHx8MTc2NzM3MDA0Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 2,
    title: "The Best Swimming",
    description:
      "Lorem ipsum is simply dummy text of the printing and industry.",
    image:
      "https://images.unsplash.com/photo-1740711165973-7989bc31f0d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMHJlc3RhdXJhbnQlMjBkaW5pbmd8ZW58MXx8fHwxNzY3Mjg0MzMxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
];

const services = [
  {
    icon: Wifi,
    title: "Free WiFi",
    description: "High-speed internet throughout",
  },
  { icon: Car, title: "Parking", description: "Complimentary valet parking" },
  {
    icon: Coffee,
    title: "Breakfast",
    description: "Daily buffet breakfast included",
  },
  {
    icon: Utensils,
    title: "Restaurant",
    description: "Fine dining experience",
  },
  { icon: Dumbbell, title: "Fitness", description: "24/7 gym access" },
  { icon: Waves, title: "Pool", description: "Infinity pool with city views" },
];

export function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1723465308831-29da05e011f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMGV4dGVyaW9yfGVufDF8fHx8MTc2NzMxNTk0MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`,
          }}
        >
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="relative z-10 text-center text-white px-4">
          <div className="flex justify-center mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 fill-amber-500 text-amber-500" />
            ))}
          </div>
          <h1 className="text-5xl md:text-7xl font-serif mb-6">
            Book Your Dream Hotel
            <br />
            With Saluna
          </h1>
          <p className="text-xl md:text-2xl mb-12 text-white/90">
            Experience Luxury Like Never Before
          </p>

          {/* Booking Form */}
          <div className="max-w-5xl mx-auto">
            <BookingForm />
          </div>
        </div>
      </section>

      {/* Special Offers */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif mb-4">
              Nhận ngay ưu đãi đặc biệt của chúng tôi
            </h2>
            <div className="w-20 h-1 bg-amber-500 mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {roomTypes.map((room) => (
              <div
                key={room.id}
                className="group relative overflow-hidden rounded-lg shadow-lg cursor-pointer"
                onClick={() => navigate(`/room/${room.slug}`)}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                  />
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                  <h3 className="text-white text-xl mb-2">{room.name}</h3>
                  <p className="text-amber-500 text-2xl">{room.price}/night</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Outdoor Activities */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-serif mb-6">
                Trải nghiệm hoạt động ngoài trời
              </h2>
              <p className="text-gray-600 mb-6">
                Bình minh rực rỡ mọc từ đường chân trời, nhuộm đỏ mặt biển,
                không khí trong lành mát mẻ.
                <br />
                Hoàng hôn lãng mạn buông xuống, bầu trời chuyển sắc cam - hồng -
                tím, phản chiếu lung linh trên mặt nước.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-amber-500/10 flex items-center justify-center">
                    <Star className="w-6 h-6 text-amber-500" />
                  </div>
                  <div>
                    <h4 className="mb-2">View triệu đô</h4>
                    <p className="text-gray-600 text-sm">
                      Một khách sạn sang trọng với tầm nhìn toàn cảnh biển, nơi
                      bạn có thể tạm thời tách biệt khỏi thế giới bên ngoài
                      trong vài ngày.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-amber-500/10 flex items-center justify-center">
                    <Waves className="w-6 h-6 text-amber-500" />
                  </div>
                  <div>
                    <h4 className="mb-2">Giải trí</h4>
                    <p className="text-gray-600 text-sm">
                      Cùng trải nghiệm nhiều hoạt động ngoài trời thú vị. Đem
                      lại cho bạn cảm giác hòa nhập thiên nhiên.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-amber-500/10 flex items-center justify-center">
                    <Utensils className="w-6 h-6 text-amber-500" />
                  </div>
                  <div>
                    <h4 className="mb-2">Ẩm thực Á Âu</h4>
                    <p className="text-gray-600 text-sm">
                      Chúng tôi đem lại cho du khách nhiều hương vị từ trong
                      nước đến ngoài nước.
                    </p>
                  </div>
                </div>
              </div>

              <button className="bg-amber-600 text-white px-8 py-3 rounded-md hover:bg-amber-700 transition">
                Khám phá thê<menu type="context"></menu>
              </button>
            </div>

            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                {activities.map((activity, index) => (
                  <div
                    key={activity.id}
                    className={`${
                      index === 0 ? "col-span-2" : ""
                    } relative overflow-hidden rounded-lg`}
                  >
                    <img
                      src={activity.image}
                      alt={activity.title}
                      className="w-full h-64 object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-amber-600 mb-2">Dịch Vụ Chăm Sóc Khách Hàng</p>
            <h2 className="text-4xl font-serif mb-4">
              Đặt phòng và thư giãn trong không gian sang trọng.
            </h2>
            <div className="w-20 h-1 bg-amber-500 mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition text-center"
              >
                <div className="w-16 h-16 mx-auto mb-4 bg-amber-500/10 rounded-full flex items-center justify-center">
                  <service.icon className="w-8 h-8 text-amber-600" />
                </div>
                <h3 className="text-xl mb-2">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
