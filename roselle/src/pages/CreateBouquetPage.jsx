import React, { useState } from "react";
import { Link } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";

const STEPS = [
  { id: 1, title: "Привід" },
  { id: 2, title: "Палітра" },
  { id: 3, title: "Улюблені квіти" },
  { id: 4, title: "Бюджет та деталі" },
];

const OCCASIONS = ["День народження", "Романтичний вечір", "Весілля", "На знак вдячності", "Без приводу (для себе)"];
const FLOWERS = ["Півонії", "Троянди", "Ранункулюси", "Гортензії", "Еустоми", "Гвоздики", "Тюльпани", "Довіряю флористу"];
const BUDGETS = ["До 2 000 ₴", "2 000 - 4 000 ₴", "Від 4 000 ₴", "Індивідуальний бюджет"];

const PALETTES = [
  { id: "white", name: "Класична біла", color: "#ffffff", border: "#e5e7eb" },
  { id: "pastel", name: "Ніжна пастельна", color: "#f5e6e6", border: "#f5e6e6" },
  { id: "burgundy", name: "Глибока винна", color: "#8b1538", border: "#8b1538" },
  { id: "bright", name: "Яскрава та соковита", color: "#e2856e", border: "#e2856e" },
];

export default function CreateBouquetPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  // Стан нашої форми
  const [formData, setFormData] = useState({
    occasion: "",
    palette: "",
    flowers: [],
    budget: "",
    comment: "",
    phone: "",
  });

  const progress = (currentStep / STEPS.length) * 100;

  const handleNext = () => {
    if (currentStep < STEPS.length) setCurrentStep((prev) => prev + 1);
    else setSubmitted(true);
  };

  const handlePrev = () => {
    if (currentStep > 1) setCurrentStep((prev) => prev - 1);
  };

  const toggleFlower = (flower) => {
    setFormData((prev) => {
      const exists = prev.flowers.includes(flower);
      if (exists) return { ...prev, flowers: prev.flowers.filter((f) => f !== flower) };
      return { ...prev, flowers: [...prev.flowers, flower] };
    });
  };

  // Перевірка, чи можна йти далі (валідація кроку)
  const isStepValid = () => {
    switch (currentStep) {
      case 1: return formData.occasion !== "";
      case 2: return formData.palette !== "";
      case 3: return formData.flowers.length > 0;
      case 4: return formData.budget !== "" && formData.phone.length > 9;
      default: return true;
    }
  };

  // --- РЕНДЕР КРОКІВ ---
  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="animate-[fadeIn_0.5s_ease]">
            <h2 className="mb-10 font-serif text-3xl uppercase tracking-widest text-[#222222]">
              Для якої події створюємо букет?
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {OCCASIONS.map((occ) => (
                <button
                  key={occ}
                  onClick={() => setFormData({ ...formData, occasion: occ })}
                  className={`focus-ring p-6 text-left font-serif text-lg transition-all duration-300 ${
                    formData.occasion === occ
                      ? "border-[#8b1538] bg-[#8b1538] text-white"
                      : "border border-gray-200 bg-transparent text-[#222222] hover:border-[#8b1538]"
                  }`}
                >
                  {occ}
                </button>
              ))}
            </div>
          </div>
        );
      case 2:
        return (
          <div className="animate-[fadeIn_0.5s_ease]">
            <h2 className="mb-10 font-serif text-3xl uppercase tracking-widest text-[#222222]">
              Оберіть кольорову гаму
            </h2>
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
              {PALETTES.map((pal) => (
                <button
                  key={pal.id}
                  onClick={() => setFormData({ ...formData, palette: pal.id })}
                  className="group flex flex-col items-center gap-4 focus:outline-none"
                >
                  <div
                    className={`h-24 w-24 rounded-full border-2 transition-all duration-300 ${
                      formData.palette === pal.id
                        ? "scale-110 shadow-lg"
                        : "scale-100 group-hover:scale-105"
                    }`}
                    style={{ backgroundColor: pal.color, borderColor: formData.palette === pal.id ? "#222222" : pal.border }}
                  />
                  <span className={`font-serif text-sm uppercase tracking-widest ${
                    formData.palette === pal.id ? "text-[#8b1538] font-bold" : "text-[#666666]"
                  }`}>
                    {pal.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        );
      case 3:
        return (
          <div className="animate-[fadeIn_0.5s_ease]">
            <h2 className="mb-4 font-serif text-3xl uppercase tracking-widest text-[#222222]">
              Які квіти ви б хотіли бачити?
            </h2>
            <p className="mb-10 text-[#666666]">Можна обрати декілька варіантів.</p>
            <div className="flex flex-wrap gap-4">
              {FLOWERS.map((flower) => (
                <button
                  key={flower}
                  onClick={() => toggleFlower(flower)}
                  className={`focus-ring rounded-full px-8 py-3 font-serif text-sm uppercase tracking-widest transition-all duration-300 ${
                    formData.flowers.includes(flower)
                      ? "bg-[#222222] text-white"
                      : "border border-gray-200 bg-transparent text-[#222222] hover:border-[#222222]"
                  }`}
                >
                  {flower}
                </button>
              ))}
            </div>
          </div>
        );
      case 4:
        return (
          <div className="animate-[fadeIn_0.5s_ease]">
            <h2 className="mb-10 font-serif text-3xl uppercase tracking-widest text-[#222222]">
              Останні штрихи
            </h2>
            
            <div className="mb-8">
              <label className="mb-4 block font-serif text-sm uppercase tracking-widest text-[#666666]">
                Орієнтовний бюджет
              </label>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {BUDGETS.map((bud) => (
                  <button
                    key={bud}
                    onClick={() => setFormData({ ...formData, budget: bud })}
                    className={`focus-ring p-4 text-center font-serif transition-all duration-300 ${
                      formData.budget === bud
                        ? "border border-[#8b1538] bg-transparent text-[#8b1538]"
                        : "border border-gray-200 bg-transparent text-[#666666] hover:border-gray-400"
                    }`}
                  >
                    {bud}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-8 flex flex-col">
              <label htmlFor="user-phone" className="mb-2 font-serif text-sm uppercase tracking-widest text-[#666666]">
                Ваш телефон для зв'язку
              </label>
              <input
                id="user-phone"
                type="tel"
                placeholder="+380 (XX) XXX-XX-XX"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="focus-ring w-full border-b border-gray-300 bg-transparent py-3 font-serif text-xl text-[#222222] placeholder:text-gray-300 outline-none transition-colors focus:border-[#8b1538]"
              />
            </div>

            <div className="flex flex-col">
              <label htmlFor="user-comment" className="mb-2 font-serif text-sm uppercase tracking-widest text-[#666666]">
                Особливі побажання (необов'язково)
              </label>
              <textarea
                id="user-comment"
                rows={2}
                placeholder="Наприклад: додати записку, уникати лілій..."
                value={formData.comment}
                onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                className="focus-ring w-full resize-none border-b border-gray-300 bg-transparent py-3 font-serif text-lg text-[#222222] placeholder:text-gray-300 outline-none transition-colors focus:border-[#8b1538]"
              />
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section className="min-h-screen bg-white px-5 py-32 pt-40">
      <div className="mx-auto max-w-4xl">
        
        {submitted ? (
          <Reveal className="py-20 text-center">
            <h1 className="mb-6 font-serif text-5xl uppercase tracking-widest text-[#222222]">
              Ваше бачення прийнято
            </h1>
            <p className="mb-12 font-serif text-xl italic text-[#666666]">
              Наш шеф-флорист вже вивчає ваші побажання та зв'яжеться з вами найближчим часом для підтвердження деталей.
            </p>
            <Link
              to="/"
              className="group relative inline-flex justify-center overflow-hidden rounded-full border border-[#222222] px-10 py-4 font-serif text-sm uppercase tracking-widest text-[#222222] transition-colors duration-300 hover:border-[#8b1538] hover:text-white"
            >
              <span className="absolute bottom-0 left-0 z-0 h-0 w-full bg-[#8b1538] transition-all duration-300 ease-out group-hover:h-full"></span>
              <span className="relative z-10">На головну</span>
            </Link>
          </Reveal>
        ) : (
          <>
            {/* Хедер форми */}
            <div className="mb-16 text-center">
              <h1 className="mb-4 font-serif text-4xl uppercase tracking-widest text-[#222222]">
                Створити букет
              </h1>
              <p className="font-serif text-lg italic text-[#666666]">
                Розкажіть нам про свої побажання, і ми втілимо їх у квітах.
              </p>
            </div>

            {/* Лінія прогресу */}
            <div className="mb-16">
              <div className="flex justify-between mb-4">
                {STEPS.map((step) => (
                  <span
                    key={step.id}
                    className={`font-serif text-xs uppercase tracking-widest transition-colors duration-500 ${
                      currentStep >= step.id ? "text-[#8b1538]" : "text-gray-300"
                    }`}
                  >
                    Крок {step.id}
                  </span>
                ))}
              </div>
              <div className="h-[2px] w-full bg-gray-100">
                <div
                  className="h-full bg-[#8b1538] transition-all duration-700 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Зона контенту */}
            <div className="min-h-[400px]">
              {renderStepContent()}
            </div>

            {/* Навігація між кроками */}
            <div className="mt-16 flex items-center justify-between border-t border-gray-100 pt-8">
              <button
                onClick={handlePrev}
                disabled={currentStep === 1}
                className={`font-serif text-sm uppercase tracking-widest transition-opacity ${
                  currentStep === 1 ? "opacity-0 pointer-events-none" : "text-[#666666] hover:text-[#222222]"
                }`}
              >
                ← Назад
              </button>

              <button
                onClick={handleNext}
                disabled={!isStepValid()}
                className={`group relative overflow-hidden rounded-full border border-[#222222] px-10 py-4 font-serif text-sm uppercase tracking-widest text-[#222222] transition-all duration-300 ${
                  !isStepValid()
                    ? "opacity-30 cursor-not-allowed"
                    : "hover:border-[#8b1538] hover:text-white"
                }`}
              >
                {/* Ефект наливання працює лише якщо кнопка активна */}
                {isStepValid() && (
                  <span className="absolute bottom-0 left-0 z-0 h-0 w-full bg-[#8b1538] transition-all duration-300 ease-out group-hover:h-full"></span>
                )}
                <span className="relative z-10">
                  {currentStep === STEPS.length ? "Відправити" : "Далі"}
                </span>
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}