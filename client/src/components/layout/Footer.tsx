import { Link } from "wouter";
import { Leaf, MapPin, Phone, Mail, Instagram, Facebook, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-foreground text-white/80 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2 group inline-flex">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white">
                <Leaf className="w-6 h-6" />
              </div>
              <span className="font-display font-bold text-2xl text-white">
                Govinda's
              </span>
            </Link>
            <p className="text-white/60 leading-relaxed">
              Pure vegetarian catering prepared with devotion. Bringing the holistic experience of Prasadam to your special events.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors duration-300">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors duration-300">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors duration-300">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-display font-semibold text-xl text-white mb-6">Quick Links</h3>
            <ul className="space-y-4">
              <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Catering Menu</Link></li>
              <li><Link href="/gallery" className="hover:text-primary transition-colors">Gallery</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display font-semibold text-xl text-white mb-6">Services</h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-2 text-white/70"><div className="w-1.5 h-1.5 rounded-full bg-primary" /> Weddings & Receptions</li>
              <li className="flex items-center gap-2 text-white/70"><div className="w-1.5 h-1.5 rounded-full bg-primary" /> Corporate Events</li>
              <li className="flex items-center gap-2 text-white/70"><div className="w-1.5 h-1.5 rounded-full bg-primary" /> Housewarmings</li>
              <li className="flex items-center gap-2 text-white/70"><div className="w-1.5 h-1.5 rounded-full bg-primary" /> Birthdays & Anniversaries</li>
              <li className="flex items-center gap-2 text-white/70"><div className="w-1.5 h-1.5 rounded-full bg-primary" /> Religious Ceremonies</li>
            </ul>
          </div>

          <div>
            <h3 className="font-display font-semibold text-xl text-white mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-1" />
                <span className="text-white/70">Sri Nitai Gauranga Mandir,<br />Endada, Visakhapatnam,<br />Andhra Pradesh 530045</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span className="text-white/70">+91 12345 67890</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span className="text-white/70">catering@harekrishnavizag.org</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/50 text-sm text-center md:text-left">
            © {new Date().getFullYear()} Hare Krishna Movement Visakhapatnam. All rights reserved.
          </p>
          <p className="font-display italic text-white/60 text-lg text-center">
            "Chant and be happy"
          </p>
        </div>
      </div>
    </footer>
  );
}
