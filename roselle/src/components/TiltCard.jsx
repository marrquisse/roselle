import React, { useRef, useState } from "react";

export default function TiltCard({ plan, onSelect }) {
  const cardRef = useRef(null);
  const [style, setStyle] = useState({});
  const [shineStyle, setShineStyle] = useState({ opacity: 0 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Робимо кут нахилу трохи м'якшим (max ~5 градусів)
    const rotateX = ((y - centerY) / centerY) * -5;
    const rotateY = ((x - centerX) / centerX) * 5;

    setStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`,
      // Додаємо мікро-транзишн, щоб рух мишки не "стрибав", а був як по маслу
      transition: "transform 0.1s ease-out", 
    });

    setShineStyle({
      opacity: 1,
      background: `radial-gradient(circle at ${x}px ${y}px, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0) 60%)`,
    });
  };

  const handleMouseLeave = () => {
    setStyle({
      transform: `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`,
      transition: "transform 0.6s cubic-bezier(0.25, 1, 0.5, 1)", // Плавне повернення на місце
    });
    setShineStyle({ opacity: 0, transition: "opacity 0.6s ease" });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative flex h-full flex-col border border-gray-100 bg-[#fafafa] p-8 shadow-sm transition-shadow duration-300 sm:p-10 md:hover:shadow-2xl"
      style={{ ...style, transformStyle: "preserve-3d" }}
    >
      {/* Світіння від курсора */}
      <div
        className="pointer-events-none absolute inset-0 z-0 mix-blend-overlay transition-opacity duration-300"
        style={shineStyle}
      />

      {/* Естетичне м'яке світіння на задньому плані (замість грубої картинки) */}
      <div
        className="pointer-events-none absolute -right-6 top-10 h-40 w-40 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
        style={{ transform: "translateZ(20px)" }}
      >
        <div className="h-full w-full rounded-full bg-[#8b1538] opacity-[0.07] blur-[30px]"></div>
      </div>

      {/* Основний контент (винесений вперед на 40px, щоб круто висів у повітрі) */}
      <div className="relative z-10 flex h-full flex-col" style={{ transform: "translateZ(40px)" }}>
        
        {/* Бейдж */}
        {plan.popular && (
          <span
            className="absolute -right-2 -top-4 bg-[#8b1538] px-4 py-1 font-serif text-xs uppercase tracking-widest text-white shadow-md"
            style={{ transform: "translateZ(20px)" }} // Бейдж висить ще ближче до нас
          >
            Найпопулярніший
          </span>
        )}

        {/* Заголовок та ціна - MAK шрифт */}
        <h3 className="mb-2 font-serif text-3xl uppercase tracking-widest text-[#222222]">
          {plan.name}
        </h3>
        <p className="mb-6 font-serif text-2xl text-[#222222]">
          {plan.price.toLocaleString("uk-UA")} ₴ <span className="font-sans text-base text-[#666666]">/ міс.</span>
        </p>
        
        {/* Опис - Читабельний сірий текст (без font-serif) */}
        <p className="mb-10 min-h-[60px] text-sm leading-relaxed text-[#666666]">
          {plan.desc}
        </p>

        {/* Список переваг - Читабельний текст */}
        <ul className="mb-12 flex-grow space-y-4 text-left text-sm text-[#444444]">
          {plan.features.map((f, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <span className="mt-0.5 text-xs text-[#8b1538]" aria-hidden="true">✦</span>
              <span className="leading-relaxed">{f}</span>
            </li>
          ))}
        </ul>

        {/* Кнопка */}
        <button
          onClick={() => onSelect(plan.name)}
          className="group/btn relative mt-auto w-full overflow-hidden rounded-full border border-gray-300 px-8 py-4 font-serif text-xs uppercase tracking-widest text-[#222222] transition-colors duration-300 hover:border-[#8b1538] hover:text-white"
          style={{ transform: "translateZ(30px)" }} // Кнопка теж має свій рівень глибини
        >
          <span className="absolute bottom-0 left-0 z-0 h-0 w-full bg-[#8b1538] transition-all duration-300 ease-out group-hover/btn:h-full"></span>
          <span className="relative z-10">Обрати план</span>
        </button>
      </div>
    </div>
  );
}