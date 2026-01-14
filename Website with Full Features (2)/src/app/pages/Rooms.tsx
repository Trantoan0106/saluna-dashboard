import { useState } from 'react';
import { Users, Maximize, Wifi, Coffee } from 'lucide-react';
import { toast } from 'sonner';

const rooms = [
  {
    id: 1,
    name: 'Deluxe Room',
    type: 'Standard',
    image: 'https://images.unsplash.com/photo-1731336478850-6bce7235e320?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMGJlZHJvb218ZW58MXx8fHwxNzY3MzcwMDQ1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    price: 299,
    size: '35 m²',
    guests: 2,
    features: ['Free WiFi', 'Breakfast', 'City View', 'Air Conditioning'],
  },
  {
    id: 2,
    name: 'Executive Suite',
    type: 'Suite',
    image: 'https://images.unsplash.com/photo-1648960456182-00643d5d20eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMHJlY2VwdGlvbiUyMGxvYmJ5fGVufDF8fHx8MTc2NzM3MDA0Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    price: 499,
    size: '55 m²',
    guests: 3,
    features: ['Free WiFi', 'Breakfast', 'Sea View', 'Living Room'],
  },
  {
    id: 3,
    name: 'Presidential Suite',
    type: 'Premium',
    image: 'https://images.unsplash.com/photo-1604161926875-bb58f9a0d81b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMHNwYSUyMHdlbGxuZXNzfGVufDF8fHx8MTc2NzI4NDI1OXww&ixlib=rb-4.1.0&q=80&w=1080',
    price: 899,
    size: '85 m²',
    guests: 4,
    features: ['Free WiFi', 'Breakfast', 'Panoramic View', 'Private Terrace'],
  },
  {
    id: 4,
    name: 'Family Room',
    type: 'Standard',
    image: 'https://images.unsplash.com/photo-1661016631778-d9f53113d04f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvdXRkb29yJTIwaG90ZWwlMjBwb29sfGVufDF8fHx8MTc2NzM3MDA0Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    price: 399,
    size: '45 m²',
    guests: 4,
    features: ['Free WiFi', 'Breakfast', 'Garden View', 'Extra Bed'],
  },
  {
    id: 5,
    name: 'Honeymoon Suite',
    type: 'Suite',
    image: 'https://images.unsplash.com/photo-1740711165973-7989bc31f0d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMHJlc3RhdXJhbnQlMjBkaW5pbmd8ZW58MXx8fHwxNzY3Mjg0MzMxfDA&ixlib=rb-4.1.0&q=80&w=1080',
    price: 699,
    size: '65 m²',
    guests: 2,
    features: ['Free WiFi', 'Breakfast', 'Romantic Setup', 'Jacuzzi'],
  },
  {
    id: 6,
    name: 'Business Suite',
    type: 'Premium',
    image: 'https://images.unsplash.com/photo-1723465308831-29da05e011f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMGV4dGVyaW9yfGVufDF8fHx8MTc2NzMxNTk0MHww&ixlib=rb-4.1.0&q=80&w=1080',
    price: 599,
    size: '50 m²',
    guests: 2,
    features: ['Free WiFi', 'Breakfast', 'Work Desk', 'Meeting Room'],
  },
];

export function Rooms() {
  const [filter, setFilter] = useState('All');
  const [selectedRoom, setSelectedRoom] = useState<number | null>(null);

  const filteredRooms = filter === 'All' ? rooms : rooms.filter((room) => room.type === filter);

  const handleBooking = (roomName: string, price: number) => {
    toast.success(`Đã chọn phòng ${roomName} - $${price}/đêm. Vui lòng hoàn tất đặt phòng ở trang chủ.`);
  };

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-serif mb-4">Rooms & Suites</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Choose from our selection of luxurious rooms and suites, each designed to provide
            maximum comfort and style.
          </p>
        </div>

        {/* Filter */}
        <div className="flex justify-center gap-4 mb-12">
          {['All', 'Standard', 'Suite', 'Premium'].map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-6 py-2 rounded-full transition ${
                filter === category
                  ? 'bg-amber-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Rooms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredRooms.map((room) => (
            <div
              key={room.id}
              className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow"
            >
              <div className="relative overflow-hidden">
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-64 object-cover hover:scale-110 transition duration-500"
                />
                <span className="absolute top-4 right-4 bg-amber-600 text-white px-3 py-1 rounded-full text-sm">
                  {room.type}
                </span>
              </div>

              <div className="p-6">
                <h3 className="text-2xl mb-2">{room.name}</h3>
                
                <div className="flex items-center gap-4 mb-4 text-gray-600 text-sm">
                  <div className="flex items-center gap-1">
                    <Maximize className="w-4 h-4" />
                    <span>{room.size}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>{room.guests} Guests</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {room.features.map((feature, index) => (
                    <span
                      key={index}
                      className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t">
                  <div>
                    <span className="text-3xl text-amber-600">${room.price}</span>
                    <span className="text-gray-600">/night</span>
                  </div>
                  <button
                    onClick={() => handleBooking(room.name, room.price)}
                    className="bg-black text-white px-6 py-2 rounded-md hover:bg-amber-600 transition"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
