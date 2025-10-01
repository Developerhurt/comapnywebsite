import { Lightbulb, Award, Shield } from 'lucide-react';

export default function About() {
  const highlights = [
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Cutting-edge solutions using the latest technologies',
    },
    {
      icon: Award,
      title: 'Expertise',
      description: '10+ years of experience delivering excellence',
    },
    {
      icon: Shield,
      title: 'Reliability',
      description: 'Trusted by 500+ clients worldwide',
    },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Who We Are
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            SP Technologies is a leading software development company specializing in creating innovative digital solutions.
            With over a decade of experience, we've helped businesses across the globe transform their ideas into successful products.
            Our team of expert developers, designers, and consultants are committed to delivering exceptional results.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="group p-8 bg-gradient-to-br from-gray-50 to-white rounded-xl border border-gray-200 hover:border-blue-500 hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2"
            >
              <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors duration-300">
                <item.icon className="w-8 h-8 text-blue-600 group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
              <p className="text-gray-600">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
