import { Calendar, User, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const newsArticles = [
  {
    id: 1,
    slug: 'grand-opening-spa-wellness-center',
    title: 'Grand Opening of New Spa & Wellness Center',
    excerpt: 'We are thrilled to announce the opening of our state-of-the-art spa and wellness center...',
    image: 'https://images.unsplash.com/photo-1604161926875-bb58f9a0d81b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMHNwYSUyMHdlbGxuZXNzfGVufDF8fHx8MTc2NzI4NDI1OXww&ixlib=rb-4.1.0&q=80&w=1080',
    date: 'December 15, 2025',
    author: 'Hotel Manager',
    category: 'News',
  },
  {
    id: 2,
    slug: 'special-holiday-season-packages',
    title: 'Special Holiday Season Packages Available Now',
    excerpt: 'Book your holiday getaway with our exclusive seasonal packages offering up to 30% discount...',
    image: 'https://images.unsplash.com/photo-1731336478850-6bce7235e320?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMGJlZHJvb218ZW58MXx8fHwxNzY3MzcwMDQ1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    date: 'December 10, 2025',
    author: 'Marketing Team',
    category: 'Promotion',
  },
  {
    id: 3,
    slug: 'michelin-star-chef-joins-restaurant',
    title: 'Michelin-Star Chef Joins Our Restaurant',
    excerpt: 'We are proud to welcome renowned chef Jean-Pierre to lead our culinary team...',
    image: 'https://images.unsplash.com/photo-1740711165973-7989bc31f0d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMHJlc3RhdXJhbnQlMjBkaW5pbmd8ZW58MXx8fHwxNzY3Mjg0MzMxfDA&ixlib=rb-4.1.0&q=80&w=1080',
    date: 'November 28, 2025',
    author: 'Food & Beverage',
    category: 'News',
  },
  {
    id: 4,
    slug: 'new-infinity-pool-open',
    title: 'New Infinity Pool Now Open',
    excerpt: 'Experience breathtaking city views from our new rooftop infinity pool...',
    image: 'https://images.unsplash.com/photo-1661016631778-d9f53113d04f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvdXRkb29yJTIwaG90ZWwlMjBwb29sfGVufDF8fHx8MTc2NzM3MDA0Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    date: 'November 20, 2025',
    author: 'Facilities Team',
    category: 'Facilities',
  },
  {
    id: 5,
    slug: 'sustainability-initiative-going-green',
    title: 'Sustainability Initiative: Going Green',
    excerpt: 'Learn about our commitment to environmental sustainability and eco-friendly practices...',
    image: 'https://images.unsplash.com/photo-1648960456182-00643d5d20eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMHJlY2VwdGlvbiUyMGxvYmJ5fGVufDF8fHx8MTc2NzM3MDA0Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    date: 'November 15, 2025',
    author: 'Management',
    category: 'News',
  },
  {
    id: 6,
    slug: 'wedding-packages-make-day-special',
    title: 'Wedding Packages: Make Your Day Special',
    excerpt: 'Our new wedding packages include everything you need for your perfect celebration...',
    image: 'https://images.unsplash.com/photo-1723465308831-29da05e011f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMGV4dGVyaW9yfGVufDF8fHx8MTc2NzMxNTk0MHww&ixlib=rb-4.1.0&q=80&w=1080',
    date: 'November 5, 2025',
    author: 'Events Team',
    category: 'Events',
  },
];

export function News() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-serif mb-4">News & Events</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Stay updated with the latest news, events, and special offers from Hoteler
          </p>
        </div>

        {/* Featured Article */}
        <div className="mb-16">
          <div 
            className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center bg-white rounded-lg shadow-xl overflow-hidden cursor-pointer"
            onClick={() => navigate(`/news/${newsArticles[0].slug}`)}
          >
            <div className="relative h-96">
              <img
                src={newsArticles[0].image}
                alt={newsArticles[0].title}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-4 left-4 bg-amber-600 text-white px-4 py-2 rounded-full text-sm">
                Featured
              </span>
            </div>
            <div className="p-8">
              <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>{newsArticles[0].date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  <span>{newsArticles[0].author}</span>
                </div>
              </div>
              <h2 className="text-3xl font-serif mb-4">{newsArticles[0].title}</h2>
              <p className="text-gray-600 mb-6">{newsArticles[0].excerpt}</p>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(`/news/${newsArticles[0].slug}`);
                }}
                className="flex items-center gap-2 text-amber-600 hover:text-amber-700 transition"
              >
                Read More
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsArticles.slice(1).map((article) => (
            <article
              key={article.id}
              className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow cursor-pointer"
              onClick={() => navigate(`/news/${article.slug}`)}
            >
              <div className="relative overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-48 object-cover hover:scale-110 transition duration-500"
                />
                <span className="absolute top-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-xs">
                  {article.category}
                </span>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    <span>{article.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <User className="w-3 h-3" />
                    <span>{article.author}</span>
                  </div>
                </div>

                <h3 className="text-xl mb-3">{article.title}</h3>
                <p className="text-gray-600 mb-4 text-sm">{article.excerpt}</p>

                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/news/${article.slug}`);
                  }}
                  className="flex items-center gap-2 text-amber-600 hover:text-amber-700 transition text-sm"
                >
                  Read More
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Newsletter Subscription */}
        <div className="mt-16 bg-gradient-to-r from-amber-600 to-amber-700 rounded-lg p-12 text-center text-white">
          <h2 className="text-3xl font-serif mb-4">Subscribe to Our Newsletter</h2>
          <p className="mb-8 text-amber-100">
            Get the latest news, special offers, and updates delivered to your inbox
          </p>
          <form className="max-w-md mx-auto flex gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-md text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button
              type="submit"
              className="bg-black text-white px-8 py-3 rounded-md hover:bg-gray-900 transition"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}