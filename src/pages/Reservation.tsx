import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { useToast } from '@/components/ui/toast'
import { CalendarDays, Clock, Users, CheckCircle2 } from 'lucide-react'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

interface FormData {
  name: string
  email: string
  phone: string
  date: string
  time: string
  guests: string
  notes: string
}

interface FormErrors {
  [key: string]: string
}

export default function Reservation() {
  const { toast } = useToast()
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState<FormData>({
    name: '', email: '', phone: '', date: '', time: '', guests: '2', notes: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})

  const validate = (): boolean => {
    const newErrors: FormErrors = {}
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email format'
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required'
    if (!formData.date) newErrors.date = 'Date is required'
    if (!formData.time) newErrors.time = 'Time is required'
    if (!formData.guests || parseInt(formData.guests) < 1) newErrors.guests = 'At least 1 guest'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setSubmitted(true)
    toast({
      title: 'Reservation Confirmed!',
      description: `Table for ${formData.guests} on ${formData.date} at ${formData.time}. See you soon!`,
      variant: 'success',
    })
  }

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }))
  }

  if (submitted) {
    return (
      <div className="pt-18 min-h-screen bg-stone-50 dark:bg-stone-950 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md mx-auto text-center px-4"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 bg-emerald-100 dark:bg-emerald-900/30 rounded-full mb-6">
            <CheckCircle2 className="h-10 w-10 text-emerald-600" />
          </div>
          <h2 className="text-3xl font-black text-stone-900 dark:text-white mb-4">Reservation Confirmed!</h2>
          <p className="text-stone-500 dark:text-stone-400 mb-2">
            Thank you, <span className="font-semibold text-stone-900 dark:text-white">{formData.name}</span>.
          </p>
          <p className="text-stone-500 dark:text-stone-400 mb-8">
            We've reserved a table for <span className="font-semibold text-stone-900 dark:text-white">{formData.guests}</span> on{' '}
            <span className="font-semibold text-stone-900 dark:text-white">{formData.date}</span> at{' '}
            <span className="font-semibold text-stone-900 dark:text-white">{formData.time}</span>.
            A confirmation email will be sent to <span className="font-semibold text-amber-600">{formData.email}</span>.
          </p>
          <Button onClick={() => { setSubmitted(false); setFormData({ name: '', email: '', phone: '', date: '', time: '', guests: '2', notes: '' }) }}>
            Make Another Reservation
          </Button>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="pt-18">
      {/* Hero */}
      <section className="relative py-20 bg-stone-900">
        <div className="absolute inset-0">
          <img src="/images/platter.png" alt="" className="w-full h-full object-cover opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-b from-stone-950/60 to-stone-900" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
          <span className="text-amber-500 font-semibold text-sm uppercase tracking-wider">Reserve</span>
          <h1 className="text-5xl md:text-6xl font-black text-white mt-2 mb-4">Book a Table</h1>
          <p className="text-stone-400 text-lg max-w-2xl mx-auto">
            Secure your spot for an unforgettable smokehouse dining experience.
          </p>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-16 bg-stone-50 dark:bg-stone-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Info Cards */}
            <div className="space-y-6">
              {[
                { icon: CalendarDays, title: 'Open Daily', desc: 'Mon-Fri: 11AM-10PM\nSat-Sun: 10AM-11PM' },
                { icon: Users, title: 'Group Dining', desc: 'We accommodate parties of up to 30 guests. Contact us for large group reservations.' },
                { icon: Clock, title: 'Quick Response', desc: 'We confirm reservations within 1 hour during business hours.' },
              ].map(({ icon: Icon, title, desc }) => (
                <motion.div
                  key={title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                >
                  <Card className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-amber-100 dark:bg-amber-900/30 rounded-xl shrink-0">
                        <Icon className="h-6 w-6 text-amber-600 dark:text-amber-500" />
                      </div>
                      <div>
                        <h3 className="font-bold text-stone-900 dark:text-white mb-1">{title}</h3>
                        <p className="text-sm text-stone-500 dark:text-stone-400 whitespace-pre-line">{desc}</p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Form */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="lg:col-span-2"
            >
              <Card className="p-8">
                <h2 className="text-2xl font-bold text-stone-900 dark:text-white mb-6">
                  Reservation Details
                </h2>
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1.5">
                        Full Name *
                      </label>
                      <Input
                        id="name"
                        placeholder="Juan Dela Cruz"
                        value={formData.name}
                        onChange={e => handleChange('name', e.target.value)}
                        aria-invalid={!!errors.name}
                      />
                      {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1.5">
                        Email *
                      </label>
                      <Input
                        id="email"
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
                    <label htmlFor="phone" className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1.5">
                      Phone Number *
                    </label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="09XX XXX XXXX"
                      value={formData.phone}
                      onChange={e => handleChange('phone', e.target.value)}
                      aria-invalid={!!errors.phone}
                    />
                    {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                  </div>

                  <div className="grid sm:grid-cols-3 gap-5">
                    <div>
                      <label htmlFor="date" className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1.5">
                        Date *
                      </label>
                      <Input
                        id="date"
                        type="date"
                        value={formData.date}
                        onChange={e => handleChange('date', e.target.value)}
                        aria-invalid={!!errors.date}
                      />
                      {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date}</p>}
                    </div>
                    <div>
                      <label htmlFor="time" className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1.5">
                        Time *
                      </label>
                      <Input
                        id="time"
                        type="time"
                        value={formData.time}
                        onChange={e => handleChange('time', e.target.value)}
                        aria-invalid={!!errors.time}
                      />
                      {errors.time && <p className="text-red-500 text-xs mt-1">{errors.time}</p>}
                    </div>
                    <div>
                      <label htmlFor="guests" className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1.5">
                        Guests *
                      </label>
                      <Input
                        id="guests"
                        type="number"
                        min="1"
                        max="30"
                        value={formData.guests}
                        onChange={e => handleChange('guests', e.target.value)}
                        aria-invalid={!!errors.guests}
                      />
                      {errors.guests && <p className="text-red-500 text-xs mt-1">{errors.guests}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="notes" className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1.5">
                      Special Requests
                    </label>
                    <textarea
                      id="notes"
                      rows={3}
                      placeholder="Any dietary restrictions, celebrations, or special requests..."
                      value={formData.notes}
                      onChange={e => handleChange('notes', e.target.value)}
                      className="flex w-full rounded-lg border border-stone-300 bg-white px-4 py-3 text-sm shadow-sm transition-colors placeholder:text-stone-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:border-amber-500 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100 dark:placeholder:text-stone-500"
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full">
                    Confirm Reservation
                  </Button>
                </form>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
