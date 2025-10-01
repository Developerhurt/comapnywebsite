import { Star, Quote } from 'lucide-react';

export default function Clients() {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'CEO, TechStart Inc',
      content: 'SP Technologies transformed our vision into reality. Their technical expertise and commitment to quality are unmatched.',
      rating: 5,
    },
    {
      name: 'Michael Chen',
      role: 'CTO, DataFlow Systems',
      content: 'Working with SP Technologies was seamless. They delivered our complex platform ahead of schedule and exceeded all expectations.',
      rating: 5,
    },
    {
      name: 'Emily Rodriguez',
      role: 'Founder, HealthTech Pro',
      content: 'The team at SP Technologies brought innovation and professionalism to every aspect of our project. Highly recommended!',
      rating: 5,
    },
  ];

  const clientLogos = [
    'TechCorp',
    'InnovateLab',
    'DataSphere',
    'CloudNet',
    'FinanceHub',
    'MediConnect',
  ];

  return (
    <section id="clients" className="py-20 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Trusted By Leading Brands
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Partnering with innovative companies worldwide
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-20 max-w-6xl mx-auto">
          {clientLogos.map((logo, index) => (
            <div
              key={index}
              className="flex items-center justify-center p-6 bg-gray-50 rounded-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-110"
            >
              <span className="text-xl font-bold text-gray-400 hover:text-gray-600 transition-colors">
                {logo}
              </span>
            </div>
          ))}
        </div>

        <div className="max-w-6xl mx-auto">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-12">
            What Our Clients Say
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="p-8 bg-gradient-to-br from-blue-50 to-white rounded-xl border border-blue-100 hover:shadow-lg transition-all duration-500 transform hover:-translate-y-2 hover:scale-105"
              >
                <Quote className="w-10 h-10 text-blue-600 mb-4 opacity-50" />
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">{testimonial.content}</p>
                <div>
                  <p className="font-bold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
