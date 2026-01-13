import React from "react";
import {
  Facebook,
  Instagram,
  Twitter,
  Mail,
  ArrowRight,
} from "lucide-react";

const Footer = () => {
  const footerLinks = {
    "Quick Links": ["New Arrivals", "Best Sellers", "Track Order", "Size Guide"],
    Policies: [
      "Terms & Conditions",
      "Privacy Policy",
      "Returns & Exchanges",
      "Shipping Policy",
    ],
    "About Us": ["Our Story", "Contact Us", "Stockists", "Sustainability"],
  };

  return (
    <footer className="bg-black text-white pt-14 pb-8 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-14">
          <div className="max-w-md">
            <h3 className="text-lg font-serif italic mb-3">
              Join the NexBuy Family
            </h3>
            <p className="text-gray-400 text-xs font-light leading-relaxed mb-5">
              Get early access to festive edits and exclusive offers.
            </p>

            <div className="flex items-center border-b border-white/30 pb-1">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-transparent outline-none text-xs font-light placeholder:text-gray-500 text-white"
              />
              <button>
                <ArrowRight size={16} strokeWidth={1.2} />
              </button>
            </div>
          </div>

          {/* Brand */}
          <div className="hidden lg:flex justify-end items-center">
            <h2 className="text-4xl font-serif tracking-tight opacity-10 select-none">
              NexBuy
            </h2>
          </div>
        </div>

        {/* Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title} className="space-y-4">
              <h4 className="text-[9px] uppercase tracking-[0.3em] text-gray-500">
                {title}
              </h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-xs font-light text-gray-300 hover:text-white transition"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Social */}
          <div className="space-y-4">
            <h4 className="text-[9px] uppercase tracking-[0.3em] text-gray-500">
              Socials
            </h4>

            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter, Mail].map((Icon, i) => (
                <Icon
                  key={i}
                  size={16}
                  strokeWidth={1.2}
                  className="cursor-pointer text-gray-400 hover:text-white transition"
                />
              ))}
            </div>

            <p className="text-[10px] font-light text-gray-400 leading-relaxed">
              info@NexBuy.com <br />
              +91 999 000 0000
            </p>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[9px] uppercase tracking-widest text-gray-500">
            © 2026 NexBuy 
          </p>

          <div className="flex gap-3 opacity-40">
            <div className="w-8 h-5 bg-white/20 rounded-sm" />
            <div className="w-8 h-5 bg-white/20 rounded-sm" />
            <div className="w-8 h-5 bg-white/20 rounded-sm" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
