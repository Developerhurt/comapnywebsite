import { Eye, CheckCircle, Sparkles, Users } from 'lucide-react';

export default function CoreValues() {
  const values = [
    {
      icon: Eye,
      title: 'Transparency',
      description: 'Open communication and honest practices in every project',
    },
    {
      icon: CheckCircle,
      title: 'Quality',
      description: 'Excellence in every line of code and design decision',
    },
    {
      icon: Sparkles,
      title: 'Innovation',
      description: 'Pushing boundaries with creative and modern solutions',
    },
    {
      icon: Users,
      title: 'Customer-Centric',
      description: 'Your success is our priority, always',
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Values
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            The principles that guide everything we do
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {values.map((value, index) => (
            <div
              key={index}
              className="p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-500 transform hover:-translate-y-2 hover:scale-105"
            >
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <value.icon className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{value.title}</h3>
              <p className="text-gray-600 text-sm">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
