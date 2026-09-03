import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { flowers, categories } from "../data/flowers.js";
// Підключаємо хук для роботи з кошиком
import { useCart } from "../context/CartContext.jsx";

export default function CollectionPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  
  // Отримуємо функцію додавання до кошика
  const { addToCart } = useCart();

  const filtered = useMemo(() => {
    if (activeCategory === "all") return flowers;
    return flowers.filter((f) => f.category === activeCategory);
  }, [activeCategory]);

  return (
    <section className="min-h-screen bg-white px-5 py-32">
      <div className="mx-auto max-w-7xl">
        
        {/* Заголовок сторінки */}
        <h1 className="mb-6 text-center font-serif text-5xl uppercase tracking-widest text-[#222222]">
          Колекція
        </h1>
        
        {/* Підзаголовок */}
        <p className="mx-auto mb-10 text-center text-lg text-[#666666]">
          Оберіть готову композицію з нашого асортименту або дозвольте нашим флористам створити унікальний шедевр за вашими побажаннями.
        </p>

        {/* Кнопка "Створити букет самому" */}
        <div className="mb-16 flex justify-center">
          <Link
            to="/create-bouquet"
            className="group relative inline-flex justify-center overflow-hidden rounded-full border border-[#222222] px-10 py-4 font-serif text-sm uppercase tracking-widest text-[#222222] transition-colors duration-300 hover:border-[#8b1538] hover:text-white"
          >
            <span className="absolute bottom-0 left-0 z-0 h-0 w-full bg-[#8b1538] transition-all duration-300 ease-out group-hover:h-full"></span>
            <span className="relative z-10">Створити букет самому</span>
          </Link>
        </div>

        {/* Фільтри по категоріях */}
        <div className="mb-16 flex flex-wrap justify-center gap-8 border-b border-gray-200 pb-6" role="tablist">
          {categories.map((cat) => (
            <button
              key={cat.id}
              role="tab"
              aria-selected={activeCategory === cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`focus-ring pb-2 font-serif text-sm uppercase tracking-widest transition-all ${
                activeCategory === cat.id
                  ? "border-b-2 border-[#8b1538] text-[#8b1538]"
                  : "text-[#666666] hover:text-[#222222]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Сітка товарів */}
        {filtered.length === 0 ? (
          <p className="py-20 text-center text-xl text-[#666666]">
            У цій категорії поки немає букетів.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <div key={item.id} className="group flex flex-col h-full cursor-pointer">
                
                {/* Зображення */}
                <div className="mb-5 overflow-hidden bg-gray-50">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="aspect-[3/4] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" 
                  />
                </div>
                
                {/* Інформація про букет */}
                <div className="flex flex-grow flex-col px-2">
                  
                  {/* Назва та ціна на одному рівні */}
                  <div className="mb-2 flex items-start justify-between gap-4">
                    <h3 className="font-serif text-2xl text-[#222222] transition-colors group-hover:text-[#8b1538]">
                      {item.name}
                    </h3>
                    <span className="whitespace-nowrap font-serif text-xl text-[#222222]">
                      {item.price.toLocaleString("uk-UA")} ₴
                    </span>
                  </div>
                  
                  {/* Опис звичайним шрифтом */}
                  <p className="mb-8 flex-grow text-sm leading-relaxed text-[#666666]">
                    {item.description}
                  </p>
                  
                  {/* Кнопка "Обрати" з функцією додавання до кошика */}
                  <button 
                    onClick={(e) => {
                      e.preventDefault(); // Запобігає перезавантаженню сторінки
                      addToCart(item);    // Викликає функцію кошика
                    }}
                    className="group/btn relative mt-auto w-full overflow-hidden rounded-full border border-gray-300 px-6 py-3 font-serif text-xs uppercase tracking-widest text-[#222222] transition-colors duration-300 hover:border-[#8b1538] hover:text-white"
                  >
                    <span className="absolute bottom-0 left-0 z-0 h-0 w-full bg-[#8b1538] transition-all duration-300 ease-out group-hover/btn:h-full"></span>
                    <span className="relative z-10">Обрати</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}