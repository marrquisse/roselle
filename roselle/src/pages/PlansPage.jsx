import React from "react";
import { plans } from "../data/plans.js";
import { useModal } from "../context/ModalContext.jsx";
import TiltCard from "../components/TiltCard.jsx";
import Reveal from "../components/Reveal.jsx";

export default function PlansPage() {
  const { openPlanModal } = useModal();

  return (
    <section className="min-h-screen bg-white px-5 py-32">
      <div className="mx-auto max-w-7xl">
        
        <Reveal>
          <div className="mb-20 text-center">
            {/* Заголовок у MAK */}
            <h1 className="mb-6 font-serif text-4xl uppercase tracking-widest text-[#222222] sm:text-5xl">
              Абонементи
            </h1>
            
            {/* Підзаголовок - читабельний, сірий, без курсиву */}
            <p className="mx-auto max-w-2xl text-lg leading-relaxed text-[#666666]">
              Даруйте собі свіжі квіти щотижня. Наші флористи створять унікальні композиції для вашого дому чи офісу, враховуючи сезонність та ваш інтер'єр.
            </p>
          </div>
        </Reveal>

        {/* Контейнер сітки. На телефонах буде 1 колонка, на планшетах і ПК - 3 */}
        <div 
          className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8 lg:gap-12"
          style={{ perspective: "2000px" }}
        >
          {plans.map((plan, idx) => (
            <Reveal key={plan.id} delay={idx * 150}>
              <TiltCard 
                plan={plan} 
                onSelect={openPlanModal} 
              />
            </Reveal>
          ))}
        </div>
        
      </div>
    </section>
  );
}