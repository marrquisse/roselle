import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X, ShoppingBag } from "lucide-react";
// Підключаємо хук кошика
import { useCart } from "../context/CartContext.jsx";

const NAV_LINKS = [
  { to: "/collection", label: "Каталог" },
  { to: "/events", label: "Декор подій" },
  { to: "/contact", label: "Контакти" },
  { to: "/plans", label: "Підписки" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  
  // Витягуємо функцію відкриття кошика та кількість товарів
  const { openCart, cartCount } = useCart();

  // Закриваємо мобільне меню при зміні розміру вікна
  useEffect(() => {
    function handleResize() {
      if (window.innerWidth >= 768) setMenuOpen(false);
    }
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header className="fixed left-0 right-0 top-6 z-[100] mx-auto w-full max-w-5xl px-5">
      <div className="flex items-center justify-between rounded-full border border-white/50 bg-white/85 px-8 py-3 shadow-[0_4px_24px_-8px_rgba(0,0,0,0.1)] backdrop-blur-md transition-all">
        
        {/* Логотип */}
        <NavLink to="/" className="focus-ring font-serif text-lg font-bold uppercase tracking-widest text-[#8b1538]">
          Rosélle 
        </NavLink>

        {/* Десктоп-навігація */}
        <nav aria-label="Основна навігація" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  className="group relative flex flex-col items-center px-2 py-1 outline-none"
                >
                  {({ isActive }) => (
                    <>
                      <span
                        className={`font-serif text-sm uppercase tracking-widest transition-colors duration-300 ${
                          isActive
                            ? "text-[#8b1538]"
                            : "text-[#222222] group-hover:text-[#8b1538]"
                        }`}
                      >
                        {link.label}
                      </span>
                      
                      {/* Анімована лінія індикатора */}
                      <span
                        className={`absolute -bottom-1 h-[1px] bg-[#8b1538] transition-all duration-300 ease-out ${
                          isActive
                            ? "w-full opacity-100"
                            : "w-0 opacity-0 group-hover:w-1/2 group-hover:opacity-50"
                        }`}
                      ></span>
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Іконка кошика та меню */}
        <div className="flex items-center gap-5">
          {/* Додано onClick={openCart} та лічильник товарів */}
          <button 
            onClick={openCart}
            className="focus-ring relative text-[#222222] transition-colors duration-300 hover:text-[#8b1538]"
          >
            <ShoppingBag size={20} strokeWidth={1.5} />
            {/* Кружечок з кількістю товарів з'являється тільки якщо кошик не порожній */}
            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#8b1538] text-[10px] text-white">
                {cartCount}
              </span>
            )}
          </button>
          
          <button
            type="button"
            className="focus-ring text-[#222222] transition-colors hover:text-[#8b1538] md:hidden"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X size={26} strokeWidth={1.5} /> : <Menu size={26} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Мобільне меню */}
      <nav
        className={`absolute left-5 right-5 top-20 overflow-hidden rounded-2xl border border-white/50 bg-white/95 shadow-2xl backdrop-blur-lg transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] md:hidden ${
          menuOpen
            ? "max-h-[400px] translate-y-0 opacity-100 p-6"
            : "max-h-0 -translate-y-4 opacity-0 p-0"
        }`}
      >
        <ul className="flex flex-col gap-6 text-center">
          {NAV_LINKS.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `block font-serif text-lg uppercase tracking-widest transition-colors ${
                    isActive ? "text-[#8b1538]" : "text-[#222222] hover:text-[#8b1538]"
                  }`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}