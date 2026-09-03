import React from "react";
import { events } from "../data/events.js";
import { useModal } from "../context/ModalContext.jsx";

export default function EventsPage() {
  const { openPhoneModal } = useModal();

  return (
    <section className="min-h-screen px-5 py-32">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-4 text-center font-serif text-4xl uppercase tracking-widest text-[#222222] sm:text-5xl">
          Декор подій
        </h1>
        {/* Прибрали font-serif та italic, залишили чистий текст */}
        <p className="mx-auto mb-24 max-w-xl text-center text-lg text-[#666666]">
          Елегантність у кожній деталі. Ми створимо незабутню атмосферу для вашого особливого дня.
        </p>

        <div className="flex flex-col gap-32">
          {events.map((event, index) => (
            <div
              key={event.id}
              className={`flex flex-col items-center gap-16 lg:flex-row ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              <div className="w-full lg:w-1/2">
                {/* Реальне фото замість плейсхолдера */}
                <img 
                  src={event.image} 
                  alt={event.title}
                  className="aspect-[4/5] w-full object-cover shadow-sm" 
                />
              </div>
              <div className="flex w-full flex-col justify-center px-4 lg:w-1/2 lg:px-12">
                <h2 className="mb-6 font-serif text-3xl uppercase tracking-widest text-[#222222]">
                  {event.title}
                </h2>
                {/* Прибрали font-serif та змінили колір на сірий */}
                <p className="mb-10 text-lg leading-relaxed text-[#666666]">
                  {event.text}
                </p>
                
                {/* Оновлена кнопка з ефектом наливання */}
                <button
                  onClick={openPhoneModal}
                  className="group relative self-start overflow-hidden rounded-full border border-[#222222] px-10 py-4 font-serif text-sm uppercase tracking-widest text-[#222222] transition-colors duration-300 hover:border-[#8b1538] hover:text-white"
                >
                  <span className="absolute bottom-0 left-0 z-0 h-0 w-full bg-[#8b1538] transition-all duration-300 ease-out group-hover:h-full"></span>
                  <span className="relative z-10">{event.ctaLabel}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}