import React from "react";

export default function PrivacyPage() {
  return (
    <section className="min-h-screen py-32 px-5">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-4 font-serif text-3xl uppercase tracking-widest text-brand-dark">
          Політика конфіденційності
        </h1>
        <p className="mb-12 font-serif text-brand-muted italic">
          Останнє оновлення: 29 липня 2026 р.
        </p>

        <div className="flex flex-col gap-8 font-serif text-lg text-brand-dark leading-relaxed">
          <p>
            Ця Політика конфіденційності описує, які дані збирає квіткове
            ательє Rosélle («ми») під час використання сайту, та як ми їх
            використовуємо і захищаємо.
          </p>

          <h2 className="mt-4 font-serif text-xl uppercase tracking-widest text-brand-dark">
            1. Які дані ми збираємо
          </h2>
          <p>
            Під час оформлення заявки на абонемент, консультацію чи через
            форму зворотного зв'язку ми можемо отримувати: ваше ім'я, номер
            телефону, електронну адресу та коментар до замовлення.
          </p>

          <h2 className="mt-4 font-serif text-xl uppercase tracking-widest text-brand-dark">
            2. Мета обробки даних
          </h2>
          <p>
            Дані використовуються виключно для зв'язку з вами щодо
            замовлення, консультації або відповіді на звернення. Ми не
            передаємо ваші дані третім особам без вашої згоди.
          </p>
        </div>
      </div>
    </section>
  );
}