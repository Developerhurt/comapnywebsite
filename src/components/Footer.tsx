import { Code2, Facebook, Twitter, Linkedin, Github, Instagram } from 'lucide-react';

export default function Footer() {
  const quickLinks = ['Home', 'Services', 'Careers', 'Contact'];
  const services = ['Web Development', 'Mobile Apps', 'Cloud Solutions', 'IT Consulting'];

  const scrollToSection = (section: string) => {
    const element = document.getElementById(section.toLowerCase());
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Code2 className="w-8 h-8 text-blue-500" />
              <span className="text-xl font-bold text-white">SP Technologies</span>
            </div>
            <p className="text-gray-400 mb-4">
              Building innovative software solutions for modern businesses worldwide.
            </p>
            <div className="flex space-x-4">
              <button className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-all duration-300 transform hover:scale-110 hover:rotate-6">
                <Facebook className="w-5 h-5" />
              </button>
              <button className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-all duration-300 transform hover:scale-110 hover:rotate-6">
                <Twitter className="w-5 h-5" />
              </button>
              <button className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-all duration-300 transform hover:scale-110 hover:rotate-6">
                <Linkedin className="w-5 h-5" />
              </button>
              <button className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-all duration-300 transform hover:scale-110 hover:rotate-6">
                <Github className="w-5 h-5" />
              </button>
              <button className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-all duration-300 transform hover:scale-110 hover:rotate-6">
                <Instagram className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link}>
                  <button
                    onClick={() => scrollToSection(link)}
                    className="hover:text-blue-500 transition-colors"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-4">Services</h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service}>
                  <button
                    onClick={() => scrollToSection('services')}
                    className="hover:text-blue-500 transition-colors"
                  >
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-4">Contact Info</h3>
            <ul className="space-y-2 text-gray-400">
              <li>123 Innovation Drive</li>
              <li>San Francisco, CA 94105</li>
              <li>contact@sptech.com</li>
              <li>+1 (555) 123-4567</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              &copy; 2025 SP Technologies. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <button className="hover:text-blue-500 transition-all duration-300 transform hover:scale-105">Privacy Policy</button>
              <button className="hover:text-blue-500 transition-all duration-300 transform hover:scale-105">Terms of Service</button>
              <button className="hover:text-blue-500 transition-all duration-300 transform hover:scale-105">Cookie Policy</button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
