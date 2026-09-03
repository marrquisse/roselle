import React from "react";
import { Link } from "react-router-dom";

const NAV_LINKS = [
  { to: "/about", label: "Про нас" },
  { to: "/collection", label: "Каталог" },
  { to: "/events", label: "Декор подій" },
  { to: "/contact", label: "Контакти" },
  { to: "/Plans", label: "Підписки" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-200 bg-white py-16">
      <div className="mx-auto max-w-7xl px-5 flex flex-col md:flex-row justify-between items-center md:items-start gap-10">
        
        {/* Логотип */}
        <div className="text-center md:text-left">
          <Link to="/" className="focus-ring font-serif text-3xl font-bold uppercase tracking-widest text-brand-dark block mb-4">
            Rosélle
          </Link>
          <p className="font-serif text-brand-muted italic max-w-xs">
            Flowers that speak from the heart.
          </p>
        </div>

        {/* Навігація */}
        <nav aria-label="Навігація у підвалі" className="text-center md:text-right">
          <ul className="flex flex-col sm:flex-row gap-6 sm:gap-10">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <Link 
                  to={link.to} 
                  className="focus-ring font-serif text-sm uppercase tracking-widest text-brand-dark hover:text-brand-burgundy transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        
      </div>

      <div className="mx-auto max-w-7xl px-5 mt-16 text-center md:text-left">
        <p className="font-serif text-sm text-gray-400">
          &copy; {currentYear} Rosélle Atelier. Усі права захищено.
        </p>
      </div>
    </footer>
  );
}