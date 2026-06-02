import { MapPin, Phone, Mail, Instagram, Facebook } from "lucide-react";

export const RajFooter = () => {
  return (
    <footer className="bg-[#050505] text-white py-20 border-t border-white/5">
      <div className="container px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold italic">Raj Multimedia <span className="text-primary">Education</span></h3>
            <p className="text-gray-400">
              Empowering individuals with the skills and knowledge needed to thrive in the digital era. Your best one-stop educational company.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6">Our Courses</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-primary transition-colors">UI / UX Designing</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Advance Web Designing</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Full Stack Development</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Graphics Designing</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Video Editing</a></li>
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h4 className="text-lg font-bold mb-6">Our Branches</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="flex gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0" />
                <span>150 ft Ring Road, Umiya Chowk, Rajkot</span>
              </li>
              <li className="flex gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0" />
                <span>University Road, Panchyat Chowk, Rajkot</span>
              </li>
              <li className="flex gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0" />
                <span>Asopalav Triangle, Mavdi, Rajkot</span>
              </li>
              <li className="flex gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0" />
                <span>Motibag, Junagadh</span>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-6">Contact Us</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="flex gap-3 items-center">
                <Phone className="h-5 w-5 text-primary" />
                <span>+91 8758748787</span>
              </li>
              <li className="flex gap-3 items-center">
                <Mail className="h-5 w-5 text-primary" />
                <span>rajmultimedia150@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-white/5 text-center text-gray-500">
          <p>© {new Date().getFullYear()} Raj Multimedia Education. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
