import { Briefcase, MapPin, Clock } from 'lucide-react';

export default function Careers() {
  const jobs = [
    {
      title: 'Senior Full-Stack Developer',
      location: 'Remote / San Francisco',
      type: 'Full-time',
      description: 'Join our core engineering team to build scalable web applications',
    },
    {
      title: 'Mobile App Developer',
      location: 'New York',
      type: 'Full-time',
      description: 'Create beautiful mobile experiences for iOS and Android platforms',
    },
    {
      title: 'UI/UX Designer',
      location: 'Remote',
      type: 'Contract',
      description: 'Design intuitive interfaces that delight users',
    },
    {
      title: 'DevOps Engineer',
      location: 'Austin',
      type: 'Full-time',
      description: 'Build and maintain our cloud infrastructure',
    },
  ];

  return (
    <section id="careers" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Join Our Team
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We're always looking for talented individuals who are passionate about technology and innovation.
            Join us in building the future of software development.
          </p>
        </div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 gap-6">
          {jobs.map((job, index) => (
            <div
              key={index}
              className="p-6 bg-white rounded-xl border border-gray-200 hover:border-blue-500 hover:shadow-lg transition-all duration-500 transform hover:-translate-y-1"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{job.title}</h3>
                  <p className="text-gray-600 mb-4">{job.description}</p>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      <span>{job.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>{job.type}</span>
                    </div>
                  </div>
                </div>
                <button className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200 flex items-center gap-2 whitespace-nowrap">
                  <Briefcase className="w-5 h-5" />
                  Apply Now
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600">
            Don't see a position that fits?{' '}
            <button className="text-blue-600 font-semibold hover:text-blue-700 transition-colors">
              Send us your resume
            </button>
          </p>
        </div>
      </div>
    </section>
  );
}
