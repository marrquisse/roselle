import React from "react";
import PlaceholderImage from "../components/PlaceholderImage.jsx";

const values = [
  { title: "Якість", text: "Ми обираємо квіти щоранку на аукціоні свіжості, працюємо лише з перевіреними постачальниками." },
  { title: "Індивідуальність", text: "Кожен букет — це історія клієнта. Ми враховуємо настрій, привід та побажання." },
  { title: "Естетика", text: "Французький стиль флористики — легкість, натуральні лінії, вишукана палітра кольорів." },
];

export default function AboutPage() {
  return (
    <section className="py-32 px-5">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-24 text-center font-serif text-4xl sm:text-5xl uppercase tracking-widest text-brand-dark">
          Про Rosélle
        </h1>

        <div className="mb-32 flex flex-col items-center gap-16 lg:flex-row">
          <div className="w-full lg:w-1/2">
            <PlaceholderImage seed={2} className="aspect-[4/5] w-full max-w-lg mx-auto lg:ml-0" />
          </div>
          <div className="w-full lg:w-1/2 flex flex-col justify-center">
            <h2 className="mb-8 font-serif text-3xl uppercase tracking-widest text-brand-dark">
              Наша історія
            </h2>
            <div className="font-serif text-lg text-brand-dark leading-relaxed space-y-6 max-w-xl">
              <p>
                Rosélle народилась з бажання привнести атмосферу французьких квіткових ательє у щоденне життя. Ми віримо, що квіти — це не просто подарунок, а спосіб виразити почуття.
              </p>
              <p>
                Наша команда поєднує класичну європейську школу флористики з сучасними трендами, щоб кожна композиція виглядала природно і водночас вишукано. 
              </p>
            </div>
          </div>
        </div>

        <h2 className="mb-12 text-center font-serif text-3xl uppercase tracking-widest text-brand-dark">
          Наші цінності
        </h2>
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-3 border-t border-gray-200 pt-12">
          {values.map((v) => (
            <div key={v.title} className="text-center px-4">
              <h3 className="mb-4 font-serif text-xl uppercase tracking-widest text-brand-burgundy">{v.title}</h3>
              <p className="font-serif text-brand-muted leading-relaxed italic">{v.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}