import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
} from "react-icons/fa";

const quickLinks = [
  { label: "About Us", href: "#about" },
  { label: "Academics", href: "#programs" },
  { label: "Admissions", href: "#apply" },
  { label: "Faculty", href: "#faculty" },
  { label: "News", href: "#news" },
  { label: "Contact", href: "#contact" },
];

const academics = [
  { label: "Preschool", href: "#" },
  { label: "Elementary", href: "#" },
  { label: "Junior High School", href: "#" },
  { label: "Senior High School", href: "#" },
  { label: "College", href: "#" },
];

const socials = [
  { icon: FaFacebookF, href: "https://www.facebook.com/stratfordian", label: "Facebook" },
  { icon: FaTwitter, href: "#", label: "Twitter" },
  { icon: FaInstagram, href: "#", label: "Instagram" },
  { icon: FaYoutube, href: "#", label: "YouTube" },
];

export default function Footer() {
  return (
    <footer id="contact" className="bg-dark text-white">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* About */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/images/sis.png"
                alt="SIS Logo"
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <div className="font-bold text-lg leading-tight">Stratford</div>
                <div className="text-xs text-secondary leading-tight">
                  International School
                </div>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-4">
              Stratford International School is committed to nurturing global
              citizens and inspiring future leaders through quality education and
              holistic development.
            </p>
            <div className="flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-secondary hover:text-dark transition-colors"
                >
                  <s.icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-secondary text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Academics */}
          <div>
            <h3 className="font-bold text-lg mb-4">Academics</h3>
            <ul className="space-y-2">
              {academics.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-secondary text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3 text-white/60">
                <FaMapMarkerAlt className="text-secondary mt-1 flex-shrink-0" />
                <span>
                  J. Catolico Avenue, Lagao 9500,
                  <br />
                  General Santos City
                </span>
              </li>
              <li className="flex items-center gap-3 text-white/60">
                <FaPhone className="text-secondary flex-shrink-0" />
                (083) 554-1615
              </li>
              <li className="flex items-center gap-3 text-white/60">
                <FaEnvelope className="text-secondary flex-shrink-0" />
                stratfords@gmail.com
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center text-white/40 text-sm">
          <p>&copy; 2026 Stratford International School. All rights reserved.</p>
          <div className="flex gap-4 mt-2 sm:mt-0">
            <a href="#" className="hover:text-secondary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-secondary transition-colors">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
