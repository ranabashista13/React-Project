import React from 'react';
import { MapPin, Mail, Phone } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-100">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* About Section */}
          <div>
            <h3 className="text-2xl font-bold text-green-400 mb-4">📚 LibraryHub</h3>
            <p className="text-gray-400 mb-4">
              Your digital library management system. Explore thousands of books and manage your reading collection effortlessly.
            </p>
            <p className="text-xs text-gray-500">© {currentYear} LibraryHub. All rights reserved.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
                  Browse Books
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
                  My Account
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
                  Categories
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
                  Best Sellers
                </a>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">Policies</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
                  Borrowing Rules
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
                  Return Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-green-400 mt-1 flex-shrink-0" />
                <span className="text-gray-400">
                  Kathmandu, Nepal
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-green-400 flex-shrink-0" />
                <a href="mailto:info@libraryhub.com" className="text-gray-400 hover:text-green-400">
                  info@libraryhub.com
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-green-400 flex-shrink-0" />
                <a href="tel:+977123456789" className="text-gray-400 hover:text-green-400">
                  +977 (1) 2345-6789
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 pt-12">
          {/* Social Links */}
          <div className="flex justify-center space-x-6 mb-8">
            <a
              href="#"
              className="text-gray-400 hover:text-green-400 transition-colors text-2xl"
              aria-label="Facebook"
              title="Facebook"
            >
              f
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-green-400 transition-colors text-2xl"
              aria-label="Twitter"
              title="Twitter"
            >
              𝕏
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-green-400 transition-colors text-2xl"
              aria-label="Instagram"
              title="Instagram"
            >
              📷
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-green-400 transition-colors text-2xl"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              in
            </a>
          </div>

          {/* Bottom Text */}
          <div className="text-center text-gray-500 text-sm border-t border-gray-700 pt-8">
            <p>Made with 💚 for book lovers everywhere | LibraryHub {currentYear}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}