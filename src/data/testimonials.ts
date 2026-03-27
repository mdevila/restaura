export interface Testimonial {
  id: number
  name: string
  rating: number
  text: string
  date: string
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Maria Santos',
    rating: 5,
    text: 'The smoked brisket here is absolutely incredible! Tender, flavorful, and the BBQ sauce is to die for. Best smokehouse in the area, hands down.',
    date: 'March 2026',
  },
  {
    id: 2,
    name: 'James Rodriguez',
    rating: 5,
    text: 'We ordered the Groufie Meal for our family gathering and it was a hit! The ribs fall right off the bone. Will definitely come back.',
    date: 'February 2026',
  },
  {
    id: 3,
    name: 'Angela Cruz',
    rating: 4,
    text: 'Great food and cozy ambiance. The pesto pasta with smoked chicken is a must-try. The staff was very friendly and attentive too.',
    date: 'January 2026',
  },
  {
    id: 4,
    name: 'David Lim',
    rating: 5,
    text: 'Their overload meal is insane value for money. Generous portions and everything is freshly smoked. The cucumber lemonade is so refreshing!',
    date: 'December 2025',
  },
  {
    id: 5,
    name: 'Patricia Reyes',
    rating: 5,
    text: 'Celebrated our anniversary here and it was perfect. The smokehouse platter for two was more than enough. Authentic BBQ experience!',
    date: 'November 2025',
  },
]
