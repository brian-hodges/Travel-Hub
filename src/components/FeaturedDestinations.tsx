import React from 'react';
import { Star, MapPin } from 'lucide-react';

interface Destination {
  id: number;
  name: string;
  country: string;
  image: string;
  rating: number;
  price: number;
  description: string;
}

const destinations: Destination[] = [
  {
    id: 1,
    name: 'Bali',
    country: 'Indonesia',
    image: 'https://images.pexels.com/photos/2070485/pexels-photo-2070485.jpeg?auto=compress&cs=tinysrgb&w=800',
    rating: 4.8,
    price: 89,
    description: 'Tropical paradise with stunning beaches and rich culture'
  },
  {
    id: 2,
    name: 'Tokyo',
    country: 'Japan',
    image: 'https://images.pexels.com/photos/2614818/pexels-photo-2614818.jpeg?auto=compress&cs=tinysrgb&w=800',
    rating: 4.9,
    price: 156,
    description: 'Modern metropolis blending tradition with innovation'
  },
  {
    id: 3,
    name: 'Santorini',
    country: 'Greece',
    image: 'https://images.pexels.com/photos/1285625/pexels-photo-1285625.jpeg?auto=compress&cs=tinysrgb&w=800',
    rating: 4.7,
    price: 134,
    description: 'Iconic white buildings overlooking the Aegean Sea'
  },
  {
    id: 4,
    name: 'Paris',
    country: 'France',
    image: 'https://images.pexels.com/photos/739407/pexels-photo-739407.jpeg?auto=compress&cs=tinysrgb&w=800',
    rating: 4.6,
    price: 112,
    description: 'The city of love and timeless elegance'
  },
  {
    id: 5,
    name: 'Dubai',
    country: 'UAE',
    image: 'https://images.pexels.com/photos/1525041/pexels-photo-1525041.jpeg?auto=compress&cs=tinysrgb&w=800',
    rating: 4.8,
    price: 189,
    description: 'Luxury and adventure in the heart of the desert'
  },
  {
    id: 6,
    name: 'New York',
    country: 'USA',
    image: 'https://images.pexels.com/photos/290386/pexels-photo-290386.jpeg?auto=compress&cs=tinysrgb&w=800',
    rating: 4.5,
    price: 145,
    description: 'The city that never sleeps, full of endless possibilities'
  }
];

const FeaturedDestinations: React.FC = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Featured Destinations
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover the world's most captivating places, handpicked for unforgettable experiences
          </p>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((destination) => (
            <div
              key={destination.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer group"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={destination.image}
                  alt={destination.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center space-x-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span className="text-sm font-semibold text-gray-800">{destination.rating}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-2xl font-bold text-gray-900">{destination.name}</h3>
                  <div className="flex items-center text-gray-500">
                    <MapPin className="w-4 h-4 mr-1" />
                    <span className="text-sm">{destination.country}</span>
                  </div>
                </div>
                
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {destination.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold text-sky-600">
                    ${destination.price}
                    <span className="text-sm text-gray-500 font-normal">/night</span>
                  </div>
                  <button className="bg-sky-500 text-white px-6 py-2 rounded-full hover:bg-sky-600 transition-colors font-medium">
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="bg-gradient-to-r from-sky-500 to-blue-600 text-white px-8 py-3 rounded-full hover:from-sky-600 hover:to-blue-700 transition-all transform hover:scale-105 text-lg font-medium shadow-lg">
            View All Destinations
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedDestinations;