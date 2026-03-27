import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Star, ChevronLeft, ChevronRight, UtensilsCrossed, Clock, Award } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { menuItems } from '@/data/menu'
import { testimonials } from '@/data/testimonials'
import { useState } from 'react'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
}

export default function Home() {
  const featured = menuItems.filter(item => item.featured)
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const nextTestimonial = () =>
    setCurrentTestimonial(prev => (prev + 1) % testimonials.length)
  const prevTestimonial = () =>
    setCurrentTestimonial(prev => (prev - 1 + testimonials.length) % testimonials.length)

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src="/images/platter.png"
            alt="Scorched Smokehouse food spread"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-stone-950/80 via-stone-950/60 to-stone-950/90" />
        </div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="relative z-10 text-center px-4 max-w-4xl mx-auto"
        >
          <motion.div variants={fadeUp} className="mb-4">
            <span className="inline-block px-4 py-1.5 rounded-full bg-amber-600/20 border border-amber-600/30 text-amber-400 text-xs font-semibold tracking-wider uppercase">
              Authentic Smokehouse
            </span>
          </motion.div>
          <motion.h1
            variants={fadeUp}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white mb-6 leading-[0.9] tracking-tight"
          >
            FIRE.
            <br />
            <span className="text-amber-500">SMOKE.</span>
            <br />
            FLAVOR.
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="text-lg sm:text-xl text-stone-300 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Slow-smoked meats perfected over hours. Bold flavors that
            ignite your senses. Welcome to Scorched Smokehouse.
          </motion.p>
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/menu">
              <Button size="lg" className="text-base">
                View Menu <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Link to="/reservation">
              <Button size="lg" variant="outline" className="text-base border-white text-white hover:bg-white hover:text-stone-900 dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-stone-900">
                Book a Table
              </Button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-6 h-10 rounded-full border-2 border-white/30 flex justify-center pt-2"
          >
            <div className="w-1 h-2 bg-white/60 rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* Features Strip */}
      <section className="bg-amber-600 dark:bg-amber-700">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            {[
              { icon: UtensilsCrossed, title: 'Authentic BBQ', desc: 'Real wood-smoked meats' },
              { icon: Clock, title: 'Slow Smoked', desc: 'Up to 14 hours of smoking' },
              { icon: Award, title: 'Premium Cuts', desc: 'USDA-grade beef & pork' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex items-center justify-center gap-3 text-white">
                <Icon className="h-8 w-8 shrink-0" />
                <div className="text-left">
                  <p className="font-bold">{title}</p>
                  <p className="text-sm text-amber-100">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Dishes */}
      <section className="py-20 bg-stone-50 dark:bg-stone-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={stagger}
            className="text-center mb-14"
          >
            <motion.span variants={fadeUp} className="text-amber-600 dark:text-amber-500 font-semibold text-sm uppercase tracking-wider">
              Our Specialties
            </motion.span>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-black text-stone-900 dark:text-white mt-2">
              Featured Dishes
            </motion.h2>
            <motion.p variants={fadeUp} className="text-stone-500 dark:text-stone-400 mt-4 max-w-2xl mx-auto">
              Hand-picked favorites from our smokehouse kitchen, slow-cooked to perfection.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {featured.map(item => (
              <motion.div key={item.id} variants={fadeUp}>
                <Card className="group overflow-hidden hover:shadow-xl transition-shadow duration-300 h-full">
                  <div className="relative overflow-hidden aspect-square">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <span className="absolute top-3 right-3 bg-amber-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                      ₱{item.price}
                    </span>
                  </div>
                  <CardContent className="p-5">
                    <h3 className="font-bold text-stone-900 dark:text-white mb-1">{item.name}</h3>
                    <p className="text-sm text-stone-500 dark:text-stone-400 line-clamp-2">{item.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          <div className="text-center mt-10">
            <Link to="/menu">
              <Button variant="outline" size="lg">
                View Full Menu <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white dark:bg-stone-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-14"
          >
            <motion.span variants={fadeUp} className="text-amber-600 dark:text-amber-500 font-semibold text-sm uppercase tracking-wider">
              Testimonials
            </motion.span>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-black text-stone-900 dark:text-white mt-2">
              What Our Guests Say
            </motion.h2>
          </motion.div>

          <div className="relative">
            <motion.div
              key={currentTestimonial}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
            >
              <Card className="p-8 md:p-12 text-center">
                <div className="flex justify-center gap-1 mb-6">
                  {Array.from({ length: testimonials[currentTestimonial].rating }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-amber-500 text-amber-500" />
                  ))}
                </div>
                <blockquote className="text-lg md:text-xl text-stone-700 dark:text-stone-300 italic leading-relaxed mb-6">
                  "{testimonials[currentTestimonial].text}"
                </blockquote>
                <div>
                  <p className="font-bold text-stone-900 dark:text-white">
                    {testimonials[currentTestimonial].name}
                  </p>
                  <p className="text-sm text-stone-500 dark:text-stone-400">
                    {testimonials[currentTestimonial].date}
                  </p>
                </div>
              </Card>
            </motion.div>

            <div className="flex justify-center gap-3 mt-6">
              <Button variant="outline" size="icon" onClick={prevTestimonial} aria-label="Previous testimonial">
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <div className="flex items-center gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentTestimonial(i)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      i === currentTestimonial ? 'w-6 bg-amber-600' : 'w-2 bg-stone-300 dark:bg-stone-600'
                    }`}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>
              <Button variant="outline" size="icon" onClick={nextTestimonial} aria-label="Next testimonial">
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/ribs.png" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-stone-950/85" />
        </div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="relative z-10 max-w-3xl mx-auto text-center px-4"
        >
          <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-black text-white mb-6">
            Ready to Experience the <span className="text-amber-500">Smoke?</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-lg text-stone-300 mb-10">
            Reserve your table now and enjoy an unforgettable smokehouse dining experience with family and friends.
          </motion.p>
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/reservation">
              <Button size="lg" className="text-base">
                Reserve a Table <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="text-base border-white text-white hover:bg-white hover:text-stone-900 dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-stone-900">
                Contact Us
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </div>
  )
}
