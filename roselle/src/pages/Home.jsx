import React from "react";
import { Link } from "react-router-dom";
import { flowers } from "../data/flowers.js";
import Reveal from "../components/Reveal.jsx";

const ADVANTAGES = [
  {
    num: "01",
    title: "Аукціон свіжості",
    text: "Кожного ранку ми особисто відбираємо найкращі квіти на закритих аукціонах, гарантуючи їхню стійкість."
  },
  {
    num: "02",
    title: "Французька школа",
    text: "Наші флористи навчались у Парижі. Ми створюємо розлогі, природні композиції без зайвого пакування."
  },
  {
    num: "03",
    title: "Доставка емоцій",
    text: "Кур'єр у білих рукавичках доставить ваш букет у вазі з водою, щоб квіти не відчули стресу під час дороги."
  }
];

export default function Home() {
  const catalogItems = flowers.slice(0, 6);

  return (
    <main>
      {/* ===== HERO SECTION ===== */}
      <section className="relative h-screen min-h-[600px] w-full overflow-hidden bg-[#222222]">
        <img 
          src="/головна фото.png" 
          alt="Головна" 
          className="absolute inset-0 h-full w-full object-cover opacity-90 transition-transform duration-[20s] ease-out hover:scale-110" 
        />
        <div className="absolute inset-0 bg-black/15 pointer-events-none"></div>
        
        <div className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center">
          <Reveal delay={100}>
            <p className="mb-4 font-serif text-sm uppercase tracking-[0.3em] text-white drop-shadow-md">
              Rosélle Atelier
            </p>
          </Reveal>
          
          <Reveal delay={300}>
            <h1 className="font-serif text-7xl leading-none tracking-tight text-white drop-shadow-xl sm:text-8xl md:text-[10rem]">
              FLOWERS
            </h1>
          </Reveal>
          
          <Reveal delay={500}>
            <p className="mt-4 font-serif text-xl italic text-white drop-shadow-md sm:text-2xl">
              that speak from the heart
            </p>
          </Reveal>
          
          <Reveal delay={700}>
            <Link
              to="/create-bouquet"
              className="group relative mt-14 inline-flex justify-center overflow-hidden rounded-full border border-white/80 bg-white/10 px-12 py-4 font-serif text-xs uppercase tracking-[0.2em] text-white backdrop-blur-md transition-colors duration-300 hover:border-white hover:text-[#222222]"
            >
              <span className="absolute bottom-0 left-0 z-0 h-0 w-full bg-white transition-all duration-300 ease-out group-hover:h-full"></span>
              <span className="relative z-10 drop-shadow-sm group-hover:drop-shadow-none">Створити букет</span>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ===== MARQUEE (Рухомий рядок) ===== */}
      <style>{`
        @keyframes marquee-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee-infinite {
          animation: marquee-scroll 20s linear infinite;
        }
      `}</style>
      <section className="flex overflow-hidden border-b border-gray-100 bg-white py-4">
        <div className="flex w-max animate-marquee-infinite whitespace-nowrap font-serif text-xl uppercase tracking-widest text-gray-300">
          <span className="mx-8">✦ Свіжі квіти щодня</span>
          <span className="mx-8">✦ Естетика Провансу</span>
          <span className="mx-8">✦ Доставка по Києву</span>
          <span className="mx-8">✦ Індивідуальний підхід</span>
          <span className="mx-8">✦ Свіжі квіти щодня</span>
          <span className="mx-8">✦ Естетика Провансу</span>
          <span className="mx-8">✦ Доставка по Києву</span>
          <span className="mx-8">✦ Індивідуальний підхід</span>
        </div>
      </section>

      {/* ===== ABOUT US SECTION ===== */}
      <section className="mx-auto max-w-7xl px-5 py-32">
        <div className="flex flex-col items-center gap-12 md:flex-row md:gap-24">
          <Reveal className="w-full md:w-1/2">
            <div className="overflow-hidden shadow-sm">
              <img 
                src="/про нас.jpg" 
                alt="Про нас" 
                className="mx-auto aspect-[4/5] w-full max-w-lg object-cover transition-transform duration-[10s] hover:scale-105 md:ml-0" 
              />
            </div>
          </Reveal>
          
          <div className="flex w-full flex-col justify-center md:w-1/2">
            <Reveal delay={200}>
              <h2 className="mb-10 font-serif text-4xl uppercase tracking-widest text-[#222222]">
                Про нас
              </h2>
            </Reveal>
            <Reveal delay={300}>
              <div className="text-lg leading-relaxed text-[#666666]">
                <p className="mb-6">
                  Rosélle народилась з бажання привнести атмосферу французьких квіткових ательє у щоденне життя. Ми віримо, що квіти — це не просто подарунок, а спосіб виразити почуття.
                </p>
                <p>
                  Наша команда поєднує класичну європейську школу флористики з сучасними трендами, щоб кожна композиція виглядала природно і водночас вишукано. Ми не використовуємо яскравий пластик — лише крафт, стрічки з натурального шовку та бездоганні квіти.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== ADVANTAGES SECTION (Елегантна, повітряна секція) ===== */}
      <section className="bg-white py-32 border-t border-gray-100">
        <div className="mx-auto max-w-7xl px-5">
          <Reveal>
            <div className="mb-24 flex flex-col items-center text-center">
              <p className="mb-4 font-serif text-sm uppercase tracking-widest text-[#666666]">
                Наші цінності
              </p>
              <h2 className="font-serif text-4xl uppercase tracking-widest text-[#222222] sm:text-5xl">
                Філософія <span className="italic text-[#8b1538]">Rosélle</span>
              </h2>
            </div>
          </Reveal>
          
          <div className="grid grid-cols-1 gap-16 md:grid-cols-3 md:gap-12">
            {ADVANTAGES.map((adv, idx) => (
              <Reveal key={adv.num} delay={idx * 200}>
                <div className="group relative flex flex-col pt-8">
                  {/* Анімована тонка лінія зверху */}
                  <div className="absolute left-0 top-0 h-[1px] w-full bg-gray-200">
                    <div className="h-full w-0 bg-[#8b1538] transition-all duration-700 ease-out group-hover:w-full"></div>
                  </div>
                  
                  {/* Велика напівпрозора цифра-акцент */}
                  <span className="mb-6 font-serif text-6xl text-gray-100 transition-colors duration-500 group-hover:text-[#fcebeb]">
                    {adv.num}
                  </span>
                  
                  <h3 className="mb-6 font-serif text-2xl uppercase tracking-widest text-[#222222] transition-colors duration-500 group-hover:text-[#8b1538]">
                    {adv.title}
                  </h3>
                  
                  <p className="text-[#666666] leading-relaxed">
                    {adv.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CATALOG SECTION ===== */}
      <section className="mx-auto max-w-7xl border-t border-gray-200 px-5 py-32">
        <div className="flex flex-col gap-16 lg:flex-row">
          
          {/* Ліва колонка з текстом */}
          <div className="h-fit w-full lg:sticky lg:top-32 lg:w-1/3">
            <Reveal>
            </Reveal>
            <Reveal delay={200}>
              <p className="mb-6 font-serif text-4xl leading-snug text-[#222222]">
                Квіти як відлуння <br />
                <span className="italic text-[#8b1538]">душі...</span><br />
              </p>
              <p className="mb-12 text-lg text-[#666666]">
                Оберіть готову композицію з нашої сезонної колекції або дозвольте флористу створити унікальний шедевр за вашими побажаннями.
              </p>
            </Reveal>
            
            <Reveal delay={400}>
              <div className="flex max-w-[200px] flex-col gap-4">
             <Link
                to="/collection"
                className="group relative flex justify-center overflow-hidden rounded-full border border-[#222222] px-8 py-4 text-center font-serif text-sm uppercase tracking-widest text-[#222222] transition-colors duration-300 hover:border-[#8b1538] hover:text-white"
              >
                <span className="absolute bottom-0 left-0 z-0 h-0 w-full bg-[#8b1538] transition-all duration-300 ease-out group-hover:h-full"></span>
                <span className="relative z-10">Всі букети</span>
              </Link>

              <Link
                to="/create-bouquet"
                className="group relative flex justify-center overflow-hidden rounded-full border border-[#222222] px-8 py-4 text-center font-serif text-sm uppercase tracking-widest text-[#222222] transition-colors duration-300 hover:border-[#8b1538] hover:text-white"
              >
                <span className="absolute bottom-0 left-0 z-0 h-0 w-full bg-[#8b1538] transition-all duration-300 ease-out group-hover:h-full"></span>
                <span className="relative z-10">Створити</span>
              </Link>
              </div>
            </Reveal>
          </div>

          {/* Права колонка з сіткою товарів */}
          <div className="w-full lg:w-2/3">
            <div className="grid grid-cols-2 gap-x-6 gap-y-16 md:grid-cols-3">
              {catalogItems.map((item, idx) => (
                <Reveal key={item.id} delay={idx * 150}>
                  <Link to="/collection" className="group cursor-pointer block">
                    <div className="mb-5 overflow-hidden bg-gray-50">
                      <img 
                        src={item.image} 
                        alt={item.name}
                        className="aspect-[3/4] w-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105" 
                      />
                    </div>
                    <div className="flex items-start justify-between">
                      <h3 className="font-serif text-xl text-[#222222] group-hover:text-[#8b1538] transition-colors">
                        {item.name}
                      </h3>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}