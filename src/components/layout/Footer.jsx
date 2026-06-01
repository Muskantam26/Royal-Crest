import React from "react";
import { Link } from "react-router-dom";
import { FaCrown, FaFacebookF, FaInstagram, FaTwitter, FaPinterestP } from "react-icons/fa";

/**
 * Multi-column luxury Footer component matching the dark-gold design theme.
 */
const Footer = () => {
  return (
    <footer className="bg-neutral-950 border-t border-white/5 pt-16 pb-8 text-xs text-neutral-400">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        
        {/* Brand Column */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-2 select-none">
            <FaCrown className="text-gold-400" size={18} />
            <span className="font-serif text-lg tracking-[0.2em] text-white font-normal">
              ROYAL CREST
            </span>
          </div>
          <p className="leading-relaxed text-neutral-500">
            A worldwide collection of luxury sanctuaries offering bespoke butler attention, historic heritage architectures, and state-of-the-art wellness retreats.
          </p>
          {/* Socials */}
          <div className="flex items-center gap-4 text-gold-400 mt-2">
            {[
              { icon: FaFacebookF, url: "https://facebook.com" },
              { icon: FaInstagram, url: "https://instagram.com" },
              { icon: FaTwitter, url: "https://twitter.com" },
              { icon: FaPinterestP, url: "https://pinterest.com" }
            ].map((soc, idx) => (
              <a
                key={idx}
                href={soc.url}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full border border-white/5 bg-neutral-900/50 flex items-center justify-center hover:bg-gold-400 hover:text-black transition-all duration-300 hover:scale-105"
              >
                <soc.icon size={12} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links Column */}
        <div className="flex flex-col gap-5">
          <h4 className="font-serif text-white text-sm font-medium uppercase tracking-widest relative pb-2 after:absolute after:bottom-0 after:left-0 after:w-10 after:h-[1px] after:bg-gold-400">
            Explore Destinations
          </h4>
          <ul className="flex flex-col gap-3 font-medium text-neutral-400">
            <li><Link to="/hotels" className="hover:text-gold-400 transition-colors">Royal Crest Mayfair, London</Link></li>
            <li><Link to="/hotels" className="hover:text-gold-400 transition-colors">Royal Crest George V, Paris</Link></li>
            <li><Link to="/hotels" className="hover:text-gold-400 transition-colors">Royal Crest The Palm, Dubai</Link></li>
            <li><Link to="/hotels" className="hover:text-gold-400 transition-colors">Maldives Sanctuary Atoll</Link></li>
          </ul>
        </div>

        {/* Heritage Links Column */}
        <div className="flex flex-col gap-5">
          <h4 className="font-serif text-white text-sm font-medium uppercase tracking-widest relative pb-2 after:absolute after:bottom-0 after:left-0 after:w-10 after:h-[1px] after:bg-gold-400">
            The Collection
          </h4>
          <ul className="flex flex-col gap-3 font-medium text-neutral-400">
            <li><Link to="/about" className="hover:text-gold-400 transition-colors">Our Stately History</Link></li>
            <li><Link to="/about" className="hover:text-gold-400 transition-colors">Bespoke Guest Reviews</Link></li>
            <li><Link to="/about" className="hover:text-gold-400 transition-colors">Michelin Fine Dining</Link></li>
            <li><Link to="/contact" className="hover:text-gold-400 transition-colors">Concierge Desk</Link></li>
          </ul>
        </div>

        {/* Concierge desk column */}
        <div className="flex flex-col gap-5">
          <h4 className="font-serif text-white text-sm font-medium uppercase tracking-widest relative pb-2 after:absolute after:bottom-0 after:left-0 after:w-10 after:h-[1px] after:bg-gold-400">
            Concierge Desk
          </h4>
          <ul className="flex flex-col gap-3 font-medium text-neutral-500">
            <li className="text-neutral-300">Royal Crest Mayfair Office</li>
            <li>12 Berkley Square, Mayfair, London, UK</li>
            <li>Inquiries: <span className="text-gold-400">concierge@royalcrest.com</span></li>
            <li>Front Desk: <span className="text-gold-400">+44 20 7946 0958</span></li>
          </ul>
        </div>

      </div>

      {/* Under footer */}
      <div className="max-w-7xl mx-auto px-6 border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-neutral-600 font-medium">
        <span>© {new Date().getFullYear()} ROYAL CREST HOTELS & SANCTUARIES. ALL RIGHTS RESERVED.</span>
        <div className="flex gap-6 uppercase tracking-wider">
          <a href="#privacy" className="hover:text-gold-400 transition-colors">Privacy Policy</a>
          <a href="#terms" className="hover:text-gold-400 transition-colors">Terms of Service</a>
          <a href="#cookies" className="hover:text-gold-400 transition-colors">Cookie Declarations</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
