import React, { useState } from 'react';
import { Star, Wifi, Car, Coffee, Waves, Filter } from 'lucide-react';

interface Hotel {
  id: number;
  name: string;
  location: string;
  image: string;
  rating: number;
  reviews: number;
  price: number;
  amenities: string[];
  featured: boolean;
}

const hotels: Hotel[] = [
  {
    id: 1,
    name: 'Ocean View Resort',
    location: 'Maldives',
    image: 'https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=800',
    rating: 4.9,
    reviews: 1284,
    price: 459,
    amenities: ['wifi', 'pool', 'parking', 'restaurant'],
    featured: true
  },
  {
    id: 2,
    name: 'Mountain Lodge Retreat',
    location: 'Swiss Alps',
    image: 'https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg?auto=compress&cs=tinysrgb&w=800',
    rating: 4.8,
    reviews: 956,
    price: 289,
    amenities: ['wifi', 'parking', 'restaurant'],
    featured: false
  },
  {
    id: 3,
    name: 'City Central Hotel',
    location: 'New York, USA',
    image: 'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800',
    rating: 4.6,
    reviews: 2156,
    price: 199,
    amenities: ['wifi', 'restaurant'],
    featured: false
  },
  {
    id: 4,
    name: 'Beachfront Paradise',
    location: 'Cancun, Mexico',
    image: 'https://images.pexels.com/photos/1134176/pexels-photo-1134176.jpeg?auto=compress&cs=tinysrgb&w=800',
    rating: 4.7,
    reviews: 1678,
    price: 329,
    amenities: ['wifi', 'pool', 'restaurant'],
    featured: true
  },
  {
    id: 5,
    name: 'Historic Boutique Inn',
    location: 'Prague, Czech Republic',
    image: 'https://images.pexels.com/photos/210604/pexels-photo-210604.jpeg?auto=compress&cs=tinysrgb&w=800',
    rating: 4.8,
    reviews: 743,
    price: 156,
    amenities: ['wifi', 'parking'],
    featured: false
  },
  {
    id: 6,
    name: 'Desert Luxury Resort',
    location: 'Dubai, UAE',
    image: 'https://images.pexels.com/photos/3225531/pexels-photo-3225531.jpeg?auto=compress&cs=tinysrgb&w=800',
    rating: 4.9,
    reviews: 892,
    price: 589,
    amenities: ['wifi', 'pool', 'parking', 'restaurant'],
    featured: true
  }
];

const amenityIcons = {
  wifi: Wifi,
  pool: Waves,
  parking: Car,
  restaurant: Coffee
};

const HotelListings: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'featured'>('all');
  const [priceRange, setPriceRange] = useState<'all' | 'budget' | 'mid' | 'luxury'>('all');

  const filteredHotels = hotels.filter(hotel => {
    const matchesFilter = filter === 'all' || (filter === 'featured' && hotel.featured);
    const matchesPrice = 
      priceRange === 'all' ||
      (priceRange === 'budget' && hotel.price < 200) ||
      (priceRange === 'mid' && hotel.price >= 200 && hotel.price < 400) ||
      (priceRange === 'luxury' && hotel.price >= 400);
    
    return matchesFilter && matchesPrice;
  });

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Premium Hotels & Resorts
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay in comfort and luxury at handpicked accommodations worldwide
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
          <div className="flex items-center space-x-2">
            <Filter className="w-5 h-5 text-gray-500" />
            <span className="text-gray-700 font-medium">Filter by:</span>
          </div>
          
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as 'all' | 'featured')}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
          >
            <option value="all">All Hotels</option>
            <option value="featured">Featured Only</option>
          </select>

          <select
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value as 'all' | 'budget' | 'mid' | 'luxury')}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
          >
            <option value="all">All Prices</option>
            <option value="budget">Budget (Under $200)</option>
            <option value="mid">Mid-Range ($200-$400)</option>
            <option value="luxury">Luxury ($400+)</option>
          </select>
        </div>

        {/* Hotels Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredHotels.map((hotel) => (
            <div
              key={hotel.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer border border-gray-100"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={hotel.image}
                  alt={hotel.name}
                  className="w-full h-56 object-cover hover:scale-105 transition-transform duration-300"
                />
                {hotel.featured && (
                  <div className="absolute top-4 left-4 bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    Featured
                  </div>
                )}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center space-x-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span className="text-sm font-semibold text-gray-800">{hotel.rating}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="mb-3">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{hotel.name}</h3>
                  <p className="text-gray-500">{hotel.location}</p>
                </div>

                {/* Rating & Reviews */}
                <div className="flex items-center space-x-2 mb-4">
                  <div className="flex items-center">
                    {[1,2,3,4,5].map((star) => (
                      <Star
                        key={star}
                        className={`w-4 h-4 ${
                          star <= Math.floor(hotel.rating) 
                            ? 'text-yellow-400 fill-current' 
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">({hotel.reviews} reviews)</span>
                </div>

                {/* Amenities */}
                <div className="flex items-center space-x-3 mb-4">
                  {hotel.amenities.map((amenity) => {
                    const IconComponent = amenityIcons[amenity as keyof typeof amenityIcons];
                    return IconComponent ? (
                      <IconComponent key={amenity} className="w-5 h-5 text-gray-400" />
                    ) : null;
                  })}
                </div>

                {/* Price & Book Button */}
                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold text-sky-600">
                    ${hotel.price}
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

        {/* Load More */}
        <div className="text-center mt-12">
          <button className="bg-gray-100 text-gray-700 px-8 py-3 rounded-full hover:bg-gray-200 transition-colors font-medium border border-gray-200">
            Load More Hotels
          </button>
        </div>
      </div>
    </section>
  );
};

export default HotelListings;