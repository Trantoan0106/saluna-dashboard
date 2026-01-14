import { useParams, useNavigate } from 'react-router-dom';
import { Calendar, User, ArrowLeft, Clock, Share2 } from 'lucide-react';
import { toast } from 'sonner';

const newsArticles = [
  {
    id: 1,
    slug: 'grand-opening-spa-wellness-center',
    title: 'Grand Opening of New Spa & Wellness Center',
    excerpt: 'We are thrilled to announce the opening of our state-of-the-art spa and wellness center...',
    content: `
      <p class="mb-4">Chúng tôi vô cùng vinh dự công bố khai trương Trung tâm Spa & Chăm sóc sức khỏe mới, được trang bị đầy đủ tiện nghi hiện đại nhất. Với diện tích hơn 2000m², trung tâm mang đến không gian thư giãn hoàn hảo cho khách hàng.</p>
      
      <h3 class="text-2xl font-semibold mb-3 mt-6">Các dịch vụ nổi bật:</h3>
      <ul class="list-disc list-inside mb-4 space-y-2">
        <li>Massage trị liệu chuyên sâu với đội ngũ chuyên gia quốc tế</li>
        <li>Liệu trình chăm sóc da mặt cao cấp sử dụng sản phẩm organic</li>
        <li>Phòng xông hơi Phần Lan và Thổ Nhĩ Kỳ</li>
        <li>Bể sục Jacuzzi với tầm nhìn panorama</li>
        <li>Phòng yoga và thiền định riêng biệt</li>
        <li>Phòng tập gym với trang thiết bị Technogym mới nhất</li>
      </ul>

      <h3 class="text-2xl font-semibold mb-3 mt-6">Ưu đãi khai trương:</h3>
      <p class="mb-4">Nhân dịp khai trương, chúng tôi dành tặng khách hàng ưu đãi đặc biệt:</p>
      <ul class="list-disc list-inside mb-4 space-y-2">
        <li>Giảm 40% cho gói liệu trình 5 buổi massage</li>
        <li>Miễn phí 1 buổi yoga/thiền định khi đăng ký gói thành viên</li>
        <li>Tặng voucher trị giá 100$ cho lần sử dụng tiếp theo</li>
      </ul>

      <p class="mb-4">Đội ngũ chuyên gia của chúng tôi đều được đào tạo bài bản tại các học viện hàng đầu thế giới, sẵn sàng mang đến trải nghiệm chăm sóc sức khỏe toàn diện nhất.</p>

      <p class="mb-4">Hãy đến và trải nghiệm không gian thư giãn đẳng cấp 5 sao ngay hôm nay!</p>
    `,
    image: 'https://images.unsplash.com/photo-1604161926875-bb58f9a0d81b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMHNwYSUyMHdlbGxuZXNzfGVufDF8fHx8MTc2NzI4NDI1OXww&ixlib=rb-4.1.0&q=80&w=1080',
    date: 'December 15, 2025',
    author: 'Hotel Manager',
    category: 'News',
    readTime: '5 phút',
  },
  {
    id: 2,
    slug: 'holiday-season-packages',
    title: 'Special Holiday Season Packages Available Now',
    excerpt: 'Book your holiday getaway with our exclusive seasonal packages offering up to 30% discount...',
    content: `
      <p class="mb-4">Mùa lễ hội đang đến gần và chúng tôi đã chuẩn bị những gói ưu đãi đặc biệt dành riêng cho bạn và gia đình. Đây là cơ hội tuyệt vời để tận hưởng kỳ nghỉ trong mơ với mức giá ưu đãi nhất.</p>

      <h3 class="text-2xl font-semibold mb-3 mt-6">Gói Family Holiday - Giảm 30%</h3>
      <p class="mb-4">Dành cho gia đình 4-6 người, bao gồm:</p>
      <ul class="list-disc list-inside mb-4 space-y-2">
        <li>2 phòng connecting với trang trí Giáng Sinh đặc biệt</li>
        <li>Bữa sáng buffet với menu đặc biệt mùa lễ</li>
        <li>Hoạt động vui chơi cho trẻ em với ông già Noel</li>
        <li>Bữa tối gala Giáng Sinh tại nhà hàng cao cấp</li>
        <li>Voucher shopping trị giá $200</li>
      </ul>

      <h3 class="text-2xl font-semibold mb-3 mt-6">Gói Romantic Getaway - Giảm 25%</h3>
      <p class="mb-4">Hoàn hảo cho các cặp đôi muốn một kỳ nghỉ lãng mạn:</p>
      <ul class="list-disc list-inside mb-4 space-y-2">
        <li>Suite với tầm nhìn toàn cảnh thành phố</li>
        <li>Trang trí phòng lãng mạn với nến và hoa hồng</li>
        <li>Bữa tối candlelight 5 món tại Sky Bar</li>
        <li>Massage đôi 90 phút</li>
        <li>Champagne cao cấp và chocolate handmade</li>
      </ul>

      <h3 class="text-2xl font-semibold mb-3 mt-6">Điều kiện áp dụng:</h3>
      <ul class="list-disc list-inside mb-4 space-y-2">
        <li>Thời gian: Từ 20/12/2025 đến 10/01/2026</li>
        <li>Đặt trước tối thiểu 7 ngày</li>
        <li>Số lượng phòng có hạn</li>
        <li>Không áp dụng cùng các chương trình khác</li>
      </ul>

      <p class="mb-4">Liên hệ ngay bộ phận đặt phòng để nhận ưu đãi tốt nhất!</p>
    `,
    image: 'https://images.unsplash.com/photo-1731336478850-6bce7235e320?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMGJlZHJvb218ZW58MXx8fHwxNzY3MzcwMDQ1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    date: 'December 10, 2025',
    author: 'Marketing Team',
    category: 'Promotion',
    readTime: '4 phút',
  },
  {
    id: 3,
    slug: 'michelin-star-chef',
    title: 'Michelin-Star Chef Joins Our Restaurant',
    excerpt: 'We are proud to welcome renowned chef Jean-Pierre to lead our culinary team...',
    content: `
      <p class="mb-4">Với niềm tự hào vô cùng, chúng tôi xin giới thiệu Bếp Trưởng Jean-Pierre, người đã từng được trao tặng 2 sao Michelin, đến với đội ngũ ẩm thực của Hoteler. Đây là bước ngoặt mới đưa trải nghiệm ẩm thực tại khách sạn lên một tầm cao mới.</p>

      <h3 class="text-2xl font-semibold mb-3 mt-6">Về Bếp Trưởng Jean-Pierre:</h3>
      <p class="mb-4">Với hơn 25 năm kinh nghiệm trong ngành ẩm thực cao cấp, Bếp Trưởng Jean-Pierre đã làm việc tại nhiều nhà hàng danh tiếng trên thế giới:</p>
      <ul class="list-disc list-inside mb-4 space-y-2">
        <li>Bếp Trưởng điều hành tại Le Grand Restaurant, Paris (2 sao Michelin)</li>
        <li>Cố vấn ẩm thực cho các khách sạn 5 sao tại Monaco</li>
        <li>Giảng viên tại Học viện Ẩm thực Le Cordon Bleu</li>
        <li>Tác giả của 3 cuốn sách ẩm thực bestseller</li>
      </ul>

      <h3 class="text-2xl font-semibold mb-3 mt-6">Menu mới đặc biệt:</h3>
      <p class="mb-4">Bếp Trưởng Jean-Pierre đã thiết kế menu mới kết hợp tinh hoa ẩm thực Pháp với hương vị Á Đông:</p>
      <ul class="list-disc list-inside mb-4 space-y-2">
        <li>Menu Degustation 7 món với wine pairing</li>
        <li>Seasonal tasting menu thay đổi hàng tháng</li>
        <li>Sunday Brunch đặc biệt với live cooking station</li>
        <li>Private dining experience cho 8-12 người</li>
      </ul>

      <h3 class="text-2xl font-semibold mb-3 mt-6">Chương trình ra mắt:</h3>
      <p class="mb-4">Nhân dịp chào đón Bếp Trưởng, chúng tôi tổ chức:</p>
      <ul class="list-disc list-inside mb-4 space-y-2">
        <li>Bữa tối gala đặc biệt vào 28/12/2025</li>
        <li>Cooking class với Bếp Trưởng Jean-Pierre</li>
        <li>Meet & Greet session</li>
        <li>Giảm 20% cho tất cả menu trong tháng đầu</li>
      </ul>

      <p class="mb-4">Số chỗ có hạn - Đặt bàn ngay hôm nay!</p>
    `,
    image: 'https://images.unsplash.com/photo-1740711165973-7989bc31f0d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMHJlc3RhdXJhbnQlMjBkaW5pbmd8ZW58MXx8fHwxNzY3Mjg0MzMxfDA&ixlib=rb-4.1.0&q=80&w=1080',
    date: 'November 28, 2025',
    author: 'Food & Beverage',
    category: 'News',
    readTime: '6 phút',
  },
  {
    id: 4,
    slug: 'new-infinity-pool',
    title: 'New Infinity Pool Now Open',
    excerpt: 'Experience breathtaking city views from our new rooftop infinity pool...',
    content: `
      <p class="mb-4">Bể bơi vô cực mới của chúng tôi, nằm trên tầng thượng với tầm nhìn 360 độ ra toàn cảnh thành phố, đã chính thức khai trương. Đây là điểm đến lý tưởng để thư giãn và ngắm hoàng hôn tuyệt đẹp.</p>

      <h3 class="text-2xl font-semibold mb-3 mt-6">Đặc điểm nổi bật:</h3>
      <ul class="list-disc list-inside mb-4 space-y-2">
        <li>Bể bơi dài 25m với hệ thống lọc nước hiện đại</li>
        <li>Khu vực jacuzzi với 12 ghế massage nước</li>
        <li>Pool bar phục vụ cocktail và snacks cao cấp</li>
        <li>Ghế tắm nắng cao cấp với dù che</li>
        <li>Cabana riêng tư cho thuê theo giờ</li>
        <li>Khu vực pool party với DJ booth</li>
      </ul>

      <h3 class="text-2xl font-semibold mb-3 mt-6">Giờ hoạt động:</h3>
      <ul class="list-disc list-inside mb-4 space-y-2">
        <li>Thứ 2 - Thứ 6: 6:00 AM - 10:00 PM</li>
        <li>Thứ 7 - Chủ Nhật: 6:00 AM - 11:00 PM</li>
        <li>Happy Hour tại Pool Bar: 5:00 PM - 7:00 PM (Giảm 50% đồ uống)</li>
      </ul>

      <h3 class="text-2xl font-semibold mb-3 mt-6">Các hoạt động đặc biệt:</h3>
      <ul class="list-disc list-inside mb-4 space-y-2">
        <li>Aqua Yoga mỗi sáng Thứ 7 lúc 7:00 AM</li>
        <li>Pool Party mỗi tối Thứ 6 từ 7:00 PM</li>
        <li>Family Fun Day mỗi Chủ Nhật</li>
        <li>Sunset Photography Session</li>
      </ul>

      <h3 class="text-2xl font-semibold mb-3 mt-6">Ưu đãi khai trương:</h3>
      <p class="mb-4">Miễn phí sử dụng cho khách lưu trú trong tháng 12. Khách ngoài có thể mua day pass chỉ $50/người (bao gồm 2 ly welcome drink).</p>
    `,
    image: 'https://images.unsplash.com/photo-1661016631778-d9f53113d04f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvdXRkb29yJTIwaG90ZWwlMjBwb29sfGVufDF8fHx8MTc2NzM3MDA0Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    date: 'November 20, 2025',
    author: 'Facilities Team',
    category: 'Facilities',
    readTime: '4 phút',
  },
  {
    id: 5,
    slug: 'sustainability-initiative',
    title: 'Sustainability Initiative: Going Green',
    excerpt: 'Learn about our commitment to environmental sustainability and eco-friendly practices...',
    content: `
      <p class="mb-4">Hoteler tự hào công bố cam kết bảo vệ môi trường thông qua các sáng kiến bền vững. Chúng tôi tin rằng du lịch có trách nhiệm là tương lai của ngành khách sạn.</p>

      <h3 class="text-2xl font-semibold mb-3 mt-6">Các sáng kiến chính:</h3>
      
      <h4 class="text-xl font-semibold mb-2 mt-4">1. Năng lượng xanh:</h4>
      <ul class="list-disc list-inside mb-4 space-y-2">
        <li>100% năng lượng từ nguồn tái tạo</li>
        <li>Hệ thống điện mặt trời trên mái khách sạn</li>
        <li>Đèn LED tiết kiệm năng lượng toàn bộ khách sạn</li>
        <li>Hệ thống điều hòa thông minh tiết kiệm 40% điện năng</li>
      </ul>

      <h4 class="text-xl font-semibold mb-2 mt-4">2. Giảm thiểu rác thải:</h4>
      <ul class="list-disc list-inside mb-4 space-y-2">
        <li>Loại bỏ hoàn toàn đồ nhựa dùng một lần</li>
        <li>Chương trình phân loại rác tái chế 100%</li>
        <li>Compost từ thực phẩm thừa cho vườn rau organic</li>
        <li>Amenities thân thiện môi trường</li>
      </ul>

      <h4 class="text-xl font-semibold mb-2 mt-4">3. Tiết kiệm nước:</h4>
      <ul class="list-disc list-inside mb-4 space-y-2">
        <li>Hệ thống thu gom nước mưa</li>
        <li>Vòi sen và vòi nước tiết kiệm nước</li>
        <li>Hệ thống tưới cây tự động thông minh</li>
        <li>Xử lý và tái sử dụng nước thải</li>
      </ul>

      <h4 class="text-xl font-semibold mb-2 mt-4">4. Ẩm thực bền vững:</h4>
      <ul class="list-disc list-inside mb-4 space-y-2">
        <li>Nguyên liệu organic từ nông trại địa phương</li>
        <li>Menu mùa giảm carbon footprint</li>
        <li>Vườn rau hữu cơ trên sân thượng</li>
        <li>Zero food waste policy</li>
      </ul>

      <h3 class="text-2xl font-semibold mb-3 mt-6">Chứng nhận:</h3>
      <ul class="list-disc list-inside mb-4 space-y-2">
        <li>Green Key International Certification</li>
        <li>EarthCheck Silver Certified</li>
        <li>LEED Gold Standard</li>
      </ul>

      <p class="mb-4">Cùng chúng tôi bảo vệ hành tinh xanh cho thế hệ tương lai!</p>
    `,
    image: 'https://images.unsplash.com/photo-1648960456182-00643d5d20eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMHJlY2VwdGlvbiUyMGxvYmJ5fGVufDF8fHx8MTc2NzM3MDA0Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    date: 'November 15, 2025',
    author: 'Management',
    category: 'News',
    readTime: '7 phút',
  },
  {
    id: 6,
    slug: 'wedding-packages',
    title: 'Wedding Packages: Make Your Day Special',
    excerpt: 'Our new wedding packages include everything you need for your perfect celebration...',
    content: `
      <p class="mb-4">Biến ngày trọng đại của bạn thành hiện thực với các gói tiệc cưới đẳng cấp tại Hoteler. Chúng tôi cam kết mang đến một đám cưới hoàn hảo vượt mọi mong đợi.</p>

      <h3 class="text-2xl font-semibold mb-3 mt-6">Gói Luxury Wedding:</h3>
      <p class="mb-4">Dành cho 200-300 khách mời</p>
      <ul class="list-disc list-inside mb-4 space-y-2">
        <li>Grand Ballroom với sức chứa 300 người</li>
        <li>Trang trí hoa tươi cao cấp theo theme</li>
        <li>Menu tiệc 8 món do Bếp Trưởng Michelin thiết kế</li>
        <li>Rượu vang cao cấp unlimited</li>
        <li>Wedding cake 5 tầng handmade</li>
        <li>Live band/DJ chuyên nghiệp</li>
        <li>Nhiếp ảnh & quay phim HD</li>
        <li>Suite Honeymoon 3 đêm miễn phí</li>
        <li>Spa couple massage</li>
        <li>Wedding planner riêng</li>
      </ul>

      <h3 class="text-2xl font-semibold mb-3 mt-6">Gói Garden Wedding:</h3>
      <p class="mb-4">Tiệc cưới ngoài trời lãng mạn cho 100-150 khách</p>
      <ul class="list-disc list-inside mb-4 space-y-2">
        <li>Sky Garden với view toàn cảnh thành phố</li>
        <li>Trang trí romantic với ánh촛 nến</li>
        <li>Menu BBQ & Seafood buffet cao cấp</li>
        <li>Bar cocktail và mocktail</li>
        <li>Acoustic band</li>
        <li>Chụp ảnh pre-wedding tại khách sạn</li>
        <li>Honeymoon suite 2 đêm</li>
        <li>Breakfast in bed</li>
      </ul>

      <h3 class="text-2xl font-semibold mb-3 mt-6">Gói Intimate Wedding:</h3>
      <p class="mb-4">Tiệc nhỏ ấm cúng cho 30-50 khách</p>
      <ul class="list-disc list-inside mb-4 space-y-2">
        <li>Private dining room sang trọng</li>
        <li>Menu tùy chỉnh theo yêu cầu</li>
        <li>Rượu champagne cao cấp</li>
        <li>Trang trí hoa tươi tinh tế</li>
        <li>Pianist biểu diễn trực tiếp</li>
        <li>Honeymoon suite 1 đêm</li>
      </ul>

      <h3 class="text-2xl font-semibold mb-3 mt-6">Dịch vụ bổ sung:</h3>
      <ul class="list-disc list-inside mb-4 space-y-2">
        <li>Makeup & hairstyling cho cô dâu</li>
        <li>Photo booth với props</li>
        <li>Live streaming cho khách ở xa</li>
        <li>Fireworks display</li>
        <li>Candy bar & dessert table</li>
        <li>Kids corner cho trẻ em</li>
      </ul>

      <h3 class="text-2xl font-semibold mb-3 mt-6">Ưu đãi đặc biệt 2026:</h3>
      <p class="mb-4">Đặt tiệc cưới trong Q1/2026 nhận ưu đãi:</p>
      <ul class="list-disc list-inside mb-4 space-y-2">
        <li>Giảm 15% tổng chi phí</li>
        <li>Upgrade suite miễn phí</li>
        <li>Tặng 1 đêm anniversary dinner</li>
        <li>Miễn phí tiệc thử món</li>
      </ul>

      <p class="mb-4">Liên hệ Wedding Coordinator để tư vấn chi tiết và xem venue!</p>
    `,
    image: 'https://images.unsplash.com/photo-1723465308831-29da05e011f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMGV4dGVyaW9yfGVufDF8fHx8MTc2NzMxNTk0MHww&ixlib=rb-4.1.0&q=80&w=1080',
    date: 'November 5, 2025',
    author: 'Events Team',
    category: 'Events',
    readTime: '8 phút',
  },
];

export function NewsDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const article = newsArticles.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="min-h-screen pt-32 pb-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl mb-4">Không tìm thấy bài viết</h1>
          <button
            onClick={() => navigate('/news')}
            className="bg-amber-600 text-white px-6 py-3 rounded-md hover:bg-amber-700"
          >
            Về trang tin tức
          </button>
        </div>
      </div>
    );
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: article.title,
        text: article.excerpt,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Đã copy link bài viết!');
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <button
            onClick={() => navigate('/news')}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
          >
            <ArrowLeft className="w-5 h-5" />
            Quay lại tin tức
          </button>

          {/* Article Header */}
          <div className="mb-8">
            <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
              <span className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full">
                {article.category}
              </span>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{article.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{article.readTime} đọc</span>
              </div>
            </div>

            <h1 className="text-4xl md:text-5xl font-serif mb-4">{article.title}</h1>

            <div className="flex items-center justify-between border-b pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center text-white">
                  <User className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-semibold">{article.author}</div>
                  <div className="text-sm text-gray-600">{article.date}</div>
                </div>
              </div>

              <button
                onClick={handleShare}
                className="flex items-center gap-2 text-gray-600 hover:text-amber-600 transition"
              >
                <Share2 className="w-5 h-5" />
                <span className="hidden md:inline">Chia sẻ</span>
              </button>
            </div>
          </div>

          {/* Featured Image */}
          <div className="mb-8">
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-[500px] object-cover rounded-lg shadow-xl"
            />
          </div>

          {/* Article Content */}
          <div className="prose prose-lg max-w-none">
            <div
              className="article-content"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />
          </div>

          {/* Related Articles */}
          <div className="mt-16 pt-8 border-t">
            <h3 className="text-2xl font-serif mb-6">Tin tức liên quan</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {newsArticles
                .filter((a) => a.id !== article.id)
                .slice(0, 3)
                .map((related) => (
                  <div
                    key={related.id}
                    onClick={() => navigate(`/news/${related.slug}`)}
                    className="cursor-pointer group"
                  >
                    <img
                      src={related.image}
                      alt={related.title}
                      className="w-full h-48 object-cover rounded-lg mb-3 group-hover:opacity-75 transition"
                    />
                    <h4 className="group-hover:text-amber-600 transition">
                      {related.title}
                    </h4>
                    <p className="text-sm text-gray-600 mt-1">{related.date}</p>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
