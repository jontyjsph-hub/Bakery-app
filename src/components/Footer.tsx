import { Facebook, Instagram, Mail, Phone, MapPin, Heart } from 'lucide-react';
import { useState } from 'react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="bg-amber-950 text-amber-50">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4 text-amber-100">Sweet Haven Bakery</h3>
            <p className="text-amber-200 mb-4">
              Crafting delicious memories since 1995. Every bite is a celebration of flavor and tradition.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="bg-amber-900 p-2 rounded-full hover:bg-amber-800 transition-all hover:scale-110"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="bg-amber-900 p-2 rounded-full hover:bg-amber-800 transition-all hover:scale-110"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-amber-100">Quick Links</h4>
            <ul className="space-y-2">
              {['Home', 'Menu', 'About', 'Gallery', 'Contact'].map((link) => (
                <li key={link}>
                  <button
                    onClick={() => onNavigate(link.toLowerCase())}
                    className="text-amber-200 hover:text-amber-100 transition-colors"
                  >
                    {link}
                  </button>
                </li>
              ))}
              <li>
                <button
                  onClick={() => onNavigate('faq')}
                  className="text-amber-200 hover:text-amber-100 transition-colors"
                >
                  FAQ
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-amber-100">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin size={18} className="mt-1 flex-shrink-0 text-amber-300" />
                <span className="text-amber-200">123 Baker Street, Sweet City, SC 12345</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={18} className="flex-shrink-0 text-amber-300" />
                <span className="text-amber-200">(555) 123-4567</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={18} className="flex-shrink-0 text-amber-300" />
                <span className="text-amber-200">hello@sweethaven.com</span>
              </li>
            </ul>
            <div className="mt-4 text-sm text-amber-200">
              <p className="font-semibold text-amber-100">Hours:</p>
              <p>Monday - Sunday</p>
              <p>7:00 AM - 9:00 PM</p>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-amber-100">Newsletter</h4>
            <p className="text-amber-200 mb-4 text-sm">
              Subscribe to get special offers, recipes, and baking tips!
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="w-full px-4 py-2 rounded-lg bg-amber-900 text-white placeholder-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-500"
                required
              />
              <button
                type="submit"
                className="w-full bg-amber-600 text-white py-2 rounded-lg hover:bg-amber-500 transition-all hover:scale-105 font-semibold"
              >
                {subscribed ? 'Subscribed!' : 'Subscribe'}
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-amber-900 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-amber-200">
            <p className="flex items-center gap-1">
              © 2024 Sweet Haven Bakery. Made with <Heart size={16} className="text-rose-400 fill-current" /> for our customers.
            </p>
            <div className="flex gap-6">
              <button className="hover:text-amber-100 transition-colors">Privacy Policy</button>
              <button className="hover:text-amber-100 transition-colors">Terms of Service</button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
