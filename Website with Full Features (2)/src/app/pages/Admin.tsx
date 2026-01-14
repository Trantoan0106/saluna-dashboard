import { useState } from 'react';
import { Plus, Edit, Trash2, Save, X } from 'lucide-react';
import { toast } from 'sonner';

interface Room {
  id: number;
  name: string;
  type: string;
  image: string;
  price: number;
  size: string;
  guests: number;
  features: string[];
}

const initialRooms: Room[] = [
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

export function Admin() {
  const [rooms, setRooms] = useState<Room[]>(initialRooms);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState<Room>({
    id: 0,
    name: '',
    type: 'Standard',
    image: '',
    price: 0,
    size: '',
    guests: 1,
    features: [],
  });

  const handleEdit = (room: Room) => {
    setEditingId(room.id);
    setFormData(room);
    setIsAdding(false);
  };

  const handleAdd = () => {
    const newId = Math.max(...rooms.map(r => r.id), 0) + 1;
    setFormData({
      id: newId,
      name: '',
      type: 'Standard',
      image: 'https://images.unsplash.com/photo-1731336478850-6bce7235e320?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMGJlZHJvb218ZW58MXx8fHwxNzY3MzcwMDQ1fDA&ixlib=rb-4.1.0&q=80&w=1080',
      price: 0,
      size: '',
      guests: 1,
      features: [],
    });
    setIsAdding(true);
    setEditingId(null);
  };

  const handleSave = () => {
    if (!formData.name || formData.price <= 0) {
      toast.error('Vui lòng điền đầy đủ thông tin');
      return;
    }

    if (isAdding) {
      setRooms([...rooms, formData]);
      toast.success('Đã thêm phòng mới!');
    } else {
      setRooms(rooms.map(r => r.id === formData.id ? formData : r));
      toast.success('Đã cập nhật thông tin phòng!');
    }

    setEditingId(null);
    setIsAdding(false);
  };

  const handleDelete = (id: number) => {
    if (window.confirm('Bạn có chắc muốn xóa phòng này?')) {
      setRooms(rooms.filter(r => r.id !== id));
      toast.success('Đã xóa phòng!');
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setIsAdding(false);
  };

  const addFeature = (feature: string) => {
    if (feature && !formData.features.includes(feature)) {
      setFormData({
        ...formData,
        features: [...formData.features, feature],
      });
    }
  };

  const removeFeature = (feature: string) => {
    setFormData({
      ...formData,
      features: formData.features.filter(f => f !== feature),
    });
  };

  return (
    <div className="min-h-screen pt-32 pb-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-serif mb-2">Quản Lý Phòng</h1>
            <p className="text-gray-600">Thêm, sửa, xóa thông tin phòng và giá</p>
          </div>
          <button
            onClick={handleAdd}
            className="bg-amber-600 text-white px-6 py-3 rounded-md hover:bg-amber-700 transition flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Thêm Phòng Mới
          </button>
        </div>

        {/* Add/Edit Form */}
        {(isAdding || editingId !== null) && (
          <div className="bg-white p-6 rounded-lg shadow-lg mb-8">
            <h2 className="text-2xl mb-6">
              {isAdding ? 'Thêm Phòng Mới' : 'Chỉnh Sửa Phòng'}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block mb-2">Tên Phòng</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 border rounded-md"
                  placeholder="Deluxe Room"
                />
              </div>

              <div>
                <label className="block mb-2">Loại Phòng</label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="w-full px-4 py-2 border rounded-md"
                >
                  <option value="Standard">Standard</option>
                  <option value="Suite">Suite</option>
                  <option value="Premium">Premium</option>
                </select>
              </div>

              <div>
                <label className="block mb-2">Giá (USD/đêm)</label>
                <input
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                  className="w-full px-4 py-2 border rounded-md"
                  placeholder="299"
                />
              </div>

              <div>
                <label className="block mb-2">Diện Tích</label>
                <input
                  type="text"
                  value={formData.size}
                  onChange={(e) => setFormData({ ...formData, size: e.target.value })}
                  className="w-full px-4 py-2 border rounded-md"
                  placeholder="35 m²"
                />
              </div>

              <div>
                <label className="block mb-2">Số Khách</label>
                <input
                  type="number"
                  value={formData.guests}
                  onChange={(e) => setFormData({ ...formData, guests: Number(e.target.value) })}
                  className="w-full px-4 py-2 border rounded-md"
                  min="1"
                  max="10"
                />
              </div>

              <div>
                <label className="block mb-2">URL Hình Ảnh</label>
                <input
                  type="text"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  className="w-full px-4 py-2 border rounded-md"
                  placeholder="https://..."
                />
              </div>

              <div className="md:col-span-2">
                <label className="block mb-2">Tiện Nghi</label>
                <div className="flex gap-2 mb-2">
                  {formData.features.map((feature, index) => (
                    <span
                      key={index}
                      className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm flex items-center gap-2"
                    >
                      {feature}
                      <button
                        onClick={() => removeFeature(feature)}
                        className="hover:text-red-600"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    id="newFeature"
                    className="flex-1 px-4 py-2 border rounded-md"
                    placeholder="Nhập tiện nghi (VD: Free WiFi)"
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        const input = e.target as HTMLInputElement;
                        addFeature(input.value);
                        input.value = '';
                      }
                    }}
                  />
                  <button
                    onClick={() => {
                      const input = document.getElementById('newFeature') as HTMLInputElement;
                      addFeature(input.value);
                      input.value = '';
                    }}
                    className="bg-gray-200 px-4 py-2 rounded-md hover:bg-gray-300"
                  >
                    Thêm
                  </button>
                </div>
              </div>
            </div>

            <div className="flex gap-4 mt-6">
              <button
                onClick={handleSave}
                className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 flex items-center gap-2"
              >
                <Save className="w-5 h-5" />
                Lưu
              </button>
              <button
                onClick={handleCancel}
                className="bg-gray-200 text-gray-700 px-6 py-2 rounded-md hover:bg-gray-300"
              >
                Hủy
              </button>
            </div>
          </div>
        )}

        {/* Rooms Table */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left">Hình Ảnh</th>
                  <th className="px-6 py-4 text-left">Tên Phòng</th>
                  <th className="px-6 py-4 text-left">Loại</th>
                  <th className="px-6 py-4 text-left">Giá</th>
                  <th className="px-6 py-4 text-left">Diện Tích</th>
                  <th className="px-6 py-4 text-left">Khách</th>
                  <th className="px-6 py-4 text-right">Thao Tác</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {rooms.map((room) => (
                  <tr key={room.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <img
                        src={room.image}
                        alt={room.name}
                        className="w-20 h-16 object-cover rounded"
                      />
                    </td>
                    <td className="px-6 py-4">{room.name}</td>
                    <td className="px-6 py-4">
                      <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">
                        {room.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-amber-600">${room.price}</td>
                    <td className="px-6 py-4">{room.size}</td>
                    <td className="px-6 py-4">{room.guests}</td>
                    <td className="px-6 py-4">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => handleEdit(room)}
                          className="text-blue-600 hover:text-blue-800 p-2"
                        >
                          <Edit className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => handleDelete(room.id)}
                          className="text-red-600 hover:text-red-800 p-2"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Export Code */}
        <div className="mt-8 bg-white p-6 rounded-lg shadow-lg">
          <h3 className="text-xl mb-4">Code để Copy</h3>
          <p className="text-sm text-gray-600 mb-4">
            Copy đoạn code dưới đây và thay thế vào file <code className="bg-gray-100 px-2 py-1 rounded">/src/app/pages/Rooms.tsx</code>
          </p>
          <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm">
{`const rooms = ${JSON.stringify(rooms, null, 2)};`}
          </pre>
        </div>
      </div>
    </div>
  );
}
