import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { menuItems, categories } from '@/data/menu'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
}

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [imageLoaded, setImageLoaded] = useState<Record<number, boolean>>({})

  const filtered = activeCategory === 'all'
    ? menuItems
    : menuItems.filter(item => item.category === activeCategory)

  return (
    <div className="pt-18">
      {/* Hero */}
      <section className="relative py-20 bg-stone-900">
        <div className="absolute inset-0">
          <img src="/images/brisket-2.png" alt="" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-b from-stone-950/60 to-stone-900" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
          <span className="text-amber-500 font-semibold text-sm uppercase tracking-wider">Explore</span>
          <h1 className="text-5xl md:text-6xl font-black text-white mt-2 mb-4">Our Menu</h1>
          <p className="text-stone-400 text-lg max-w-2xl mx-auto">
            From slow-smoked brisket to savory pasta, every dish is crafted with bold flavors and premium ingredients.
          </p>
        </div>
      </section>

      {/* Menu Content */}
      <section className="py-16 bg-stone-50 dark:bg-stone-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map(cat => (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  activeCategory === cat.value
                    ? 'bg-amber-600 text-white shadow-lg shadow-amber-600/25'
                    : 'bg-white dark:bg-stone-800 text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-700 border border-stone-200 dark:border-stone-700'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Menu Grid */}
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filtered.map(item => (
                <motion.div
                  key={item.id}
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  layout
                  transition={{ duration: 0.3 }}
                >
                  <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                    <div className="relative overflow-hidden aspect-[4/3]">
                      {!imageLoaded[item.id] && (
                        <Skeleton className="absolute inset-0" />
                      )}
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        onLoad={() => setImageLoaded(prev => ({ ...prev, [item.id]: true }))}
                        className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${
                          imageLoaded[item.id] ? 'opacity-100' : 'opacity-0'
                        }`}
                      />
                      <div className="absolute top-3 right-3 bg-amber-600 text-white text-sm font-bold px-3 py-1 rounded-full">
                        ₱{item.price}
                      </div>
                      {item.featured && (
                        <div className="absolute top-3 left-3 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-full uppercase">
                          Popular
                        </div>
                      )}
                    </div>
                    <CardContent className="p-5">
                      <span className="text-xs font-semibold text-amber-600 dark:text-amber-500 uppercase tracking-wider">
                        {categories.find(c => c.value === item.category)?.label}
                      </span>
                      <h3 className="text-lg font-bold text-stone-900 dark:text-white mt-1 mb-2">{item.name}</h3>
                      <p className="text-sm text-stone-500 dark:text-stone-400 leading-relaxed">{item.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filtered.length === 0 && (
            <p className="text-center text-stone-500 py-12">No items found in this category.</p>
          )}
        </div>
      </section>
    </div>
  )
}
