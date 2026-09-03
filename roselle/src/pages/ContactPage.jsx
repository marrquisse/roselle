import React, { useState } from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { COMPANY_PHONE_DISPLAY, COMPANY_PHONE_TEL } from "../components/PhoneModal.jsx";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="min-h-screen py-32 px-5">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-24 text-center font-serif text-4xl sm:text-5xl uppercase tracking-widest text-brand-dark">
          Контакти
        </h1>

        <div className="flex flex-col lg:flex-row gap-20">
          {/* Контактні дані */}
          <div className="w-full lg:w-1/3">
            <h2 className="mb-8 font-serif text-2xl uppercase tracking-widest text-brand-dark">
              Зв'яжіться з нами
            </h2>
            <ul className="flex flex-col gap-8 font-serif text-lg text-brand-dark">
              <li className="flex items-start gap-4">
                <MapPin className="mt-1 text-brand-burgundy" size={20} strokeWidth={1.5} />
                <span>м. Київ, вул. Квіткова, 12</span>
              </li>
              <li className="flex items-start gap-4">
                <Phone className="mt-1 text-brand-burgundy" size={20} strokeWidth={1.5} />
                <a href={`tel:${COMPANY_PHONE_TEL}`} className="focus-ring hover:text-brand-burgundy transition-colors">
                  {COMPANY_PHONE_DISPLAY}
                </a>
              </li>
              <li className="flex items-start gap-4">
                <Mail className="mt-1 text-brand-burgundy" size={20} strokeWidth={1.5} />
                <a href="mailto:hello@roselle.ua" className="focus-ring hover:text-brand-burgundy transition-colors">
                  hello@roselle.ua
                </a>
              </li>
              <li className="flex items-start gap-4">
                <Clock className="mt-1 text-brand-burgundy" size={20} strokeWidth={1.5} />
                <span className="italic">Пн–Нд: 09:00–20:00</span>
              </li>
            </ul>
          </div>

          {/* Форма */}
          <div className="w-full lg:w-2/3">
            {submitted ? (
              <div className="py-20 text-center">
                <h2 className="mb-4 font-serif text-3xl text-brand-dark">Повідомлення надіслано</h2>
                <p className="font-serif text-brand-muted italic">Ми відповімо вам якнайшвидше.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-10">
                <div className="flex flex-col md:flex-row gap-10">
                  <div className="w-full">
                    <input
                      type="text"
                      placeholder="Ваше ім'я"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="focus-ring w-full border-b border-gray-300 bg-transparent py-3 font-serif text-lg text-brand-dark placeholder:text-gray-400 placeholder:italic outline-none transition-colors focus:border-brand-burgundy"
                    />
                  </div>
                  <div className="w-full">
                    <input
                      type="email"
                      placeholder="Email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="focus-ring w-full border-b border-gray-300 bg-transparent py-3 font-serif text-lg text-brand-dark placeholder:text-gray-400 placeholder:italic outline-none transition-colors focus:border-brand-burgundy"
                    />
                  </div>
                </div>

                <div className="w-full">
                  <textarea
                    rows={4}
                    placeholder="Ваше повідомлення..."
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="focus-ring w-full resize-none border-b border-gray-300 bg-transparent py-3 font-serif text-lg text-brand-dark placeholder:text-gray-400 placeholder:italic outline-none transition-colors focus:border-brand-burgundy"
                  />
                </div>

                <button
                  type="submit"
                  className="focus-ring self-start rounded-full bg-brand-burgundy px-10 py-4 font-serif text-sm uppercase tracking-widest text-white transition-opacity hover:opacity-90"
                >
                  Надіслати
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}