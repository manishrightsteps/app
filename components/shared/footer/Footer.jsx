'use client'
import Image from 'next/image';
import { Facebook, Twitter, Instagram, Linkedin, Youtube, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8" aria-label="Site Footer">
      <div className="mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="mb-6">
              <Image 
                src="/images/logo2..png" 
                alt="RightSteps" 
                width={80}
                height={80}
                className="bg-white p-1 rounded" 
              />
            </div>
            <p className="text-gray-400 mb-6">
              Empowering learners worldwide through innovative, accessible, and personalized education solutions.
            </p>
            <div className="flex space-x-4">
              <a href="#" aria-label="Facebook" className="text-gray-400 hover:text-brightpath-500 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" aria-label="Twitter" className="text-gray-400 hover:text-brightpath-500 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" aria-label="Instagram" className="text-gray-400 hover:text-brightpath-500 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" aria-label="LinkedIn" className="text-gray-400 hover:text-brightpath-500 transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" aria-label="YouTube" className="text-gray-400 hover:text-brightpath-500 transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-6 border-b border-gray-700 pb-2">Explore</h3>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="text-gray-400 hover:text-brightpath-500 transition-colors">Courses</a></li>
              <li><a href="#" className="text-gray-400 hover:text-brightpath-500 transition-colors">Learning Paths</a></li>
              <li><a href="#" className="text-gray-400 hover:text-brightpath-500 transition-colors">Subject Areas</a></li>
              <li><a href="#" className="text-gray-400 hover:text-brightpath-500 transition-colors">Certifications</a></li>
              <li><a href="#" className="text-gray-400 hover:text-brightpath-500 transition-colors">For Educators</a></li>
              <li><a href="#" className="text-gray-400 hover:text-brightpath-500 transition-colors">For Schools</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-6 border-b border-gray-700 pb-2">Resources</h3>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="text-gray-400 hover:text-brightpath-500 transition-colors">Help Center</a></li>
              <li><a href="#" className="text-gray-400 hover:text-brightpath-500 transition-colors">Blog</a></li>
              <li><a href="#" className="text-gray-400 hover:text-brightpath-500 transition-colors">Testimonials</a></li>
              <li><a href="#" className="text-gray-400 hover:text-brightpath-500 transition-colors">Webinars</a></li>
              <li><a href="#" className="text-gray-400 hover:text-brightpath-500 transition-colors">Press</a></li>
              <li><a href="#" className="text-gray-400 hover:text-brightpath-500 transition-colors">Partnerships</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-6 border-b border-gray-700 pb-2">Contact Us</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 text-brightpath-500 mr-3 mt-0.5" />
                <span className="text-gray-400">Bartle House, Oxford Court, Manchester, M23WQ</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 text-brightpath-500 mr-3" />
                <span className="text-gray-400">(800) 123-4567</span>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 text-brightpath-500 mr-3" />
                <span className="text-gray-400">support@brightpath.edu</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm mb-4 md:mb-0">
              &copy; {new Date().getFullYear()} BrightPath Education. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-500 hover:text-brightpath-500 text-sm transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-500 hover:text-brightpath-500 text-sm transition-colors">Terms of Service</a>
              <a href="#" className="text-gray-500 hover:text-brightpath-500 text-sm transition-colors">Cookie Policy</a>
              <a href="#" className="text-gray-500 hover:text-brightpath-500 text-sm transition-colors">Accessibility</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
