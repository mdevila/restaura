import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card } from '@/components/ui/card'
import { useToast } from '@/components/ui/toast'
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
}

export default function Contact() {
  const { toast } = useToast()
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    const e: Record<string, string> = {}
    if (!formData.name.trim()) e.name = 'Name is required'
    if (!formData.email.trim()) e.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) e.email = 'Invalid email'
    if (!formData.message.trim()) e.message = 'Message is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (ev: FormEvent) => {
    ev.preventDefault()
    if (!validate()) return

    toast({
      title: 'Message Sent!',
      description: 'Thank you for reaching out. We\'ll get back to you within 24 hours.',
      variant: 'success',
    })
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }))
  }

  return (
    <div className="pt-18">
      {/* Hero */}
      <section className="relative py-20 bg-stone-900">
        <div className="absolute inset-0">
          <img src="/images/ribs-rice.png" alt="" className="w-full h-full object-cover opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-b from-stone-950/60 to-stone-900" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
          <span className="text-amber-500 font-semibold text-sm uppercase tracking-wider">Get in Touch</span>
          <h1 className="text-5xl md:text-6xl font-black text-white mt-2 mb-4">Contact Us</h1>
          <p className="text-stone-400 text-lg max-w-2xl mx-auto">
            Have questions, feedback, or want to plan an event? We'd love to hear from you.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-stone-50 dark:bg-stone-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Contact Info Cards */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
          >
            {[
              { icon: MapPin, title: 'Address', info: "SM - Governor's Drv Overpass, Dasmariñas, Cavite" },
              { icon: Phone, title: 'Phone', info: '(02) 8123-4567' },
              { icon: Mail, title: 'Email', info: 'hello@scorchedsmokehouse.com' },
              { icon: Clock, title: 'Hours', info: 'Mon-Fri: 11AM-10PM\nSat-Sun: 10AM-11PM' },
            ].map(({ icon: Icon, title, info }) => (
              <motion.div key={title} variants={fadeUp}>
                <Card className="p-6 text-center h-full">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-amber-100 dark:bg-amber-900/30 rounded-xl mb-4">
                    <Icon className="h-6 w-6 text-amber-600 dark:text-amber-500" />
                  </div>
                  <h3 className="font-bold text-stone-900 dark:text-white mb-2">{title}</h3>
                  <p className="text-sm text-stone-500 dark:text-stone-400 whitespace-pre-line">{info}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-10">
            {/* Contact Form */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <Card className="p-8">
                <h2 className="text-2xl font-bold text-stone-900 dark:text-white mb-6">Send Us a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1.5">
                        Your Name *
                      </label>
                      <Input
                        id="contact-name"
                        placeholder="Juan Dela Cruz"
                        value={formData.name}
                        onChange={e => handleChange('name', e.target.value)}
                        aria-invalid={!!errors.name}
                      />
                      {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1.5">
                        Your Email *
                      </label>
                      <Input
                        id="contact-email"
                        type="email"
                        placeholder="juan@email.com"
                        value={formData.email}
                        onChange={e => handleChange('email', e.target.value)}
                        aria-invalid={!!errors.email}
                      />
                      {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                    </div>
                  </div>
                  <div>
                    <label htmlFor="contact-subject" className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1.5">
                      Subject
                    </label>
                    <Input
                      id="contact-subject"
                      placeholder="What's this about?"
                      value={formData.subject}
                      onChange={e => handleChange('subject', e.target.value)}
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-message" className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1.5">
                      Message *
                    </label>
                    <Textarea
                      id="contact-message"
                      placeholder="Tell us what you need..."
                      value={formData.message}
                      onChange={e => handleChange('message', e.target.value)}
                      aria-invalid={!!errors.message}
                    />
                    {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                  </div>
                  <Button type="submit" size="lg" className="w-full">
                    <Send className="h-4 w-4" /> Send Message
                  </Button>
                </form>
              </Card>
            </motion.div>

            {/* Map */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <Card className="overflow-hidden h-full min-h-[400px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3866.1722807935766!2d120.95579330000001!3d14.3014207!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3397d5e5e6041d01%3A0x69fdcce9d7054bce!2sScorched%20Smokehouse!5e0!3m2!1sen!2sph!4v1774609329089!5m2!1sen!2sph"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: '400px' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Scorched Smokehouse Location"
                />
              </Card>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
