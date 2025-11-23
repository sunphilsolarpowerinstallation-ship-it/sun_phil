import { Sun, Mail, Phone, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Sun className="h-8 w-8 text-yellow-500" strokeWidth={2.5} />
              <span className="text-xl font-bold text-white">Sunterra Solar</span>
            </div>
            <p className="text-sm leading-relaxed">
              Powering the Philippines with clean, sustainable solar energy. Quality installations, trusted service.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-yellow-500 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-yellow-500 transition-colors">Services</a></li>
              <li><a href="#" className="hover:text-yellow-500 transition-colors">Projects</a></li>
              <li><a href="#" className="hover:text-yellow-500 transition-colors">Solar Calculator</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Contact Info</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-2">
                <Phone className="h-4 w-4 mt-0.5 text-yellow-500 flex-shrink-0" />
                <span>+63 917 123 4567</span>
              </li>
              <li className="flex items-start space-x-2">
                <Mail className="h-4 w-4 mt-0.5 text-yellow-500 flex-shrink-0" />
                <span>info@sunterrasolar.ph</span>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 mt-0.5 text-yellow-500 flex-shrink-0" />
                <span>Makati City, Metro Manila, Philippines</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Certifications</h3>
            <ul className="space-y-2 text-sm mb-4">
              <li>✓ Licensed Electrical Engineers</li>
              <li>✓ DOE Registered Installer</li>
              <li>✓ ISO 9001 Certified</li>
            </ul>
            <div className="flex space-x-4 mt-4">
              <a href="#" className="hover:text-yellow-500 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-yellow-500 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-yellow-500 transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; 2025 Sunterra Solar Energy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
