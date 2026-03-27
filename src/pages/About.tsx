import { motion } from 'framer-motion'
import { Flame, Heart, Users } from 'lucide-react'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
}

const galleryImages = [
  { src: '/images/brisket.png', alt: 'Smoked Beef Brisket' },
  { src: '/images/ribs.png', alt: 'BBQ Ribs' },
  { src: '/images/pesto-pasta.png', alt: 'Pesto Pasta' },
  { src: '/images/sandwich.png', alt: 'Grilled Sandwich' },
  { src: '/images/ribs-rice.png', alt: 'Ribs with Java Rice' },
  { src: '/images/platter.png', alt: 'Smokehouse Platter' },
  { src: '/images/caesar-salad.png', alt: 'Caesar Salad' },
  { src: '/images/spaghetti.png', alt: 'Cheese Spaghetti' },
]

export default function About() {
  return (
    <div className="pt-18">
      {/* Hero */}
      <section className="relative py-20 bg-stone-900">
        <div className="absolute inset-0">
          <img src="/images/groufie-meal.png" alt="" className="w-full h-full object-cover opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-b from-stone-950/60 to-stone-900" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
          <span className="text-amber-500 font-semibold text-sm uppercase tracking-wider">Our Story</span>
          <h1 className="text-5xl md:text-6xl font-black text-white mt-2 mb-4">About Us</h1>
          <p className="text-stone-400 text-lg max-w-2xl mx-auto">
            Born from a passion for fire and flavor, Scorched Smokehouse brings authentic BBQ to every plate.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white dark:bg-stone-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
            >
              <motion.span variants={fadeUp} className="text-amber-600 dark:text-amber-500 font-semibold text-sm uppercase tracking-wider">
                Our Beginning
              </motion.span>
              <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-black text-stone-900 dark:text-white mt-2 mb-6">
                A Love Affair <br />with <span className="text-amber-600 dark:text-amber-500">Smoke & Fire</span>
              </motion.h2>
              <motion.div variants={fadeUp} className="space-y-4 text-stone-600 dark:text-stone-400 leading-relaxed">
                <p>
                  Scorched Smokehouse was born from a simple belief: that great BBQ is an art form. What started as backyard cookouts with friends and family grew into a full-fledged passion for the craft of smoking meat.
                </p>
                <p>
                  We source only the finest USDA-grade beef and premium pork, smoking each cut low and slow over real hardwood for up to 14 hours. Every bite tells a story of patience, dedication, and an unwavering commitment to flavor.
                </p>
                <p>
                  From our signature smoked brisket drizzled with house-made BBQ glaze to our fall-off-the-bone ribs, each dish is a testament to the art of smokehouse cooking. We've paired our meats with creative sides and comfort food favorites to create a menu that satisfies every craving.
                </p>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-4">
                <img
                  src="/images/brisket.png"
                  alt="Smoked brisket on wooden board"
                  className="rounded-2xl shadow-lg w-full aspect-square object-cover"
                />
                <img
                  src="/images/ribs.png"
                  alt="Glazed BBQ ribs"
                  className="rounded-2xl shadow-lg w-full aspect-square object-cover mt-8"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-amber-600 text-white p-6 rounded-2xl shadow-xl hidden lg:block">
                <p className="text-3xl font-black">5+</p>
                <p className="text-sm font-medium">Years of Smokin'</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-stone-50 dark:bg-stone-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-14"
          >
            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-black text-stone-900 dark:text-white">
              What Drives Us
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              {
                icon: Flame,
                title: 'Authentic Craft',
                desc: 'Every cut is smoked low and slow over real hardwood. No shortcuts, no compromises — just pure, authentic smokehouse flavor.',
              },
              {
                icon: Heart,
                title: 'Made with Love',
                desc: 'From our kitchen to your table, each dish is prepared with care. We treat every meal as if we\'re cooking for our own family.',
              },
              {
                icon: Users,
                title: 'Community First',
                desc: 'Scorched isn\'t just a restaurant — it\'s a gathering place. We bring people together over great food and unforgettable experiences.',
              },
            ].map(({ icon: Icon, title, desc }) => (
              <motion.div
                key={title}
                variants={fadeUp}
                className="bg-white dark:bg-stone-800 rounded-2xl p-8 text-center shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 bg-amber-100 dark:bg-amber-900/30 rounded-xl mb-5">
                  <Icon className="h-7 w-7 text-amber-600 dark:text-amber-500" />
                </div>
                <h3 className="text-xl font-bold text-stone-900 dark:text-white mb-3">{title}</h3>
                <p className="text-stone-500 dark:text-stone-400 leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Chef Section */}
      <section className="py-20 bg-white dark:bg-stone-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="order-2 lg:order-1"
            >
              <span className="text-amber-600 dark:text-amber-500 font-semibold text-sm uppercase tracking-wider">
                Meet the Pitmaster
              </span>
              <h2 className="text-4xl font-black text-stone-900 dark:text-white mt-2 mb-6">
                Chef Marco Rivera
              </h2>
              <div className="space-y-4 text-stone-600 dark:text-stone-400 leading-relaxed">
                <p>
                  With over 15 years in the culinary industry and a deep-rooted passion for BBQ, Chef Marco brings world-class technique to every dish at Scorched Smokehouse.
                </p>
                <p>
                  Trained in both traditional Filipino cuisine and American BBQ, he blends flavors and techniques from both worlds. His signature move? A proprietary dry rub and glaze that gives our smoked meats their distinctive Scorched flavor.
                </p>
                <p>
                  "I believe great BBQ is about respect — respect for the ingredients, the process, and the people you're feeding."
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="order-1 lg:order-2"
            >
              <img
                src="/images/brisket-2.png"
                alt="Chef Marco's signature smoked brisket"
                className="rounded-2xl shadow-xl w-full aspect-[4/3] object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 bg-stone-50 dark:bg-stone-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-14"
          >
            <motion.span variants={fadeUp} className="text-amber-600 dark:text-amber-500 font-semibold text-sm uppercase tracking-wider">
              Gallery
            </motion.span>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-black text-stone-900 dark:text-white mt-2">
              From Our Kitchen
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {galleryImages.map((img, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className={`overflow-hidden rounded-xl ${
                  i === 0 || i === 5 ? 'md:col-span-2 md:row-span-2' : ''
                }`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500 aspect-square"
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  )
}
