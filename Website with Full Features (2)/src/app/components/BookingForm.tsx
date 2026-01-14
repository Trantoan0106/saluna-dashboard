import { useState, useRef } from "react";
import { Calendar, Users } from "lucide-react";
import { toast } from "sonner";

export function BookingForm() {
  const [formData, setFormData] = useState({
    checkIn: "",
    checkOut: "",
    guests: "2",
  });

  const checkInRef = useRef<HTMLInputElement>(null);
  const checkOutRef = useRef<HTMLInputElement>(null);

  const handleFocus = (ref: React.RefObject<HTMLInputElement>) => {
    if (ref.current) {
      ref.current.type = "date";
    }
  };

  const handleBlur = (
    ref: React.RefObject<HTMLInputElement>,
    value: string
  ) => {
    if (ref.current && !value) {
      ref.current.type = "text";
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.checkIn || !formData.checkOut) {
      toast.error("Vui lòng chọn ngày check-in và check-out");
      return;
    }

    toast.success(
      `Đặt phòng thành công! Check-in: ${formData.checkIn}, Check-out: ${formData.checkOut}, Số khách: ${formData.guests}`
    );

    setFormData({
      checkIn: "",
      checkOut: "",
      guests: "2",
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-lg shadow-2xl"
    >
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Check-in */}
        <div>
          <label className="block text-sm mb-2">Check-In</label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              ref={checkInRef}
              type="text"
              value={formData.checkIn}
              onChange={(e) =>
                setFormData({ ...formData, checkIn: e.target.value })
              }
              onFocus={() => handleFocus(checkInRef)}
              onBlur={() => {
                if (checkInRef.current && !checkInRef.current.value) {
                  checkInRef.current.type = "text";
                }
              }}
              placeholder="Chọn ngày nhận phòng"
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 text-black placeholder-gray-700"
            />
          </div>
        </div>

        {/* Check-out - tương tự */}
        <div>
          <label className="block text-sm mb-2">Check-Out</label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              ref={checkOutRef}
              type="text"
              value={formData.checkOut}
              onChange={(e) =>
                setFormData({ ...formData, checkOut: e.target.value })
              }
              onFocus={() => handleFocus(checkOutRef)}
              onBlur={() => {
                if (checkOutRef.current && !checkOutRef.current.value) {
                  checkOutRef.current.type = "text";
                }
              }}
              placeholder="Chọn ngày trả phòng"
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 text-black placeholder-gray-700"
            />
          </div>
        </div>
        {/* Guests */}
        <div>
          <label className="block text-sm mb-2">Số khách</label>
          <div className="relative">
            <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <select
              value={formData.guests}
              onChange={(e) =>
                setFormData({ ...formData, guests: e.target.value })
              }
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 appearance-none text-black bg-white"
            >
              {[1, 2, 3, 4, 5, 6].map((num) => (
                <option key={num} value={num}>
                  {num} {num === 1 ? "khách" : "khách"}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex items-end">
          <button
            type="submit"
            className="w-full bg-black text-white py-3 px-6 rounded-md hover:bg-amber-600 transition duration-300"
          >
            CHECK AVAILABILITY
          </button>
        </div>
      </div>
    </form>
  );
}
