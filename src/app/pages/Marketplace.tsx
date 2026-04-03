import { useState } from 'react';
import { motion } from 'motion/react';
import { Search, ShoppingBag, Package, Users } from 'lucide-react';

const products = [
  { id: 1, name: 'Organic Seeds - Rice', seller: 'Green Farms Co.', price: 450, unit: 'kg', rating: 4.5, image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400' },
  { id: 2, name: 'NPK Fertilizer', seller: 'AgriSupply Ltd.', price: 850, unit: '50kg bag', rating: 4.8, image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400' },
  { id: 3, name: 'Drip Irrigation Kit', seller: 'WaterTech', price: 3500, unit: 'set', rating: 4.7, image: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?w=400' },
  { id: 4, name: 'Organic Pesticide', seller: 'BioFarm Solutions', price: 280, unit: 'liter', rating: 4.6, image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=400' },
  { id: 5, name: 'Wheat Seeds - Premium', seller: 'Golden Harvest', price: 520, unit: 'kg', rating: 4.9, image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=400' },
  { id: 6, name: 'Soil Test Kit', seller: 'FarmTest Pro', price: 650, unit: 'kit', rating: 4.4, image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400' },
];

export default function Marketplace() {
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState('all');

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-full max-w-screen-2xl mx-auto px-4 md:px-8 xl:px-12 py-6 lg:py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Marketplace</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Buy and sell seeds, fertilizers, and equipment
        </p>

        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        {/* Categories */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {['all', 'seeds', 'fertilizers', 'equipment', 'pesticides'].map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap ${
                category === cat
                  ? 'bg-emerald-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
              }`}
              whileTap={{ scale: 0.95 }}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </motion.button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 gap-4">
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg cursor-pointer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="relative h-32 bg-gray-200">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                  ⭐ {product.rating}
                </div>
              </div>
              <div className="p-3">
                <h3 className="font-medium text-gray-900 dark:text-white text-sm mb-1 line-clamp-2">
                  {product.name}
                </h3>
                <p className="text-xs text-gray-500 mb-2 flex items-center gap-1">
                  <Users className="w-3 h-3" />
                  {product.seller}
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-bold text-emerald-600">₹{product.price}</span>
                    <span className="text-xs text-gray-500">/{product.unit}</span>
                  </div>
                  <motion.button
                    className="w-8 h-8 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center"
                    whileTap={{ scale: 0.9 }}
                  >
                    <ShoppingBag className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Floating Sell Button */}
        <motion.button
          className="fixed bottom-24 right-6 w-14 h-14 bg-gradient-to-br from-amber-500 to-amber-600 text-white rounded-full shadow-2xl flex items-center justify-center"
          whileTap={{ scale: 0.9 }}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.3 }}
        >
          <Package className="w-6 h-6" />
        </motion.button>
      </motion.div>
    </div>
  );
}
